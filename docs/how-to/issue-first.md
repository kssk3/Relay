# Deliver one Linear issue

Use this guide for a repository change, including independent documentation or policy work. Reading, discussing and practicing away from the shared change do not require tickets.

## Before editing

1. Fetch origin and inspect the working tree. Search Relay / Relay MVP for the outcome. Reuse the matching issue or use the [issue template](../project/ISSUE_TEMPLATE.md) to prepare one. Register only with permission. If the issue cannot be confirmed, stop at a draft. A GitHub report is input for triage.
2. Copy the start record below into your session. Resolve missing scope, ownership and acceptance with the team. Do not assign teammates by inference.
3. Start a branch from the agreed dev revision, or resume the existing issue branch. Never overwrite local edits. One outcome normally has one PR. Include related documentation and review corrections in it.

```text
Issue / outcome / exclusions:
Owner / learning partner / product validator / learning mode:
Base SHA / branch / affected contracts:
Expected success / denial or failure:
Docs affected / authorized stopping point:
```

## Set up a trusted clone

Inspect the tracked hook before enabling it. Run from the repository root in a trusted checkout with Git and Node.js 24. Use Git for Windows with its shell on Windows. Check Node is visible to the Git client, including GUI clients.

```sh
corepack pnpm hooks:install
git config --show-origin --get core.hooksPath
corepack pnpm test:policy
```

Expect `.githooks` and passing policy tests. Repeat for each independent clone. Linked worktrees share local Git configuration, and the relative path runs hooks from the current checkout. Do not check out untrusted changes with hooks enabled. The installer refuses conflicting paths and existing default hooks. Preserve them and arrange a reviewed integration that invokes the Relay commit-msg hook with the message path. To undo only this installation, confirm the local value is still `.githooks` and run `git config --local --unset core.hooksPath`.

## Name the work

Substitute the real ID throughout. Use feat, fix, docs, chore, refactor, security, test or spike. Use a lowercase hyphenated slug.

```sh
git fetch origin dev
git switch -c chore/REL-7-issue-gate origin/dev
# Stage only reviewed paths after completing the checks.
git commit -m "[REL-7] chore: enforce issue checks"
```

The required subject prefix is `[REL-N] ` followed by a summary. Use the same prefix on the Korean PR title. A local commit-msg hook checks the branch and subject offline. It rejects direct commits on dev/main and detached HEAD. It cannot prove that an issue exists. Fix the branch or subject and retry. Rebase or replay commits on a trusted issue branch with care. Local hooks can be bypassed, so reviewers must check the commit list.

## Prepare the PR in Korean

Use the [PR template](../../.github/pull_request_template.md) in its exact order for every dev PR, including drafts and CLI submissions. Put the bare ID on its own line. Remove the hints and fill every field. Use bullets inside sections instead of adding level-two headings.

**Author checkpoint.** The person doing the work writes `작성자 기록` in their own words. Use three to five nonblank lines in Korean, separated by actual newlines. Explain the original problem, what you personally tried or verified and why, and what you learned or still doubt. Distinguish your contribution from the agent's. A failed prediction is useful evidence. Do not copy private reports.

An agent may collect facts, organize commands and flag missing evidence. Ask the author for their lines and wait before creating even a draft PR. Never generate, translate, rewrite or fill the author's section on their behalf. Preserve the exact submitted lines on later edits. If facts disagree with the text, ask the author to correct it. Confirm publication authority separately. The reviewer asks the author to explain a decision. A language and length check cannot establish authorship.

## Activate and diagnose CI

- The ordinary PR workflow runs policy tests without Linear credentials. The separate [verification workflow](../../.github/workflows/linear-issue.yml) runs on dev-targeted PR metadata from the trusted base. It never runs the head, installs packages or interprets PR text as commands.
- Before activation, an administrator must restrict the `linear-verification` environment to protected dev deployments only, restrict workflow edits through trusted review and store a dedicated read-only Linear API key scoped to Relay as environment secret `LINEAR_READ_KEY`. Never place this key in the repository, PR, local hook or untrusted job. Verify access to the configured Relay MVP project ID.
- The first PR introducing this workflow needs manual validation because the base lacks it. After landing, exercise valid, invalid, edited and mismatched PRs. Confirm the resulting head status, then require `relay/linear-issue` and the observed policy job on dev. A failing job alone does not enforce branch protection.
- A missing key, lookup failure or unknown issue must not pass. Correct the metadata or restore service and retry with current PR data. The job rechecks live dev PRs before and after Linear lookup. Shared heads fail closed. Give each PR a unique commit and rerun after resolving collisions. More than 100 open dev PRs requires pagination support before checks can pass. The status is attached to a commit, so check the current PR body, latest run and issue scope before approval, especially for reused heads. The check does not establish when work began or that a real issue covers the diff.
- Keep automation and release PRs out of implicit exceptions. Before enabling a dependency bot, define how maintainers link real issues and supply the human note, or bring updates through a compliant issue branch. A release to main needs a separate release decision.

## Handoff

Copy the evidence section of the [issue template](../project/ISSUE_TEMPLATE.md). Include the reviewed revision, test observations, documentation impact, open risk and next owner. Wait for the required review, authorized integration and verification before closing.
