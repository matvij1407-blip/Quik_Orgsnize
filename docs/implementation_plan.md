# QuikOrganaze Implementation Plan

## 1. Scope and Goal

QuikOrganaze is a small, client-side task organizer for users aged roughly 14-20 who need a simple way to capture, triage, and complete tasks. The first release should reduce forgotten deadlines and decision paralysis through fast task entry, deadline visibility, priority marking, simple categorization, and persisted state.

The primary target users are students and other people managing frequent short tasks. The documented personas prefer simple mobile-friendly interfaces and check tasks after or during activities.

## 2. Repository Findings

### 2.1 Documentation inventory

| File | Relevance |
|---|---|
| `docs/README.md` | Product goal, proposed MVP, user needs, privacy expectations, and launch scenarios |
| `docs/requirements.md` | Functional and technical requirements |
| `docs/user_person.md` | Student/student-age personas and usage patterns |
| `docs/jobs_to_be_done.md` | Jobs and reminder-oriented intent |
| `docs/product.md` | Empty placeholder |
| `docs/problems.md` | Empty placeholder |
| `docs/workflow.md` | Empty placeholder |
| `docs/ai_audit.md` | Empty placeholder |

No root `README.md`, `user_persona.md`, application source, package manifest, or existing Copilot instruction file was found. The repository therefore has no implementation to repair or extend.

### 2.2 Mandatory requirements

- **FR-001**: A user can add a task with a title, deadline, and priority.
- **FR-002**: The user can view tasks sorted from nearest deadline to farthest deadline.
- **FR-002**: Deadline urgency is color-coded: red for 1-6 days, yellow for approximately 1 week, and green for 2-3 weeks.
- **FR-003**: The user can filter tasks by entered deadline range and maintain a separate priority-task view.
- **FR-003**: A task can be added to or removed from the priority category.
- **NFR/Technical**: Use HTML5, CSS3, and Vanilla JavaScript only.
- **NFR/Technical**: Keep the application client-side with no backend, database, external API, or third-party library.
- **NFR/Technical**: Separate HTML, CSS, and JavaScript.
- **NFR/Technical**: Use semantic HTML and responsive design.
- **NFR/Technical**: Keep logic organized, readable, and duplicated only when it is truly avoided through shared functions.
- **Persistence**: LocalStorage is required because the product explicitly requires saved tasks and states to survive reload/reopening.
- **Privacy**: Task text must remain local and must not be sent to analytics, logs, or external services.

### 2.3 Acceptance criteria

The implementation will be considered complete when:

1. A valid task can be created and appears in the task list.
2. Added tasks retain title, deadline, and priority information.
3. Tasks are displayed in ascending deadline order.
4. Deadline urgency uses distinct, understandable visual colors and accompanying text or symbols so color is not the sole indicator.
5. A user can mark a task as priority and remove it from the priority category.
6. A deadline filter shows only tasks within the selected range.
7. A priority-task window/list shows the correct set of tasks.
8. Task text is rendered safely as text, not interpreted as HTML.
9. Tasks and statuses remain available after page reload.
10. The interface is usable at mobile and desktop viewport widths.
11. No framework, library, backend, external API, server database, or prohibited stack is introduced.

### 2.4 Technical constraints

- Static files: `index.html`, `css/style.css`, and `js/script.js`.
- Optional additional assets may contain no executable third-party code.
- Browser APIs are limited to DOM APIs and Web Storage unless browser notification support is explicitly confirmed.
- JavaScript should avoid inline code in HTML where practical.
- CSS should work without Tailwind, Bootstrap, or other frameworks.
- The app should fail safely for malformed or unavailable LocalStorage data.

## 3. Contradictions and Unresolved Decisions

These items must be resolved or explicitly deferred before or during implementation approval:

