# Check a change for exposed credentials

Install the [Gitleaks 8.30.1 CLI](https://github.com/gitleaks/gitleaks/releases/tag/v8.30.1) on your PATH. Use Git Bash on Windows. Check the hook files in a trusted checkout before enabling them. Inspect `git config --show-origin --get core.hooksPath` and `git rev-parse --git-path hooks` first. Preserve existing hook managers and active hooks. If the Relay hook installer is present, use `corepack pnpm hooks:install`. Otherwise, only with no conflicting hooks, run `git config --local core.hooksPath .githooks`. Linked worktrees share this setting and each checkout supplies its own hooks.

Run these checks at the repository root.

```sh
gitleaks version
sh scripts/scan-secrets.sh staged
sh scripts/scan-secrets.sh history
python3 scripts/test-gitleaks.py
```

The pre-commit hook checks staged content and requires the CLI for nonempty changes. An unstaged edit is outside that snapshot. The synthetic test uses a disposable repository. The history scan needs a full clone and examines commits reachable from HEAD, including additions deleted later. It does not cover unrelated refs, all binary formats or every credential type.

The [CI job](../../.github/workflows/gitleaks.yml) verifies the Linux download against a pinned SHA-256 and scans the checked-out history for PRs and pushes targeting dev and main. It has read-only repository access and needs no service key. A local bypass is possible. Protect changes to the workflow, scanner and hooks through review. Require the observed secrets job in branch rules after a successful hosted trial. Update the version and digest together after checking the official release.

If blocked, remove the credential from the staged content and replace it with an environment lookup. If exposed, revoke or rotate it first, notify maintainers privately and coordinate any history cleanup. Deleting the latest copy does not clear the history scan. Do not paste raw findings in tickets or PRs. Redaction reduces risk but filenames and other context can still identify sensitive data. Report false positives with a synthetic example for review. Repository ignore files and inline exceptions do not silence these scans.
