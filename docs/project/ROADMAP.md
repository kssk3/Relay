# Relay roadmap

The [project goal](../../GOAL.md) explains why Relay exists. Start with the [foundation exercises](FOUNDATION.md). Use Linear for live progress.

## Delivery sequence

| Phase | Outcome | Evidence to collect |
|---|---|---|
| 0 | TypeScript domain model | Compare answer-only and execution cases on paper. Distinguish invalid states, separate reports and retries. Replace a storage adapter without changing the use case. |
| 1 | Personal Todo on the web | Save and reload a Todo. Deny access to someone else's draft. Trace URL state, query cache, HTTP middleware and SQL. |
| 2 | Request to Issue | Submit, review, answer or link work and track progress. Verify one primary Issue under concurrent conversion in PostgreSQL. |
| 3 | Operations | Check Nginx forwarding, session protection, tenant isolation, query plans and recovery. |
| 4 | AI Hub | Suggest intent and team separately. Leave ambiguous requests for review. Keep manual intake working during model outages. |
| 5 | Slack and MCP | Route one mention through an approved team mapping and check receipt separately from acceptance. Compare direct REST and MCP calls under the same permissions. |
| 6 | Mobile | Reuse API contracts and check device-specific sessions. |
| 7 | Private data and portfolio | Examine key loss and device enrollment. Publish sanitized examples supported by reproducible evidence. |

The Relay MVP project covers phases 0–2. M0 covers type modeling and M1 covers modular architecture. M2 delivers the personal Todo. M3 connects requests to Issues and M4 verifies the user journey and data isolation.

## Architecture decisions

Use React, Vite, TanStack Router and TanStack Query for the web. Evaluate Fastify and PostgreSQL for the server. Introduce runtime dependencies when the active slice needs them.

Organize top-level directories by business capability. Within each, give the core and its adapters separate pnpm packages. Add web and server as sibling directories at the repository root when needed.

| Package | Responsibility | Dependency direction |
|---|---|---|
| @relay/todo-core | Domain rules, use cases and ports | No external runtime dependencies |
| @relay/todo-http | Validate HTTP input and call inbound ports | Public core contracts |
| @relay/todo-postgres | Implement persistence ports | Public core contracts |

At bootstrap the adapters contain package declarations only. Use public contracts across modules. Wire implementations at server startup. Coordinate conversion through ports and verify atomicity in the database.

## Integration boundaries

Keep the first workflow independent of Slack. A Todo can end with an answer or link to one primary Issue. Use the [cross-team examples](FOUNDATION.md#compare-team-outcomes) to explore later work without adding department packages to M0.

Start with explicit Slack mentions. Verify the source and actor, then persist intake before reporting success. Distinguish repeated events from similar reports. Attach thread replies to the original Todo. Retry failed notifications independently. Restrict MCP tools to the actor's permissions and leave Issue approval to a human.

Resolve the destination through a workspace-owned mapping. Check the actor, destination audience and allowed fields before sending. If a team is unknown or access cannot be established, hold for review. Do not copy private links, amounts or attachments into a broader channel. A delivery receipt proves neither acceptance nor resolution.

Classify sensitive information from the start. Keep end-to-end encrypted content out of server-side AI processing. Encryption in Relay cannot protect the original Slack message retroactively.
