#!/usr/bin/env python3
"""Prepare a checked, atomic stable commit. Default is a non-mutating dry run.

No network, upload, token, branch changes, force push or implicit discovery here.
The workflow, not this script, owns the guarded single normal push.
"""
from __future__ import annotations
import argparse
import hashlib
import json
import os
import re
import subprocess
import tempfile
from pathlib import Path, PurePosixPath

REGISTRY = ".github/greasyfork/registry.json"
PLAN = ".github/greasyfork/promotion.json"
TAG = re.compile(r"greasyfork-v(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\Z")
VERSION = re.compile(r"(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\Z")
SHA256 = re.compile(r"[0-9a-f]{64}\Z")
COMMIT = re.compile(r"(?:[0-9a-f]{40}|[0-9a-f]{64})\Z")
SAFE_PATH = re.compile(r"[A-Za-z0-9_-]+(?:/[A-Za-z0-9_-]+)*/[A-Za-z0-9_.-]+\.js\Z")
INFO_LOCALE = re.compile(r"(?:default|[a-z]{2,3}(?:-[A-Z]{2})?)\Z")
INFO_BASENAME = re.compile(r"(?:README|efem360\.readme|GREASY-FORK|ADDITIONAL-INFO)(?:[._-][A-Za-z0-9_-]{1,20})?\.md\Z", re.IGNORECASE)
PROOF_PATH = re.compile(r"\.github/greasyfork/evidence/[A-Za-z0-9_-]+\.json\Z")
CHECKS = ("installed", "enabled", "disabledReload", "restored", "metadataVerified", "noAccountSideEffects")
REPO_RAW = "https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/"

class Rejected(ValueError):
    pass

def need(value, why):
    if not value:
        raise Rejected(why)

def git(*args, data=None, env=None):
    try:
        return subprocess.run(["git", *args], input=data, stdout=subprocess.PIPE,
                              stderr=subprocess.PIPE, check=True, env=env).stdout
    except subprocess.CalledProcessError as exc:
        raise Rejected("Git operation failed: " + args[0]) from exc

def text(*args, **kw):
    return git(*args, **kw).decode("utf-8").strip()

def full_commit(ref):
    need(isinstance(ref, str) and COMMIT.fullmatch(ref), "Full immutable commit SHA required")
    need(text("rev-parse", ref + "^{commit}") == ref, "Not an exact commit")
    return ref

def blob(ref, path, *, optional=False):
    # Inspect the immutable tree, not the working directory, symlinks or archives.
    raw = git("ls-tree", "-z", ref, "--", path)
    if not raw:
        need(optional, "Missing tracked file: " + path)
        return None
    records = raw.rstrip(b"\0").split(b"\0")
    need(len(records) == 1, "Ambiguous tracked path: " + path)
    meta, name = records[0].split(b"\t", 1)
    mode, kind, oid = meta.decode().split()
    need(name.decode() == path and mode == "100644" and kind == "blob",
         "Not a regular non-executable Git blob: " + path)
    return oid, git("cat-file", "blob", oid)

def unique_pairs(pairs):
    obj = {}
    for key, value in pairs:
        need(key not in obj, "Duplicate JSON key: " + key)
        obj[key] = value
    return obj

def doc(ref, path):
    _, raw = blob(ref, path)
    try:
        obj = json.loads(raw, object_pairs_hook=unique_pairs)
    except (UnicodeError, json.JSONDecodeError) as exc:
        raise Rejected("Invalid JSON: " + path) from exc
    need(isinstance(obj, dict) and obj.get("schema") == 1, "Invalid schema: " + path)
    return obj

def digest(raw):
    return hashlib.sha256(raw).hexdigest()

def version_tuple(value):
    need(isinstance(value, str) and VERSION.fullmatch(value), "Stable numeric x.y.z version required")
    return tuple(map(int, value.split(".")))

