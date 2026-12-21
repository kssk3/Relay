# Working through a Relay issue

## Choose one outcome

Use the active Linear issue for scope and status. Check the [project goal](../../GOAL.md) and [roadmap](ROADMAP.md). Identify the base commit, affected paths, exclusions, success and failure examples, learning mode and authorized stopping point. During M0, use the [foundation exercises](FOUNDATION.md) for context.

## Decide who does what

| Mode | Learner | Agent |
|---|---|---|
| DEEP | Predict a result, write the key tests and implementation, justify a tradeoff and make a small independent change. | Explain the principle and a failure case. Use a separate example. Leave the target solution to the learner unless explicitly requested. |
| GUIDED | Follow a working example, then solve a variation. | Give prerequisites, file and insertion point, a complete reference example, commands and expected results. |
| FAST | Confirm the purpose and impact. | Handle repetitive setup and fixtures, check the result and report evidence. |

Treat type modeling, routing, caching, SQL, authentication, authorization and key management as hands-on topics. Reconsider delegated work if it affects permissions or data integrity.

## Learn from an existing solution

For DEEP and GUIDED issues, start with the decision that is hard to make. Look for relevant prior projects and Obsidian insights when available. Choose a product workflow, primary article, source file or regression test that exposes the same problem. Keep research proportional to the decision.

1. Observe a concrete input and outcome. Look for the constraint in documentation, tests or the author's explanation.
2. Separate observed behavior, stated intent, your interpretation and what Relay has reproduced. Mark unknown intent explicitly.
3. Predict what would break if the design were removed. Reproduce the smallest useful case or follow a reference implementation in a separate example.
4. Adapt the idea to Relay. Compare it with a simpler alternative using the same input and acceptance criteria. Record what was adopted, changed or rejected and why.
5. Have the learner explain the failure condition and solve a variation. A passing test and an independent explanation are separate evidence.

For example, distinguish a repeated delivery of one message from two employees describing the same symptom. Test the two inputs before choosing a deduplication key.

### Capture the decision in the issue

Use the existing issue for a short record of the decision. For a design exercise, a worked example can show the reasoning. Reserve claims about runtime behavior for executed checks.

- **Reference** — Link to the relevant behavior or code. Identify the author's stated reason if available.
- **Prediction** — Describe one input that would expose a difference between the alternatives.
- **Choice** — Explain the constraint in Relay, the alternative rejected and the cost of the choice.
- **Evidence** — Distinguish the predicted outcome from the observed result. Identify what still needs a test.

## Implement and verify

1. For behavior changes, write a failing test and confirm the intended failure. Make the smallest change that passes, then refactor and check affected callers.
2. Check documentation content and links for documentation edits. Test concurrency claims against a real database.
3. Record changed paths, commands, outcomes, limits and the next step in the issue or current brief. After candidate checks pass, obtain independent read-only review for nontrivial code.
4. Resolve blocking findings and repeat affected checks. Keep the issue open while required learning evidence is missing.
5. Publish only to the authorized destination and verify remote state. Merge and deployment each require their own authority.

## Share ownership

Linear tracks delivery of Relay. A public GitHub report is input for triage. When issue sync is enabled, a GitHub issue and a Linear issue may already represent the same work. Check linked records in both tools before creating a new issue. Keep shared text safe for the public repository. In-product Relay Todos and Issues are separate from these development records.

