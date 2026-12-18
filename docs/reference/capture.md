# Capture and sharing rules

Design targets for discussion and tests. No API, tool schema, desktop client or synchronization service is shipped at bootstrap.

| Term | Meaning |
|---|---|
| Request | The original input and its source context. The source audience may differ from the destination audience. |
| Todo | A personal item or a request to handle. A reply can resolve a request without execution work. |
| Issue | Approved execution work with an owner and completion criteria. Linear issues track development of Relay separately. |
| Delivery | A notification reached a destination. Acceptance requires a responsible person. Resolution requires an outcome. |

## Intended behavior

| Input | Expected result | Boundary |
|---|---|---|
| Desktop shortcut | Save a private Todo and find it after restart | No automatic submission to a team |
| Compatible personal agent over remote MCP | Save for the authorized account and sync the same item to desktop | No implicit team access or assumed support by any named client |
| Share title only | Deliver the chosen title to an authorized team | Exclude private notes, unrelated Todos, links and attachments unless selected and permitted |
| Slack mention or another connected tool | Structure the request using an allowed template, suggest a team and retain source context | Verify sender, workspace, destination and fields. Hold uncertain routing for review |
| Retry after a lost response | Avoid duplicate effects for the same operation | Recheck access before returning a result. Similar text alone is insufficient |
| Two independent reports | Preserve separate follow-up and visibility | A reviewer may consider linking shared work without exposing private reports |

## Open contracts

Personal capture candidates are `create_todo`, `list_todos` and `get_todo`. Exact names, inputs, scopes, retry identifiers and conflict behavior are undecided. Editing, submitting and approving team work require separate decisions. Keep private content out of the model context unless processing is authorized. The [roadmap](../project/ROADMAP.md) records integration constraints.
