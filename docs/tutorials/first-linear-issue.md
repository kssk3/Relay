# Walk through a first Linear issue

Use one existing exercise to learn how this team coordinates work. No application server or Linear write access is necessary. You will finish with a proposed decision, a counterexample and a handoff.

## 1. Find the work

Open [Relay MVP](https://linear.app/mercuryk/project/relay-mvp-a3510d3da7b7) and [REL-1](https://linear.app/mercuryk/issue/REL-1). Identify the team that owns it, the project that groups the work, the issue's status and its acceptance criteria. An assignee coordinates delivery. Record the two other learning roles in your draft. If access is missing, use [the same cases](../project/FOUNDATION.md) and mark live fields unknown.

## 2. Predict before asking an agent

All four contributors independently write the surviving Todo and Issue IDs for two histories. Alex and Sam submit the same words independently. In a separate history, a reviewer converts Alex's Todo, the server commits I1, the response is lost and the reviewer retries. What should the client see?

- The issue owner explains the initial choice and the client's next action.
- The learning partner changes one condition. What if the first write failed before commit?
- The product validator checks what another workspace or a reviewer who lost access may see.

The fourth contributor traces two simultaneous conversions and identifies what would need a database test. This is a learning exercise for this issue. Keep one owner.

## 3. Compare and hand off

Now ask an agent to compare all four predictions against the examples, flag missing evidence and draft the [decision record](../project/WORKFLOW.md#capture-the-decision-in-the-issue). Compare returning I1 with a conflict response. Keep unresolved disagreements explicit.

A useful draft preserves two independent reports, at most one primary Issue per converted Todo, no partial link before commit and no disclosure across workspaces. A thought experiment cannot establish concurrent database behavior.

For authorized live work, first practice setting the owner, updating status and linking a real dependency together. Reuse REL-1. Do not open a duplicate to practice. Later, link the issue-specific branch and pull request when implementation is in scope. Check the [workflow](../project/WORKFLOW.md) before posting or closing anything. Rotate the three roles for the next outcome.