def script_metadata(raw):
    try:
        s = raw.decode("utf-8")
    except UnicodeError as exc:
        raise Rejected("Script is not UTF-8") from exc
    need(b"\0" not in raw and s.startswith("// ==UserScript==\n"),
         "Expected a plain userscript with first-line metadata")
    end = s.find("\n// ==/UserScript==")
    need(end > 0, "Missing metadata end")
    values = {}
    for match in re.finditer(r"^//\s*@([A-Za-z][\w:-]*)\s+([^\r\n]+)$", s[:end], re.M):
        values.setdefault(match.group(1), []).append(match.group(2).strip())
    for key in ("name", "version", "license"):
        need(len(values.get(key, [])) == 1, "Missing or ambiguous @" + key)
    return values

def safe_path(path):
    if not isinstance(path, str) or not SAFE_PATH.fullmatch(path):
        return False
    parts = PurePosixPath(path).parts
    return parts[0] in ("Google", "Instagram", "LinkedIn", "WhatsApp", "YouTube") and all(
        x not in (".", "..", "") for x in parts
    ) and not any(x.lower() in ("archive", "archives", "backup", "backups", "dist", "vendor", "incoming") for x in parts[:-1])

def additional_info_path(script, path):
    # Only a reviewed Markdown sibling in this exact registered script directory.
    if not isinstance(path, str):
        return False
    p, source = PurePosixPath(path), PurePosixPath(script)
    return str(p) == path and p.parent == source.parent and bool(INFO_BASENAME.fullmatch(p.name))

def additional_info_registry(row, script, global_paths):
    items = row.get("additionalInfo", [])
    need(isinstance(items, list), "Invalid additional-info registry")
    records, locales = {}, set()
    for item in items:
        need(isinstance(item, dict), "Invalid additional-info registry entry")
        path, locale = item.get("path"), item.get("locale")
        need(additional_info_path(script, path) and path not in global_paths,
             "Unexpected or duplicate additional-info path")
        need(isinstance(locale, str) and INFO_LOCALE.fullmatch(locale) and locale not in locales,
             "Invalid or duplicate additional-info locale")
        need(set(item) == {"path", "locale"}, "Unexpected additional-info registry fields")
        global_paths.add(path)
        locales.add(locale)
        records[path] = locale
    return records

def additional_info_bytes(raw):
    try:
        value = raw.decode("utf-8")
    except UnicodeError as exc:
        raise Rejected("Additional info is not UTF-8 Markdown") from exc
    need(value.strip() and len(value) <= 50_000 and not any(ord(c) < 32 and c not in "\t\r\n" for c in value),
         "Additional info must be nonempty text Markdown within the store length limit")

def prepare_additional_info(source, stable, script, registry, plan):
    need(isinstance(plan, list), "Invalid additional-info promotion plan")
    seen = set()
    result = []
    for item in plan:
        need(isinstance(item, dict) and set(item) == {"path", "sha256", "previousSha256"},
             "Additional-info plan must contain exact path, SHA-256 and previous SHA-256")
        path, sha, previous = item["path"], item["sha256"], item["previousSha256"]
        need(isinstance(path, str) and path in registry and path not in seen,
             "Unregistered or duplicate additional-info path")
        seen.add(path)
        need(isinstance(sha, str) and SHA256.fullmatch(sha) and
             (previous is None or isinstance(previous, str) and SHA256.fullmatch(previous)),
             "Invalid additional-info hash")
        oid, raw = blob(source, path)
        need(digest(raw) == sha, "Additional-info candidate hash mismatch: " + path)
        additional_info_bytes(raw)
        old = blob(stable, path, optional=True)
        need((digest(old[1]) if old is not None else None) == previous,
             "Additional-info stable baseline hash mismatch: " + path)
        if sha != previous:
            result.append({"path": path, "oid": oid, "sha256": sha, "previousSha256": previous,
                           "kind": "additionalInfo", "scriptPath": script, "locale": registry[path]})
    need(seen == set(registry), "All registered additional-info paths require exact plan hashes")
    return result

