# Relay roadmap

The [project goal](../../GOAL.md) explains why Relay exists. Start with the [foundation exercises](FOUNDATION.md). Use Linear for live progress.

## Delivery sequence

These are proposed delivery boundaries. M0 and M1 retain the existing type modeling and modular architecture exercises. Later phase numbers describe product outcomes, not live Linear milestone names. Preserve existing issue identifiers and reconcile scope in Linear before starting changed work.

| Phase | Outcome | Evidence to collect |
|---|---|---|
| 0 | Three-person onboarding, M0 domain modeling and M1 module boundaries | Compare independent REL-1 predictions. Reject invalid states and swap a storage adapter without changing a use case. |
| 1 | First desktop release | Capture privately with a shortcut, restart and retrieve the same Todo without a server. |
| 2 | Account and sync | Edit, complete and reload an item. Exercise conflicts, access denial, middleware and SQL. |
| 3 | Personal capture MVP | With desktop closed, capture through an authorized remote MCP client. Reopen desktop and find one item even after a retry. |
| 4 | Team work | Share selected fields, answer or link work, and follow up. Verify one primary Issue per conversion under concurrent PostgreSQL requests. |
| 5 | AI Hub | Draft templates and suggest teams. Keep unknowns explicit and manual capture available during outages. |
| 6 | Collaboration channels | Start with Slack mentions, then evaluate other adapters. Test delivery, acceptance and recovery independently. |
| 7 | Operations and validation | Exercise Nginx, Docker, CI, sessions, isolation, query plans and recovery. Evaluate encrypted content and device loss. Compare real workflows with a measured baseline. |

Phases 1–3 build toward personal capture anywhere. Team delivery follows that milestone. Test security and collect individual AX evidence throughout. A browser client, native mobile app and custom personal assistant are outside the first MVP. The [capture reference](../reference/capture.md) describes targets rather than shipped interfaces.

## Agree on the next product outcome

The first desktop release is the starting point. The team still needs to reconcile two uses of “MVP” before changing the sequence. The [two-week pilot](WORKFLOW.md#proposed-two-week-team-pilot) can test how we work together while that choice remains open.

| Candidate after local capture | One outcome to measure | Scope tradeoff |
|---|---|---|
| Personal capture first, as proposed above | Count how many remote capture attempts leave exactly one Todo after retry and desktop restart, out of all scenarios tried. | Account access and sync come first. Team submission waits. |
| Team requests first, as described in the original Linear MVP brief | Count how many requesters can submit selected fields and find the answer or linked Issue status without help, out of all participants. Use a separate authorized reviewer. | Defer remote MCP and revisit the order of phases 2–4. Keep identity and access checks for shared work. |

For either choice, agree on the user, task, target date, success threshold and first feature to drop if time runs short. For the first desktop release, for example, defer visual polish before cutting local recovery. Preserve privacy, access checks, retry guarantees and hands-on learning wherever applicable.

Record the agreed scope and tradeoff once, link the decision here and reconcile the corresponding Linear milestone before starting changed work. Keep dates and measured results in Linear. Selecting a pilot does not select an MVP.

## Architecture direction

Keep a TypeScript modular monolith with domain ports and replaceable adapters. Compare Electron and Tauri before selecting a desktop runtime. Check supported operating systems, shortcut handling, process isolation and packaging. Evaluate React, Vite, TanStack Router and TanStack Query for the renderer, and Fastify and PostgreSQL for the server. Introduce dependencies only when the current outcome requires them.

Organize top-level directories by business capability. Within each, give the core and its adapters separate pnpm packages. Add desktop and server as sibling directories at the repository root when needed.

| Package | Responsibility | Dependency direction |
|---|---|---|
| @relay/todo-core | Domain rules, use cases and ports | No external runtime dependencies |
| @relay/todo-http | Validate HTTP input and call inbound ports | Public core contracts |
| @relay/todo-postgres | Implement persistence ports | Public core contracts |

At bootstrap the adapters contain package declarations only. Use public contracts across modules. Wire implementations at server startup. Coordinate conversion through ports and verify atomicity in the database.

## Integration boundaries

Keep the first workflow independent of Slack. A Todo can end with an answer or link to one primary Issue. Use the [cross-team examples](FOUNDATION.md#compare-team-outcomes) to explore later work without adding department packages to M0.

Desktop input, Slack events and MCP tools should enter the same application rules through separate adapters. Authenticate independently of model-supplied fields. A local MCP process alone cannot meet the desktop-closed scenario. Verify account authorization, revocation and idempotency on the remote path.

Start team chat intake with explicit Slack mentions. Verify the source and actor, then persist intake before reporting success. Distinguish repeated events from similar reports. Attach thread replies to the original Todo. Retry failed notifications independently. Restrict MCP tools to the actor's permissions and leave Issue approval to a human.

Resolve the destination through a workspace-owned mapping. Check the actor, destination audience and allowed fields before sending. If a team is unknown or access cannot be established, hold for review. Do not copy private links, amounts or attachments into a broader channel. A delivery receipt proves neither acceptance nor resolution.

Classify sensitive information from the start. Keep end-to-end encrypted content out of server-side AI processing. Encryption in Relay cannot protect the original Slack message retroactively.
