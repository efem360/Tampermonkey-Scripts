"""Actual temporary Git repositories; never access a remote or publish anything."""
import hashlib
import json
import os
from pathlib import Path
import subprocess
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / "scripts/promote_greasyfork.py"
PILOT = "Instagram/pilot/pilot.js"
OTHER = "YouTube/second/second.js"
TAG = "greasyfork-v1.0.0"
REG = ".github/greasyfork/registry.json"
PLAN = ".github/greasyfork/promotion.json"
EVID = ".github/greasyfork/evidence/pilot.json"
CHECKS = ("installed", "enabled", "disabledReload", "restored", "metadataVerified", "noAccountSideEffects")

def userjs(version, body="void 0;"):
    return ("// ==UserScript==\n// @name Fixture only\n// @version " + version +
            "\n// @license GPL-3.0-only\n// ==/UserScript==\n" + body + "\n").encode()

def sha(data): return hashlib.sha256(data).hexdigest()
def encode(value): return json.dumps(value, indent=2).encode()

class PromotionTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.git("init", "-q")
        self.git("config", "user.name", "Fixture")
        self.git("config", "user.email", "fixture@example.invalid")
        self.old = userjs("1.0.1")
        self.write(PILOT, self.old)
        self.write("unrelated.txt", b"stable-only fixture")
        self.write(OTHER, userjs("1.0.0"))
        self.stable = self.commit("stable")
        self.git("branch", "greasyfork-stable")
        self.registry = {"schema": 1, "scripts": [
            {"path": PILOT, "greasyForkId": 613713,
             "initialVersion": "1.0.1", "initialSha256": sha(self.old)}
        ]}
        self.new = userjs("1.0.2", "void 1;")
        self.write(PILOT, self.new)
        self.proof = {"schema": 1, "sourcePath": PILOT, "sourceSha256": sha(self.new),
                      "version": "1.0.2", "result": "PASS", "browser": "Fixture Browser 1",
                      "manager": "Fixture Manager 1", "testedAt": "2026-12-31T00:00:00Z",
                      "evidenceReference": "synthetic test fixture only", "checks": {x: True for x in CHECKS}}
        self.entry = {"path": PILOT, "sha256": sha(self.new), "version": "1.0.2",
                      "evidencePath": EVID, "evidenceSha256": sha(encode(self.proof))}
        self.plan = {"schema": 1, "tag": TAG, "scripts": [self.entry]}

    def git(self, *args):
        return subprocess.run(["git", *args], cwd=self.root, check=True, stdout=subprocess.PIPE,
                              stderr=subprocess.PIPE).stdout.decode().strip()

    def write(self, path, data):
        target = self.root / path;target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)

    def commit(self, message):
        self.git("add", "-A");self.git("commit", "-qm", message)
        return self.git("rev-parse", "HEAD")

    def release(self):
        self.write(REG, encode(self.registry));self.write(PLAN, encode(self.plan))
        self.write(EVID, encode(self.proof))
        source = self.commit("release candidate");self.git("tag", TAG)
        return source

    def run_plan(self, source=None, apply=False, tag=TAG, context=None):
        source = source or self.release()
        cmd = ["python3", str(SCRIPT), "--source", source, "--stable", self.stable, "--tag", tag]
        if apply: cmd += ["--apply"]
        env = None
        if context is not None:
            cmd += ["--verify-release-context"]
            env = os.environ.copy();env.update(context)
        return subprocess.run(cmd, cwd=self.root, text=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE, env=env)

    def context(self, source):
        event = self.root / "release-event.json"
        event.write_text(json.dumps({"action": "published", "release": {
            "tag_name": TAG, "draft": False, "prerelease": False}}))
        return {"GITHUB_EVENT_PATH": str(event), "GITHUB_REPOSITORY": "efem360/Tampermonkey-Scripts",
                "GITHUB_EVENT_NAME": "release", "GITHUB_RUN_ATTEMPT": "1",
                "GITHUB_REF_TYPE": "tag", "GITHUB_REF_PROTECTED": "true", "GITHUB_REF": "refs/tags/" + TAG,
                "PROMOTION_ENABLED": "true", "APPROVED_RELEASE_TAG": TAG, "APPROVED_RELEASE_SHA": source}


    def rejected(self, message):
        result = self.run_plan()
        self.assertEqual(result.returncode, 2, result.stdout + result.stderr)
        self.assertIn(message, result.stderr)
        self.assertEqual(self.git("rev-parse", "greasyfork-stable"), self.stable)

    def test_dry_run_no_branch_ref_change(self):
        source = self.release()
        refs = self.git("show-ref")
        result = self.run_plan(source)
        self.assertEqual(result.returncode, 0, result.stderr)
        output = json.loads(result.stdout)
        self.assertIsNone(output["commit"]);self.assertEqual(output["scripts"][0]["path"], PILOT)
        self.assertEqual(self.git("show-ref"), refs)
        self.assertEqual(self.git("status", "--porcelain"), "")

    def test_apply_creates_one_commit_preserving_everything_else(self):
        self.write("unrelated.txt", b"development-only changed")
        self.write(OTHER, userjs("9.0.0"))
        source = self.release()
        result = self.run_plan(source, apply=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        commit = json.loads(result.stdout)["commit"]
        self.assertEqual(self.git("rev-parse", commit + "^"), self.stable)
        self.assertEqual(self.git("diff-tree", "--no-commit-id", "--name-only", "-r", commit), PILOT)
        self.assertEqual(self.git("show", commit + ":unrelated.txt"), "stable-only fixture")
        self.assertEqual(self.git("show", commit + ":" + OTHER), userjs("1.0.0").decode().strip())
        self.assertEqual(self.git("rev-parse", "greasyfork-stable"), self.stable)
        self.assertEqual(self.git("rev-parse", "HEAD"), source)

    def test_two_approved_paths_atomic(self):
        second = userjs("1.0.1")
        self.write(OTHER, second)
        self.registry["scripts"].append({"path": OTHER, "greasyForkId": None,
                                         "initialVersion": None, "initialSha256": None})
        proof = dict(self.proof, sourcePath=OTHER, sourceSha256=sha(second), version="1.0.1")
        ep = ".github/greasyfork/evidence/second.json";self.write(ep, encode(proof))
        self.plan["scripts"].append({"path": OTHER, "sha256": sha(second), "version": "1.0.1",
                                     "evidencePath": ep, "evidenceSha256": sha(encode(proof))})
        result = self.run_plan(apply=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        output = json.loads(result.stdout)
        self.assertEqual(sorted(self.git("diff-tree", "--no-commit-id", "--name-only", "-r", output["commit"]).splitlines()), sorted([PILOT, OTHER]))
        self.assertEqual(self.git("rev-parse", output["commit"] + "^"), self.stable)

    def test_unknown_path(self):
        self.entry["path"] = OTHER
        self.rejected("Unknown, unsafe, or duplicate")

    def test_archive_and_traversal(self):
        self.entry["path"] = "archives/payload.zip.js"
        self.rejected("Unknown, unsafe, or duplicate")

    def test_reused_version(self):
        data=userjs("1.0.1","void 2;");self.write(PILOT,data)
        self.entry.update(sha256=sha(data),version="1.0.1")
        self.rejected("Version must strictly increase")

    def test_lower_version(self):
        data=userjs("1.0.0");self.write(PILOT,data)
        self.entry.update(sha256=sha(data),version="1.0.0")
        self.rejected("Version must strictly increase")

    def test_false_hash(self):
        self.entry["sha256"]="0"*64
        self.rejected("Approved source hash mismatch")

    def test_missing_proof(self):
        del self.entry["evidencePath"]
        self.rejected("Missing tracked manager proof")

    def test_proof_wrong_hash(self):
        self.entry["evidenceSha256"]="0"*64
        self.rejected("Manager proof hash mismatch")

    def test_proof_not_pass(self):
        self.proof["result"]="BLOCKED";self.entry["evidenceSha256"]=sha(encode(self.proof))
        self.rejected("Manager evidence is not PASS")

    def test_proof_wrong_source(self):
        self.proof["sourceSha256"]="0"*64;self.entry["evidenceSha256"]=sha(encode(self.proof))
        self.rejected("Manager evidence is not PASS")

    def test_missing_restore_check(self):
        self.proof["checks"]["restored"]=False;self.entry["evidenceSha256"]=sha(encode(self.proof))
        self.rejected("Manager acceptance checks incomplete")

    def test_duplicate_path(self):
        self.plan["scripts"].append(dict(self.entry))
        self.rejected("Unknown, unsafe, or duplicate")

    def test_wrong_release_tag(self):
        self.plan["tag"]="greasyfork-v2.0.0"
        self.rejected("Plan does not belong")

    def test_metadata_version_mismatch(self):
        self.entry["version"]="1.0.3"
        self.rejected("Metadata version mismatch")

    def test_non_userscript_bytes(self):
        data=b"PK\x03\x04archive";self.write(PILOT,data);self.entry["sha256"]=sha(data)
        self.rejected("Expected a plain userscript")

    def test_symlink(self):
        p=self.root/PILOT;p.unlink();p.symlink_to("../../unrelated.txt")
        self.rejected("Not a regular non-executable Git blob")

    def test_development_update_url(self):
        data=self.new.replace(b"// ==/UserScript==",b"// @updateURL https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/pilot/pilot.js\n// ==/UserScript==")
        self.write(PILOT,data);self.entry["sha256"]=sha(data)
        self.rejected("Explicit update/download URL must target")

    def test_literal_incoming_directory_case_insensitive(self):
        for path in ("YouTube/ControlPanel/incoming/file.js", "YouTube/Incoming/file.js"):
            with self.subTest(path=path):
                # This is deliberately listed in the registry, not merely unknown.
                self.registry["scripts"] = [{"path": path, "greasyForkId": None,
                                             "initialVersion": None, "initialSha256": None}]
                self.entry["path"] = path
                self.write(path, self.new)
                source = self.release()
                result = self.run_plan(source)
                self.assertEqual(result.returncode, 2, result.stdout + result.stderr)
                self.assertIn("Invalid or duplicate allowlist path", result.stderr)
                self.git("tag", "-d", TAG)

    def test_outside_script_category_rejected_even_if_allowlisted(self):
        self.registry["scripts"][0]["path"] = "tests/fixture.js"
        self.entry["path"] = "tests/fixture.js"
        self.rejected("Invalid or duplicate allowlist path")

    def test_duplicate_non_null_listing_id_rejected_even_if_unused(self):
        self.registry["scripts"].append({"path": OTHER, "greasyForkId": 613713,
                                         "initialVersion": "1.0.0",
                                         "initialSha256": sha(userjs("1.0.0"))})
        self.rejected("Duplicate Greasy Fork listing ID")

    def test_first_attempt_exact_approved_release_context(self):
        source = self.release()
        result = self.run_plan(source, context=self.context(source))
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIsNone(json.loads(result.stdout)["commit"])

    def test_rerun_never_eligible_despite_enabled_and_exact_approval(self):
        source = self.release()
        context = self.context(source);context["GITHUB_RUN_ATTEMPT"] = "2"
        result = self.run_plan(source, apply=True, context=context)
        self.assertEqual(result.returncode, 2, result.stdout + result.stderr)
        self.assertIn("Only the original published release attempt", result.stderr)

    def test_wrong_or_missing_approval_and_scope(self):
        source = self.release()
        context = self.context(source)
        for key, val, reason in (
            ("APPROVED_RELEASE_TAG", "greasyfork-v9.0.0", "Exact release tag and commit not approved"),
            ("APPROVED_RELEASE_SHA", "0" * 40, "Exact release tag and commit not approved"),
            ("APPROVED_RELEASE_TAG", "", "Exact release tag and commit not approved"),
            ("PROMOTION_ENABLED", "false", "Exact release tag and commit not approved"),
            ("GITHUB_REPOSITORY", "other/Tampermonkey-Scripts", "Unexpected repository"),
            ("GITHUB_REF_PROTECTED", "false", "Expected exact protected tag ref"),
            ("GITHUB_REF_TYPE", "branch", "Expected exact protected tag ref"),
            ("GITHUB_REF", "refs/tags/greasyfork-v9.0.0", "Expected exact protected tag ref"),
            ("GITHUB_EVENT_NAME", "workflow_dispatch", "Only the original published release attempt"),
        ):
            with self.subTest(key=key, val=val):
                result = self.run_plan(source, context=dict(context, **{key: val}))
                self.assertEqual(result.returncode, 2, result.stdout + result.stderr)
                self.assertIn(reason, result.stderr)

    def test_release_event_must_be_published_non_prerelease_and_match_tag(self):
        source = self.release()
        context = self.context(source)
        event_path = Path(context["GITHUB_EVENT_PATH"])
        for action, draft, pre, tag in (
            ("edited", False, False, TAG), ("published", True, False, TAG),
            ("published", False, True, TAG), ("published", False, False, "greasyfork-v9.0.0")
        ):
            with self.subTest(action=action, draft=draft, pre=pre, tag=tag):
                event_path.write_text(json.dumps({"action": action, "release": {
                    "tag_name": tag, "draft": draft, "prerelease": pre}}))
                result = self.run_plan(source, context=context)
                self.assertEqual(result.returncode, 2, result.stdout + result.stderr)
                self.assertIn("Not the approved published stable release", result.stderr)

    def test_no_empty_plan(self):
        self.plan["scripts"]=[]
        self.rejected("Empty or invalid promotion plan")

    def additional_info_fixture(self, *, previous=None):
        path=PILOT.rsplit("/", 1)[0]+"/efem360.readme.tr.md"
        if previous is not None:
            # Make a new stable fixture parent with exact existing Markdown.
            self.write(PILOT, self.old)
            self.git("checkout", "-q", "greasyfork-stable")
            self.write(path, previous)
            self.stable=self.commit("stable additional-info baseline")
            self.git("checkout", "-q", "-")
            self.write(PILOT, self.new)
        data=b"# Reviewed Turkish description\n"
        self.write(path,data)
        self.registry["scripts"][0]["additionalInfo"]=[{"path":path,"locale":"tr"}]
        self.entry["additionalInfo"]=[{"path":path,"sha256":sha(data),"previousSha256":sha(previous) if previous is not None else None}]
        return path,data

    def test_additional_info_new_and_code_one_atomic_commit(self):
        path,data=self.additional_info_fixture()
        self.write("Instagram/pilot/README-private.md",b"not approved")
        source=self.release()
        result=self.run_plan(source,apply=True)
        self.assertEqual(result.returncode,0,result.stderr)
        output=json.loads(result.stdout);commit=output["commit"]
        self.assertEqual([x["path"] for x in output["scripts"]],[PILOT])
        self.assertEqual([x["path"] for x in output["additionalInfo"]],[path])
        self.assertEqual(output["additionalInfo"][0]["locale"],"tr")
        self.assertEqual(self.git("show",commit+":"+path),data.decode().strip())
        self.assertEqual(sorted(self.git("diff-tree","--no-commit-id","--name-only","-r",commit).splitlines()),sorted([PILOT,path]))
        self.assertEqual(self.git("rev-parse", "greasyfork-stable"),self.stable)

    def test_registered_markdown_must_have_plan_digest(self):
        self.additional_info_fixture()
        del self.entry["additionalInfo"]
        self.rejected("All registered additional-info paths")

    def test_unregistered_additional_info_rejected(self):
        self.additional_info_fixture()
        del self.registry["scripts"][0]["additionalInfo"]
        self.rejected("Unregistered or duplicate")

    def test_additional_info_digest_mismatch(self):
        self.additional_info_fixture()
        self.entry["additionalInfo"][0]["sha256"]="0"*64
        self.rejected("Additional-info candidate hash mismatch")

    def test_unexpected_existing_doc_baseline_rejected(self):
        self.additional_info_fixture(previous=b"# Stable old description\n")
        self.entry["additionalInfo"][0]["previousSha256"]="0"*64
        self.rejected("Additional-info stable baseline hash mismatch")

    def test_unchanged_registered_doc_verified_without_extra_commit_path(self):
        path,data=self.additional_info_fixture(previous=b"# Reviewed Turkish description\n")
        result=self.run_plan(apply=True)
        self.assertEqual(result.returncode,0,result.stderr)
        output=json.loads(result.stdout)
        self.assertEqual(output["additionalInfo"],[])
        self.assertEqual(self.git("diff-tree","--no-commit-id","--name-only","-r",output["commit"]),PILOT)
        self.assertEqual(self.git("show",output["commit"]+":"+path),data.decode().strip())

    def test_existing_markdown_changed_with_matching_old_digest(self):
        path,data=self.additional_info_fixture(previous=b"# Stable old description\n")
        result=self.run_plan(apply=True)
        self.assertEqual(result.returncode,0,result.stderr)
        output=json.loads(result.stdout);commit=output["commit"]
        self.assertEqual(self.git("show",commit+":"+path),data.decode().strip())
        self.assertEqual(output["additionalInfo"][0]["previousSha256"],sha(b"# Stable old description\n"))

    def test_markdown_symlink_or_executable_rejected(self):
        path,_=self.additional_info_fixture()
        p=self.root/path;p.unlink();p.symlink_to("../../unrelated.txt")
        self.rejected("Not a regular non-executable Git blob")

    def test_additional_info_invalid_text_rejected(self):
        path,_=self.additional_info_fixture()
        bad=b"\x00bad";self.write(path,bad)
        self.entry["additionalInfo"][0]["sha256"]=sha(bad)
        self.rejected("Additional info must be nonempty text")

    def test_additional_info_other_script_or_traversal_rejected(self):
        self.additional_info_fixture()
        self.registry["scripts"][0]["additionalInfo"][0]["path"]="YouTube/second/README.md"
        self.rejected("Unexpected or duplicate additional-info path")

    def test_additional_info_duplicate_locale_rejected(self):
        self.additional_info_fixture()
        self.registry["scripts"][0]["additionalInfo"].append({"path":"Instagram/pilot/README.md","locale":"tr"})
        self.rejected("Invalid or duplicate additional-info locale")

    def test_additional_info_duplicate_path_rejected(self):
        self.additional_info_fixture()
        self.registry["scripts"][0]["additionalInfo"].append(dict(self.registry["scripts"][0]["additionalInfo"][0],locale="en"))
        self.rejected("Unexpected or duplicate additional-info path")

    def test_additional_info_does_not_bypass_manager_evidence(self):
        self.additional_info_fixture()
        self.proof["result"]="BLOCKED";self.entry["evidenceSha256"]=sha(encode(self.proof))
        self.rejected("Manager evidence is not PASS")

    def test_additional_info_does_not_bypass_version_increase(self):
        self.additional_info_fixture()
        self.write(PILOT,self.old)
        self.entry.update(version="1.0.1",sha256=sha(self.old))
        self.rejected("Version must strictly increase")

if __name__ == "__main__":
    unittest.main()