def verify_release_context(source, tag, env):
    """Independently fail closed for the real workflow, including a manual rerun."""
    need(env.get("GITHUB_REPOSITORY") == "efem360/Tampermonkey-Scripts", "Unexpected repository")
    need(env.get("GITHUB_EVENT_NAME") == "release" and env.get("GITHUB_RUN_ATTEMPT") == "1",
         "Only the original published release attempt is eligible")
    need(env.get("GITHUB_REF_TYPE") == "tag" and env.get("GITHUB_REF_PROTECTED") == "true"
         and env.get("GITHUB_REF") == "refs/tags/" + tag, "Expected exact protected tag ref")
    need(env.get("PROMOTION_ENABLED") == "true" and env.get("APPROVED_RELEASE_TAG") == tag
         and env.get("APPROVED_RELEASE_SHA") == source, "Exact release tag and commit not approved")
    try:
        event = json.loads(Path(env["GITHUB_EVENT_PATH"]).read_text(encoding="utf-8"),
                           object_pairs_hook=unique_pairs)
        release = event["release"]
    except (KeyError, OSError, UnicodeError, json.JSONDecodeError, TypeError) as exc:
        raise Rejected("Missing or invalid release event") from exc
    need(isinstance(release, dict) and event.get("action") == "published"
         and release.get("draft") is False and release.get("prerelease") is False
         and release.get("tag_name") == tag, "Not the approved published stable release")


def verify_proof(source, path, entry, version, sha):
    proof_path, proof_hash = entry.get("evidencePath"), entry.get("evidenceSha256")
    need(isinstance(proof_path, str) and PROOF_PATH.fullmatch(proof_path), "Missing tracked manager proof path")
    need(isinstance(proof_hash, str) and SHA256.fullmatch(proof_hash), "Missing manager proof SHA-256")
    _, proof_bytes = blob(source, proof_path)
    need(digest(proof_bytes) == proof_hash, "Manager proof hash mismatch")
    proof = doc(source, proof_path)
    need(proof.get("sourcePath") == path and proof.get("version") == version and
         proof.get("sourceSha256") == sha and proof.get("result") == "PASS",
         "Manager evidence is not PASS for this exact script/version/hash")
    need(all(isinstance(proof.get(k), str) and proof[k].strip() for k in
             ("browser", "manager", "testedAt", "evidenceReference")),
         "Incomplete browser/manager evidence")
    checks = proof.get("checks")
    need(isinstance(checks, dict) and all(checks.get(k) is True for k in CHECKS),
         "Manager acceptance checks incomplete")
    return proof_path