1. Search the Relay team for the same outcome. Reuse the existing issue or prepare the [issue template](ISSUE_TEMPLATE.md). Agents may draft, compare and summarize. Create or update only within authorized scope after checking the target team and duplicates. Keep drafts local when access is missing.
2. Name one issue owner (DRI), a learning partner, a product validator and the learning mode. The DRI designs the change, writes success and failure tests for behavior changes, checks the result and [updates affected guidance](#documentation-impact). The partner challenges one assumption and explains the decision back. The validator tries the original user scenario, including visibility and denial. Rotate these responsibilities across outcomes. Everyone implements. No dedicated QA or fourth sign-off is required.
3. Use an issue-specific branch from the agreed base. Agree on shared contracts before working in parallel. Coordinate edits to the same files. Check affected producers and consumers together. The DRI can choose a reversible implementation within scope. Resolve changes to shared contracts, product behavior, permissions, priorities and others' workload together. Continue independent work while a decision is open.
4. The partner checks examples against the diff. The validator records any gap between expected and observed behavior. Neither activity replaces the owner's tests or required independent review.
5. Before a handoff, record the revision, attempted approaches, verified result, remaining uncertainty and next check in the issue or draft. The incoming contributor reproduces the result, explains the failure condition and tries a variation. Reuse existing tests and add regression coverage for a new failure. For design work, walk through a counterexample. Record who accepts unfinished work. The current DRI stays responsible until acceptance, even when areas rotate.

### Proposed two-week team pilot

Start when all four contributors agree on availability, one weekly outcome and a coordinator for the trial. Keep the [MVP choice](ROADMAP.md#agree-on-the-next-product-outcome) separate. Use T-shaped learning. Each person goes deep on one recurring problem and practices tracing, testing and changing work in other areas. Choose tasks from real dependencies. Two pairs can work on two problems when there are fewer than four independent tasks.

For example, when desktop, domain, request handling and storage are all in scope, start with one contributor per area. On Wednesday each person takes the next area in that list, with storage moving to desktop. In later weeks return to a specialty for one block and rotate the other. Do not introduce a server just to fill a slot.

| When | Work together | Result |
|---|---|---|
| Monday at 10:00, 30–60 minutes | Choose one user scenario or design result, success and failure examples, shared interfaces and what to cut. | Assign areas for Monday and Tuesday. Each DRI checks for existing issues before proposing gaps. |
| Monday and Tuesday | Study a reference, make a prediction and try the smallest implementation or reproduction. | Show a result and record what failed. Raise blockers immediately. |
| Wednesday at 10:00, 30–60 minutes | Demonstrate results, exchange areas and agree who finishes unresolved issues. | Name the first check for each handoff. Keep a nearly resolved problem with its DRI when continuity matters and reduce their new workload. |
| Wednesday and Thursday | Reproduce a teammate's result, challenge a condition and extend or integrate the work. | Bring evidence and the hardest unresolved question to Friday. |
| Friday at 10:00, 60 minutes | Review the demo, resolved issues, open issues and difficult decisions. | Pick one problem worth a shared experiment. |

**Friday after the meeting.** Agree on the same input, constraints and pass/fail criteria. Two pairs independently predict, try a small experiment and report observed results and limits before comparing. Combine useful findings, test the chosen approach and record the decision or next check with one DRI in the issue. If no comparison would help, integrate and use the product together.

For [REL-1](../tutorials/first-linear-issue.md), collect four independent predictions first. One pair can trace retries and the other the stored relationships. Compare both against the same histories. Leave the retry response open until agreed. In week two, rotate partners and apply the handoff to a suitable [M0 exercise](FOUNDATION.md).

After two weeks compare demonstrable outcomes, time spent in meetings, missing handoff information and what each person could explain or change independently. Check who actually made difficult decisions. Keep, change or stop the trial together. Existing learning modes, review and publication rules still apply.

### Learn the workflow before automating it

Try each unfamiliar Linear action together on authorized work. Let agents draft repetitive steps after the team can explain the result. Keep product scope, priorities, sharing, security and final acceptance with people. Record one sanitized before/after example per contributor in the [issue template](ISSUE_TEMPLATE.md). Separate actual measurements from hypotheses and keep private reflections out of public artifacts.

### Documentation impact

Before handoff or PR preparation, the owner checks the final diff, including new files and review fixes. Ask whether a reader following the existing instructions would get a different result, miss a constraint or use a stale command.

1. Find the owning page in the [documentation index](../index.md). Check related examples, links and both README languages. If behavior or guidance changed, update affected pages in the same change and PR. Keep plans distinct from shipped behavior.
2. Check the examples against the implementation or documented procedure and verify links and anchors. List unexecuted checks and any scope or access blocker explicitly.
3. Record one outcome in the issue or draft and carry it into the PR summary. Give the updated paths and observed checks, or identify the unchanged contract and why the guidance remains accurate. Recheck after edits. A missing required update is an open gap.

| Change | Update when the decision or behavior changes |
|---|---|
| Product purpose or observable user journey | GOAL and matching English and Korean README examples, marking planned behavior |
| Domain rule or learning exercise | FOUNDATION and affected tests when implemented |
| Setup, commands or prerequisites | CONTRIBUTING and affected configuration |
| Agent behavior or delivery process | AGENTS for shared instructions, WORKFLOW for procedure |
| Milestone scope or module boundaries | ROADMAP and affected contracts |
| API input, failure response, permissions or storage guarantees | Owning reference, affected callers' examples and tutorials |

For example, a new setup command requires updating CONTRIBUTING and any copied commands. A private helper rename with identical inputs, outputs and failure behavior needs no documentation edit if no guide names it. Check for references before making that claim.

**Where records live.** Keep attempts and handoffs in Linear, the diff and verification in the PR, and current behavior in the repository guides. For consequential decisions spanning issues, link a versioned decision record with alternatives, consequences and evidence. Keep raw agent chats and personal reflections private and optional. Share only sanitized, verified findings that another contributor needs. Personal notes are never a PR prerequisite.
