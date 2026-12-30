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

    def run_plan(self, source=None, apply=False, tag=TAG):
        source = source or self.release()
        cmd = ["python3", str(SCRIPT), "--source", source, "--stable", self.stable, "--tag", tag]
        if apply: cmd += ["--apply"]
        return subprocess.run(cmd, cwd=self.root, text=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)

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

    def test_no_empty_plan(self):
        self.plan["scripts"]=[]
        self.rejected("Empty or invalid promotion plan")

if __name__ == "__main__":
    unittest.main()
