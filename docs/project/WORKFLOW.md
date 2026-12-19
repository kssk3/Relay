# Working through a Relay issue

## Choose one outcome

Use the active Linear issue for scope and status. Check the [project goal](../../GOAL.md) and [roadmap](ROADMAP.md). Identify the base commit, affected paths, exclusions, success and failure examples, learning mode and authorized stopping point. During M0, use the [foundation exercises](FOUNDATION.md) for context.

## Require a linked change

Follow the [start record and PR procedure](../how-to/issue-first.md). Confirm a real Relay MVP issue before any shared implementation, tooling, policy or independent documentation change. Resume an existing outcome when possible. Without verified scope, limit work to discussion, research and drafts. Start from dev on an issue branch. Include affected docs and review repairs in the same outcome.

Before opening a PR, require the human author’s own three to five Korean lines in the [PR template](../../.github/pull_request_template.md). Agents must pause for missing writing. Review the actual decision, scope, evidence, document impact and remaining risk. Follow required checks, human approval and verified integration before closing.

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

### Guide an issue exercise

Start with the issue's learning goal and one observable outcome. Ask what the learner already knows about the difficult step. In FAST mode, confirm purpose and impact, report the check and stop. For GUIDED and DEEP, use the reference above and work through one decision at a time.

1. **Predict.** Show a concrete input and the relevant code or rule. Ask what will happen and wait. Let each contributor predict independently before sharing anyone else's answer.
2. **Follow the answer.** Identify what the evidence supports and what remains uncertain. If the prediction differs from the code, trace the actual inputs and return value together. If a prerequisite is missing, explain it with a worked example. If the learner asks for the answer, give it directly.
3. **Change one condition.** Keep the other inputs fixed. Ask for the new outcome, then explore the cost or failure introduced by the learner's choice. For example, keep a valid branch and PR title but omit the issue ID from one commit. Which check sees that message? If the learner expects CI to catch it, compare the [hook](../../.githooks/commit-msg) with the arguments passed by [checkPR](../../scripts/issue-gate.mjs).
4. **Test a hypothesis.** Choose the smallest observation that could disprove the explanation. If a second error appears after a fix, check whether the first failure previously prevented that step from running. Compare before and after with the same input when authorized. Label a code trace, a proposed experiment and an executed result separately.
5. **Reflect and stop.** Ask what changed from the original prediction and which evidence changed it. In GUIDED, finish when the learner explains the failure and handles a variation independently. In DEEP, also check the learner's own test, implementation, tradeoff and small independent change. If evidence is missing, name the next unverified step and pause. Keep private reflections out of shared records.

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

Linear tracks delivery of Relay. A public GitHub report is input for triage. Relay Todos and Issues are product concepts. None of these creates an entry in another system automatically.

1. Search the Relay team for the same outcome. Reuse the existing issue or prepare the [issue template](ISSUE_TEMPLATE.md). Agents may draft, compare and summarize. Create or update only within authorized scope after checking the target team and duplicates. Keep drafts local when access is missing.
2. Agree on an issue owner, learning partner, product validator and learning mode. The owner drives the change. The partner proposes a failure case and explains the decision back. The validator checks the original work scenario, visibility and acceptance criteria. Rotate all three roles on the next outcome. Resolve disputed scope, permissions, priorities and product decisions together.
3. Use an issue-specific branch from the agreed base for shared changes. Identify shared contracts before concurrent work. Coordinate edits to the same files. Check affected producers and consumers together.
4. The owner updates affected documents with the change. The partner checks examples against the diff. The validator records any gap between the expected and observed user outcome. This learning exercise does not replace required independent code review.
5. Before switching owners, leave the revision, verified result, remaining uncertainty and next action in the issue or a draft. Keep progress out of static guides. Do not close work on the strength of a proposed check.

### Proposed two-week team pilot

**For team discussion.** The pilot starts only if all three contributors agree. Until then, the existing workflow applies. Agree on availability, the first outcome and who will coordinate the two weeks. No permanent lead or ownership assignment follows from this proposal.

Can we make handoffs easier without spending more time in meetings? Before starting, pick one recent handoff and note what a teammate needed to ask before resuming. If there is no example, use week one as the baseline.

#### Who decides?

| Question | Proposed way to reach a decision |
|---|---|
| What should we demonstrate next? | One contributor gathers options and constraints while continuing to rotate through issue roles. All three agree on the [milestone outcome](ROADMAP.md#agree-on-the-next-product-outcome), capacity and scope. |
| How should we implement an agreed behavior? | The issue owner asks for a counterexample, chooses a reversible approach within scope and records the tradeoff. The validator checks the user's result. |
| Does a choice affect shared contracts, permissions, product behavior, priorities or another person's workload? | The owner explains the options and who is affected. Resolve it together. If unresolved, record the open question and continue only independent work. |

#### Try one outcome each week

1. **Plan together (25 minutes).** Pick one result a teammate can demonstrate, one failure case and the three roles. Reuse the [issue template](ISSUE_TEMPLATE.md). During the week, share progress, next action and blockers asynchronously using sanitized examples.
2. **Demonstrate (30 minutes).** The owner shows the result, the partner tries a variation and the validator describes any gap. A design walkthrough can demonstrate understanding. Claim working software only with an executed check.
3. **Reflect (20 minutes).** Rotate the facilitator. Record one failed prediction, what it taught us and one thing to change in the same issue. Leave enough context for the next owner to resume without private chat.

| Week | Example for the three contributors | Evidence to bring back |
|---|---|---|
| 1 | In [REL-1](../tutorials/first-linear-issue.md), predict independently what happens after a lost response and when two employees report the same symptom. | Compare the three predictions. Record the decision or open question and a counterexample. Keep retry behavior open until agreed. |
| 2 | Rotate roles for the next outcome. Choose one [M0 exercise](FOUNDATION.md) from REL-3 through REL-6 that fits the available time. | The new owner resumes from the issue and repository. Show an expected failure and let a teammate explain what changes under a different input. |

Use the second reflection to **keep, change or stop** the pilot. Compare missing handoff details and actual meeting time against the baseline and the proposed 75 minutes per week. Ask each contributor what they could explain or change independently. Record any unmeasured effect as unknown. Keep only practices the team agrees helped. The pilot does not change learning modes, review requirements or publication authority.

### Learn the workflow before automating it

Try each unfamiliar Linear action together on authorized work. Let agents draft repetitive steps after the team can explain the result. Keep product scope, priorities, sharing, security and final acceptance with people. Record one sanitized before/after example per contributor in the [issue template](ISSUE_TEMPLATE.md). Separate actual measurements from hypotheses and keep private reflections out of public artifacts.

### Documentation impact

Choose the reader's purpose using the [Diátaxis index](../index.md). Update the affected page in the same change. Link to the owning page instead of copying its instructions. One change rarely needs all four kinds of documentation.

| Change | Update when the decision or behavior changes |
|---|---|
| Product purpose or observable user journey | GOAL and matching English and Korean README examples, marking planned behavior |
| Domain rule or learning exercise | FOUNDATION and affected tests when implemented |
| Setup, commands or prerequisites | CONTRIBUTING and affected configuration |
| Agent behavior or delivery process | AGENTS for shared instructions, WORKFLOW for procedure |
| Milestone scope or module boundaries | ROADMAP and affected contracts |

Check links and examples before handoff. If no document changes, record why in the issue or change summary. Keep personal study notes optional. When a consequential decision spans issues, preserve the context, alternatives, consequences and evidence in a versioned decision record linked from the relevant guide.