1. **Instant capture versus mandatory fields**: `docs/README.md` describes a one-field quick-capture flow, while FR-001 requires title, deadline, and priority. A new-task form can use progressive disclosure, but the exact behavior is undecided.
2. **Minimum title length**: FR-001 says the title "should not be short," but gives no character threshold or validation message.
3. **Priority meaning**: FR-001 and FR-003 refer to priority, but it is unclear whether this is a level (`low/normal/high`) or only a boolean priority/urgent state.
4. **Deadline date versus date/time**: The requirements do not distinguish due date from exact due time.
5. **Deadline color boundaries**: The stated red/yellow/green ranges overlap or omit overdue/today/future ranges. The exact threshold date calculation is missing.
6. **FR-003 filter behavior**: It is unclear whether the filter uses one deadline, a start/end range, or a preset range.
7. **Task categories**: The README describes Today, Later, Ideas, and Completed, while the formal requirements describe only sorting and priority. These product concepts are not reconciled.
8. **Push notifications**: Persona and JTBD text request notifications, but the technical constraints prohibit backend APIs and external notification services. Browser notifications may be supported locally only when permission is granted, and are not reliable offline reminders. Scope is unresolved.
9. **Editing/deletion scope**: The README identifies editing and deletion as core behavior, but the formal acceptance section does not define exact flows or confirmation behavior.
10. **Completion behavior**: The requirements do not say whether completed tasks are hidden, deleted, or moved to a separate view.

## 4. Proposed File Structure

```text
.
|-- index.html
|-- css/
|   `-- style.css
|-- js/
|   `-- script.js
|-- assets/
|   `-- (icons or static images, only if needed)
`-- docs/
    `-- implementation_plan.md
