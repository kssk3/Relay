"""Exercise staged and historical scans on synthetic data outside the checkout."""
from pathlib import Path
import os
import shutil
import subprocess
import tempfile

root = Path(__file__).resolve().parents[1]
env = dict(os.environ, GIT_CONFIG_GLOBAL=os.devnull, GIT_CONFIG_NOSYSTEM="1", NO_COLOR="1")
for key in ("GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"):
    env.pop(key, None)
token = "ghp" + "_" + "Ab3Cd4Ef5Gh6Ij7Kl8Mn9Op0Qr1St2Uv3Wx4"

with tempfile.TemporaryDirectory() as tmp:
    def run(*args, reject=False):
        result = subprocess.run(args, cwd=tmp, env=env, timeout=20,
                                stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
        if token.encode() in result.stdout:
            raise AssertionError("Unredacted fixture in output")
        if reject:
            if not result.returncode or b"leaks found" not in result.stdout.lower() or b"no leaks" in result.stdout.lower():
                raise AssertionError("Expected a leak rejection")
        else:
            result.check_returncode()

    run("git", "init", "-q")
    run("git", "config", "user.email", "test@example.invalid")
    run("git", "config", "user.name", "Test")
    for name in (".githooks/pre-commit", "scripts/scan-secrets.sh"):
        Path(tmp, name).parent.mkdir()
        shutil.copy2(root / name, Path(tmp, name))
    run("git", "config", "core.hooksPath", ".githooks")
    example = Path(tmp, "example.txt")
    example.write_text("clean\n")
    run("git", "add", "example.txt")
    run("git", "commit", "-qm", "clean")
    example.write_text(token + "\n")
    Path(tmp, "other.txt").write_text("safe\n")
    run("git", "add", "other.txt")
    run("git", "commit", "-qm", "unstaged change excluded")
    run("git", "add", "example.txt")
    run("git", "commit", "-qm", "synthetic only", reject=True)
    # Write the synthetic commit only in this throwaway repository.
    run("git", "-c", "core.hooksPath=" + os.devnull, "commit", "-qm", "fixture")
    run("git", "rm", "-q", "example.txt")
    run("git", "commit", "-qm", "removal")
    run("sh", str(root / "scripts/scan-secrets.sh"), "history", reject=True)
print("PASS clean, unstaged, staged, deleted-history and redaction")
