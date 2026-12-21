# Relay development issue

Use this for work on Relay in Linear. Search existing issues first. Name the observable outcome in the title, for example “Preserve the original Issue when a conversion response is lost”. Copy the section below into a [Linear standard template](https://linear.app/docs/issue-templates) or a draft. Choose the Relay team and correct milestone in Linear. Remove irrelevant prompts and keep progress in one issue.

## Outcome

- Who needs what result, and why?
- Issue owner / learning partner / product validator / mode (DEEP, GUIDED or FAST)
- Base revision, affected paths and dependencies
- Out of scope and authorized stopping point

- Branch from dev / linked PR when available
- Documentation impact / security and privacy boundaries

### Optional weekly experiment

Use these prompts for a [pilot](WORKFLOW.md#proposed-two-week-team-pilot) or an uncertain product decision. Omit them for routine work.

- This week we expect … because … . We will check by … . What result would change our minds?
- If time runs short, what can wait while preserving the acceptance examples?

## Acceptance examples

- [ ] Given … when … then … (observable success)
- [ ] Given … when … then … (failure, duplicate or denied access)
- [ ] Identify the caller or team that must still work after the change.

## Learning and decision

- Reference and observed behavior (DEEP or GUIDED)
- Prediction and smallest counterexample
- Choice, rejected alternative and cost, or decision still needed
- Owner's explanation and partner's variation
- Agent assistance allowed for this exercise

## Evidence and handoff

- Revision and changed paths
- Commands and observed results, or a worked example for a design decision
- [Documentation impact](WORKFLOW.md#documentation-impact) — pages updated in this change and checks run, or the unchanged contract and why the current guidance still holds
- For a Friday comparison, capture both approaches, results against the same cases, limitations and the decision or open question.
- For a transfer, name the outgoing and accepting owners, the result reproduced and the next check. Until accepted, the current owner remains responsible.
- Partner counterexample, validator observation and required review status
- Unverified behavior, blocker and next action
- For an experiment, compare the prediction with the observed result. What surprised us, and what should the next owner keep, change or stop?

## Individual AX evidence

Each contributor can copy this line into the issue or keep a private record. Use synthetic data for public examples.

- My role and original task → what I tried manually → what the agent did → my decision and peer feedback → test or observation → remaining limitation
- For a claimed improvement, include the baseline, comparison method, units and result. Otherwise label it unmeasured.
