# Onboard a fresh agent

Use this guide when asked for onboarding or a project introduction. Output a report in Korean unless the contributor asks otherwise. Treat the repository as sufficient context.

## Inspect without changing anything

1. Read [AGENTS.md](../../AGENTS.md), [GOAL.md](../../GOAL.md), a README, [Contributing](../../CONTRIBUTING.md) and the [documentation index](../index.md). Follow the workflow, roadmap, foundation and capture links. Do not restart this guide when a link points back here.
2. From a checkout, inspect the revision, branch, working tree and tracked files with the following read-only commands. Read package metadata, TypeScript configuration and the source files those paths identify. With a repository connector, use the available ref and file reads instead. If the revision or local state is unavailable, say so.
3. With read access to Linear, confirm team Relay, project Relay MVP and [REL-1](https://linear.app/mercuryk/issue/REL-1). Otherwise mark live status unknown and use the repository exercise. Do not infer completion from the roadmap or create a replacement issue.
4. Do not install dependencies, run tests, modify files, sync branches, post messages, change external state or read secrets during this analysis. Separate setup and implementation require their own request. Never include private paths or unrelated workspace data in a shared report.

```sh
git rev-parse HEAD
git status --short --branch
git ls-files
```

## Return one short report and stop

- **Evidence** — revision, local differences if visible, access limits, and paths supporting each implementation claim. Report unexecuted checks as unverified.
- **Purpose** — who uses Relay and why three contributors are learning AI transformation (AX) through it.
- **Product** — trace a private idea from a compatible remote agent to desktop and selective sharing. Contrast an advertising reply with design work requiring an Issue. Explain what stays private, what AI suggests and who authorizes action.
- **Scope** — separate implemented behavior, proposed milestones, unresolved choices and live Linear status. Identify the first desktop release and the later remote capture goal.
- **Collaboration** — explain the three rotating roles, learning modes, documentation ownership and one example of individual portfolio evidence. State how to handle a missing prerequisite and what evidence ends a [guided exercise](../project/WORKFLOW.md#guide-an-issue-exercise).
- **Next action** — point to the [first exercise](../tutorials/first-linear-issue.md). Leave the retry response undecided. Do not begin the exercise automatically.

## Compare across machines

Compare the three reports against the same commit. Look for agreement on behavior and stopping points. Distinguish product tests from [workflow checks](issue-first.md). Explain the author checkpoint without composing a sample reflection. If reports disagree, compare the cited source before changing a rule. A local tool or personal note cannot silently become a project prerequisite.

## Start a separate learning session

After onboarding, each contributor can paste this into a fresh session at the same revision. Replace REL-7 with the agreed issue. For REL-7, use a revision containing the [issue checks](../../scripts/issue-gate.mjs). Share predictions only after everyone has made their own.

```text
Read AGENTS.md and docs/project/WORKFLOW.md. Guide me through REL-7 in Korean.
Check the revision, learning goal and mode. If Linear is unavailable, mark its
state unknown and use the repository example for discussion only.
Start with one question about what I already know and wait for my answer.
Use my answer to choose a prediction and a variation. Explain unfamiliar
concepts with a separate example. Distinguish my explanation from executed checks.
Keep this session read-only. Do not run tests, edit files or post anything.
```

Compare the same input, the changed condition and the evidence each person used. Different follow-up questions are expected. If the sessions disagree about what was verified, check the source together and leave any unrun experiment open.