def prepare(source, stable, tag):
    source, stable = full_commit(source), full_commit(stable)
    need(isinstance(tag, str) and TAG.fullmatch(tag), "Invalid stable batch tag")
    need(text("rev-parse", "refs/tags/" + tag + "^{commit}") == source,
         "Release tag does not point at exact source")
    registry, plan = doc(source, REGISTRY), doc(source, PLAN)
    need(plan.get("tag") == tag, "Plan does not belong to this release tag")
    scripts, entries = registry.get("scripts"), plan.get("scripts")
    need(isinstance(scripts, list) and isinstance(entries, list) and entries, "Empty or invalid promotion plan")
    allowed = {}
    listing_ids = set()
    doc_paths = set()
    docs_by_script = {}
    for row in scripts:
        need(isinstance(row, dict), "Invalid registry entry")
        path = row.get("path")
        need(safe_path(path) and path not in allowed, "Invalid or duplicate allowlist path")
        gid = row.get("greasyForkId")
        need(gid is None or (type(gid) is int and gid > 0), "Invalid Greasy Fork listing ID")
        if gid is not None:
            need(gid not in listing_ids, "Duplicate Greasy Fork listing ID")
            listing_ids.add(gid)
        baseline = row.get("initialVersion")
        basehash = row.get("initialSha256")
        if baseline is not None:
            version_tuple(baseline)
            need(isinstance(basehash, str) and SHA256.fullmatch(basehash), "Invalid initial source hash")
        else:
            need(basehash is None, "Initial version/hash must be paired")
        if gid is not None:
            need(baseline is not None, "Established listing needs initial recorded version/hash")
        docs_by_script[path] = additional_info_registry(row, path, doc_paths)
        allowed[path] = row
    output = []
    seen = set()
    for entry in entries:
        need(isinstance(entry, dict), "Invalid plan entry")
        path = entry.get("path")
        need(safe_path(path) and path in allowed and path not in seen, "Unknown, unsafe, or duplicate promotion path")
        seen.add(path)
        row = allowed[path]
        sha, version = entry.get("sha256"), entry.get("version")
        need(isinstance(sha, str) and SHA256.fullmatch(sha), "Missing exact source SHA-256")
        next_version = version_tuple(version)
        oid, content = blob(source, path)
        need(digest(content) == sha, "Approved source hash mismatch: " + path)
        meta = script_metadata(content)
        need(meta["version"] == [version], "Metadata version mismatch: " + path)
        need(meta["license"][0] in ("GPL-3.0", "GPL-3.0-only", "GPL-3.0-or-later"),
             "Expected explicit GPL-3.0 license")
        for key in ("updateURL", "downloadURL"):
            need(all(v == REPO_RAW + path for v in meta.get(key, [])),
                 "Explicit update/download URL must target this exact stable source")
        old = blob(stable, path, optional=True)
        previous_version = None
        if old is not None:
            _, prev = old
            previous_version = script_metadata(prev)["version"][0]
            need(next_version > version_tuple(previous_version), "Version must strictly increase from stable: " + path)
            need(digest(prev) != sha, "Unchanged stable source")
        baseline = row.get("initialVersion")
        if baseline is not None:
            need(next_version > version_tuple(baseline), "Cannot reuse or lower the recorded release version")
            need(old is not None, "Established source missing from stable branch")
            if previous_version == baseline:
                need(digest(old[1]) == row["initialSha256"], "Existing baseline changed unexpectedly")
            need(version_tuple(previous_version) >= version_tuple(baseline), "Stable source is older than recorded baseline")
        proof_path = verify_proof(source, path, entry, version, sha)
        output.append({"path": path, "oid": oid, "sha256": sha, "version": version,
                       "previousVersion": previous_version, "greasyForkId": row.get("greasyForkId"),
                       "evidencePath": proof_path})
        output.extend(prepare_additional_info(source, stable, path, docs_by_script[path],
                                              entry.get("additionalInfo", [])))
    return sorted(output, key=lambda x: x["path"])

def create_atomic_commit(stable, tag, promotions):
    # An independent index starts with the complete stable tree. Only exact
    # verified blobs are replaced. No checkout, ordinary index or branch edit.
    with tempfile.TemporaryDirectory(prefix="greasyfork-index-") as directory:
        env = os.environ.copy()
        env["GIT_INDEX_FILE"] = os.path.join(directory, "index")
        git("read-tree", stable, env=env)
        for item in promotions:
            git("update-index", "--add", "--cacheinfo", "100644," + item["oid"] + "," + item["path"], env=env)
        tree = text("write-tree", env=env)
        changes = git("diff-tree", "-r", "--name-only", "-z", stable, tree).rstrip(b"\0").split(b"\0")
        need(sorted(x.decode() for x in changes if x) == sorted(x["path"] for x in promotions),
             "Atomic tree contains unexpected paths")
        commit = text("commit-tree", tree, "-p", stable, "-m", "Greasy Fork stable promotion " + tag)
        need(text("rev-parse", commit + "^") == stable, "Unexpected stable parent")
        return commit

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", required=True)
    parser.add_argument("--stable", required=True)
    parser.add_argument("--tag", required=True)
    parser.add_argument("--verify-release-context", action="store_true", help="Require the exact approved first-attempt GitHub release event")
    parser.add_argument("--apply", action="store_true", help="Create local Git objects only; never push")
    args = parser.parse_args()
    try:
        if args.verify_release_context:
            verify_release_context(args.source, args.tag, os.environ)
        promotions = prepare(args.source, args.stable, args.tag)
        commit = create_atomic_commit(args.stable, args.tag, promotions) if args.apply else None
        print(json.dumps({"mode": "prepare-local-commit" if args.apply else "dry-run",
                          "base": args.stable, "commit": commit,
                          "scripts": [p for p in promotions if p.get("kind") != "additionalInfo"],
                          "additionalInfo": [p for p in promotions if p.get("kind") == "additionalInfo"]}, sort_keys=True))
    except Rejected as exc:
        parser.exit(2, "Promotion rejected: " + str(exc) + "\n")

if __name__ == "__main__":
    main()