```

An initial implementation should keep the application in three primary files to match the documented structure. Additional JavaScript modules should not be introduced unless file complexity makes them necessary without dependencies or build tooling.

## 5. Proposed Data Model

Use a versioned LocalStorage value containing a task array. A task can contain:

- `id`: stable unique string
- `title`: trimmed task title
- `deadline`: ISO date string or ISO date-time string, subject to clarification
- `priority`: boolean or priority level, subject to clarification
- `status`: e.g. `inbox`, `today`, `later`, `ideas`, `completed`
- `createdAt`: ISO timestamp
- `updatedAt`: ISO timestamp

The model should validate stored fields before rendering. Invalid records should be skipped or normalized with a visible, non-destructive fallback. The storage implementation should not use external services.

## 6. Implementation Steps

### Phase 1: Application shell

1. Create semantic HTML for the main task form, deadline filter, priority view, all-task list, and status/empty-state regions.
2. Keep controls keyboard-accessible and use explicit labels.
3. Add a responsive, mobile-first CSS layout.
4. Define deadline urgency colors plus text labels or icons for accessibility.

**Requirement IDs:** FR-001, FR-002, FR-003, NFR/Technical, responsive design, privacy.

### Phase 2: Task state and persistence

1. Initialize task state from a versioned LocalStorage key.
2. Generate stable task IDs using browser-native APIs.
3. Add validation and normalized defaults for task title, deadline, priority, and status.
4. Save state after successful create, edit, status change, priority change, complete, or delete operations.
5. Recover safely from unavailable or malformed LocalStorage data.

**Requirement IDs:** FR-001, FR-003, README reload scenario, privacy and data reliability.

### Phase 3: Add and edit tasks

1. Add a validated task entry form.
2. Show the deadline and priority controls using progressive disclosure only if they do not conflict with the requirement that deadline and priority be captured.
3. Render the new task in the correct sorted view.
4. Implement text editing and task deletion.
5. Render user text with DOM text APIs, not HTML injection.

**Requirement IDs:** FR-001, FR-003, README core/editing behavior.

### Phase 4: Sorting and deadline urgency

1. Sort a copy of the task array by deadline ascending, preserving stable tie behavior.
2. Calculate deadline status relative to the user's local date.
3. Apply a provisional urgency scheme: overdue/today red, 1-6 days red, approximately 7-13 days yellow, 14-21 days green, and 22+ days neutral. This scheme must be approved because it resolves absent and overlapping rules.
4. Pair every urgency color with text or an icon.

**Requirement IDs:** FR-002.

### Phase 5: Filtering and priority view

1. Implement a priority toggle for each task.
2. Implement a priority-only view/window.
3. Implement the deadline filter once the range format is confirmed.
4. Ensure filtering does not mutate or lose the underlying task order.

**Requirement IDs:** FR-003.

### Phase 6: Optional product enhancements

Implement only after the formal requirements above are complete:

- Today/Later/Ideas/Completed category actions
- Sequential triage view
- Keyboard shortcuts
- Undo for move/delete actions
- Unread/remaining task counter
- Browser notification or reminder behavior, only if the notification approach is approved

**Requirement IDs:** README MVP stages 1-2; JTBD-001 through JTBD-005.

## 7. Verification Plan

### 7.1 Functional checks

- Add a task with title, deadline, and priority; verify it appears once.
- Submit blank and whitespace-only titles; verify validation.
- Test repeated long titles and titles containing `<`, `>`, quotes, and ampersands; verify safe text rendering.
- Create tasks with deadlines in each agreed urgency band and verify sorting and visual labels.
- Verify overdue tasks do not disappear or sort incorrectly.
- Mark and unmark priority; verify the priority view changes correctly.
- Apply several deadline ranges and verify only matching tasks appear.
- Edit title, deadline, priority, and status; verify saved values.
- Delete a task and reload; verify it remains deleted.
- Reload; verify all data and statuses persist.

### 7.2 Browser-state checks

- Use LocalStorage with no stored value.
- Use malformed JSON.
- Use JSON with missing or invalid fields.
- Simulate unavailable LocalStorage; verify the app reports a usable error rather than silently claiming persistence.
- Check that no network requests are made.

### 7.3 Responsive/accessibility checks

- Test at narrow mobile, tablet, and desktop widths.
- Test keyboard-only create, edit, priority, filter, and delete flows.
- Confirm form fields have labels and validation errors are announced in a usable way.
- Confirm no action is communicated only by color.
- Confirm visible focus styles and readable contrast.

### 7.4 Acceptance/build checks

- Open `index.html` directly and through a simple static-file server.
- Inspect network requests for only local HTML/CSS/JavaScript/resource loading.
- Search source text for frameworks, third-party imports, fetch/XHR calls, backend/database references, and external URLs.
- Confirm files contain no server code or build dependency requirement.

## 8. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Conflicting mandatory/quick-capture behavior creates wrong UX | High | Obtain clarification or use progressive disclosure with title minimum plus optional deadline/priority that is expanded when needed |
| Ambiguous deadline thresholds cause incorrect sorting/colors | High | Approve a date model and explicit boundaries before implementation |
| LocalStorage quota, corruption, or disabled storage | Medium | Validate reads/writes and show a clear persistence warning |
| Long or malicious task text breaks layout or executes markup | Medium | Trim/length-limit input and always use text nodes |
| Browser notification behavior differs across platforms | Medium | Defer notifications unless local, permission-based, and non-blocking behavior is explicitly approved |
| Product scope expands beyond a small static app | Medium | Keep the formal FR-001 to FR-003 requirements as MVP and phase README enhancements separately |
| Priority and task status concepts become inconsistent | Medium | Document one state model before data persistence is implemented |
| Offline or interrupted use loses unsaved form input | Low | Persist committed tasks immediately and add no operation that waits for network access |

## 9. Recommended Defaults Pending Approval

To keep implementation planning concrete without assuming unresolved behavior as final requirements:

- Deadline stores a local calendar date, not an exact time.
- Priority is a boolean urgent/priority flag, while README category status is separate.
- Title validation requires 2-120 characters; this is a proposed default, not a stated requirement.
- Urgency uses the explicit provisional bands in Phase 4.
- Completed tasks remain in the data set and are shown in a separate Completed view.
- Push/browser notifications are deferred.
- No backend or server is introduced.

## 10. Clarification Needed Before Implementation

Please confirm or provide defaults for:

1. Is a newly added task allowed with only a title, or must deadline and priority be entered immediately?
2. What minimum title length should be enforced, or is "not short" meant only to reject blank/whitespace titles?
3. Is priority one of several levels or a single priority flag?
4. Should deadlines include only dates or exact times?
5. What exact deadline bands should be used, including overdue, today, and 22+ day behavior?
6. What should FR-003's deadline filter look like: preset choices, start/end dates, or exact deadline matching?
7. Should Today/Later/Ideas/Completed be included in the approved MVP, or can they be deferred?
8. Should notification behavior be included? If yes, which browser notification UX is acceptable; the implementation may still require user permission and cannot guarantee delivery.
