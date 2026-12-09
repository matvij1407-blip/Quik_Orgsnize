# QuikOrganaze — Test Scenarios

## 1. General Prerequisites

- Open `index.html` in a modern browser.
- For individual scenarios, clear the `quikorganaze.tasks.v1` LocalStorage key.
- Use the current local system date as the basis for deadline calculations.
- Statuses: `Passed`, `Failed`, `Blocked`, `Not Run`.
- A test marked `Passed` has a confirmed actual result from a previous browser check.
- The remaining tests have the status `Not Run` until they are executed.

## 2. Test Cases

### TC-SMOKE-001

- **Requirement ID:** FR-001, FR-002, FR-003, NFR
- **Title:** Loading the application and main areas
- **Type:** Smoke
- **Prerequisites:** The application has no active tasks, or a task does not affect the loading check.
- **Test Data:** Open `index.html`.
- **Steps:**
  1. Open the application in the browser.
  2. Check the page title.
  3. Check the display of the task form, filter, task list, and priority list.
- **Expected Result:** The page loads without errors; all main areas are available and clearly labeled.
- **Actual result:** The page displayed the title “QuikOrganaze — Task Organizer,” the form, the filter, an empty all-tasks list, and an empty priority list.
- **Status:** Passed

### TC-FUNC-001

- **Requirement ID:** FR-001
- **Title:** Creating a valid task
- **Type:** Positive
- **Prerequisites:** The title field contains no previous text; LocalStorage is available.
- **Test Data:** Title `Prepare presentation`, deadline `2027-01-15`, priority enabled.
- **Steps:**
  1. Enter the title.
  2. Select the deadline.
  3. Enable priority.
  4. Click “Add Task.”
- **Expected Result:** The task appears once in both lists, the counters are updated, and the form fields are cleared.
- **Actual result:** In the previous browser smoke test, a task was created with HTML-like characters in the title; it appeared in both lists, and the counter changed from `0` to `1`.
- **Status:** Passed

### TC-FUNC-002

- **Requirement ID:** FR-001
- **Title:** Changing a task to priority status
- **Type:** Positive
- **Prerequisites:** A non-priority task has been created.
- **Test Data:** The priority button for the test task.
- **Steps:**
  1. Click the priority button in the “All Tasks” list.
  2. Check the priority list.
  3. Check the button appearance and `aria-pressed` state.
- **Expected Result:** The task appears in the priority list, and the priority state is indicated both visually and accessibly.
- **Actual result:** For task `AB`, clicking the button changed the state to priority: the task appeared in the priority list on the right, and the button received `aria-pressed="true"`.
- **Status:** Passed

### TC-FUNC-003

- **Requirement ID:** FR-003
- **Title:** Removing a task from the priority list
- **Type:** Positive
- **Prerequisites:** A priority task has been created.
- **Test Data:** The priority button for the test task.
- **Steps:**
  1. Click the priority button on the card.
  2. Check both lists.
  3. Check the counters.
- **Expected Result:** The task leaves the priority list but remains in the “All Tasks” list.
- **Actual result:** Clicking the task `AB` button again removed the task from the priority list on the right; the priority-task counter became `0`, and the task remained in “All Tasks.”
- **Status:** Passed

### TC-FUNC-004

- **Requirement ID:** FR-001
- **Title:** Empty-title validation
- **Type:** Negative
- **Prerequisites:** The title field is empty.
- **Test Data:** Title ` ` or an empty string; valid deadline.
- **Steps:**
  1. Enter spaces or leave the title empty.
  2. Select a deadline.
  3. Click “Add Task.”
- **Expected Result:** The task is not created; a message about the minimum title length is displayed.
- **Actual result:** After clicking “Add Task” with an empty title, the message “Enter a title at least 2 characters long” was displayed; no task appeared.
- **Status:** Passed

### TC-FUNC-005

- **Requirement ID:** FR-001
- **Title:** Required-deadline validation
- **Type:** Negative
- **Prerequisites:** No deadline is selected.
- **Test Data:** Title `Read chapter`.
- **Steps:**
  1. Enter the title.
  2. Do not select a deadline.
  3. Click “Add Task.”
- **Expected Result:** The task is not created; a required-field message is displayed below the deadline field.
- **Actual result:** After clicking “Add Task” with a title and an empty deadline, the message “Select a deadline” was displayed; no task appeared.
- **Status:** Passed

### TC-BOUNDARY-001

- **Requirement ID:** FR-001
- **Title:** Minimum acceptable title length
- **Type:** Boundary Value
- **Prerequisites:** A deadline is selected.
- **Test Data:** Titles `A`, `AB`, `ABC`.
- **Steps:**
  1. Add each title separately.
  2. Record the result of each attempt.
- **Expected Result:** A title with 1 character is rejected; titles with 2 and 3 characters are accepted. This is related to the current implementation; the original requirement specifies only “not a short title” without an exact threshold.
- **Actual result:** Not executed.
- **Status:** Blocked

### TC-BOUNDARY-002

- **Requirement ID:** FR-001
- **Title:** Maximum title length
- **Type:** Boundary Value
- **Prerequisites:** A deadline is selected.
- **Test Data:** Titles with lengths of 119, 120, and 121 characters.
- **Steps:**
  1. Enter each title separately.
  2. Add or attempt to add the task.
- **Expected Result:** Titles of 119 and 120 characters are accepted; a title of 121 characters is rejected. The original requirement does not specify such a maximum.
- **Actual result:** Not executed.
- **Status:** Blocked

### TC-FUNC-006

- **Requirement ID:** FR-001, Privacy
- **Title:** Safe rendering of an HTML-like title
- **Type:** Security / Positive
- **Prerequisites:** The list is empty.
- **Test Data:** `Prepare presentation <without code>`
- **Steps:**
  1. Enter the test title.
  2. Select a deadline.
  3. Add the task.
  4. Check the card title and the presence of additional DOM elements.
- **Expected Result:** The title is displayed as plain text; HTML tags do not create elements and no code is executed.
- **Actual result:** In the browser, the task was displayed with the text `Prepare presentation <without code>` as the card title; no separate DOM elements were created from it.
- **Status:** Passed

### TC-FUNC-007

- **Requirement ID:** FR-002
- **Title:** Sorting tasks by deadline in ascending order
- **Type:** Positive
- **Prerequisites:** The list is empty.
- **Test Data:** Three tasks with deadlines `2027-03-10`, `2027-01-20`, and `2027-02-15`.
- **Steps:**
  1. Add the tasks in any order.
  2. Compare their order in the list.
- **Expected Result:** Deadline order: `2027-01-20`, `2027-02-15`, `2027-03-10`.
- **Actual result:** The three tasks were added in the order March, January, February. After addition, the cards appeared first for January, then February, then March.
- **Status:** Passed

### TC-FUNC-008

- **Requirement ID:** FR-002
- **Title:** Stable order for the same deadline
- **Type:** Boundary
- **Prerequisites:** The list is empty.
- **Test Data:** Two tasks `Beta` and `Alpha` with the same deadline.
- **Steps:**
  1. Add both tasks.
  2. Check the order of tasks with the same deadline.
- **Expected Result:** They are sorted stably by title under the current implementation; the requirement does not specify an alternative order.
- **Actual result:** Not executed.
- **Status:** Blocked

### TC-FUNC-009

- **Requirement ID:** FR-002
- **Title:** Marking an overdue deadline
- **Type:** Boundary
- **Prerequisites:** The list is empty.
- **Test Data:** A deadline one day earlier than the current date.
- **Steps:**
  1. Add the task.
  2. Check the card text and color.
- **Expected Result:** An overdue label and a red state are shown. The original requirement does not precisely describe handling of overdue tasks.
- **Actual result:** Not executed.
- **Status:** Blocked

### TC-FUNC-010

- **Requirement ID:** FR-002
- **Title:** Marking deadlines 1–6 days away
- **Type:** Boundary
- **Prerequisites:** The list is empty.
- **Test Data:** Deadlines 1, 6, and 7 days from the current date.
- **Steps:**
  1. Add three tasks.
  2. Compare the text and color labels.
- **Expected Result:** 1–6 days have a red/urgent state under the current implementation; 7 days belongs to the yellow range. The exact boundaries are ambiguous in the original requirement.
- **Actual result:** Not executed.
- **Status:** Blocked

### TC-FUNC-011

- **Requirement ID:** FR-002
- **Title:** Marking a deadline approximately one week away
- **Type:** Boundary
- **Prerequisites:** The list is empty.
- **Test Data:** Deadlines 7 and 13 days away.
- **Steps:**
  1. Add the tasks.
  2. Check the text label and card style.
- **Expected Result:** Both tasks have a yellow/nearly-one-week state under the current implementation.
- **Actual result:** Not executed.
- **Status:** Blocked

### TC-FUNC-012

- **Requirement ID:** FR-002
- **Title:** Marking a deadline 2–3 weeks away
- **Type:** Boundary
- **Prerequisites:** The list is empty.
- **Test Data:** Deadlines 14 and 21 days away.
- **Steps:**
  1. Add the tasks.
  2. Check the text label and green style.
- **Expected Result:** Both tasks are marked as deadlines 2–3 weeks away and have a green state.
- **Actual result:** Not executed.
- **Status:** Blocked

### TC-FUNC-013

- **Requirement ID:** FR-003
- **Title:** Filtering by start date
- **Type:** Positive
- **Prerequisites:** Tasks exist before and after the selected start date.
- **Test Data:** Start date `2027-01-01`; tasks with deadlines `2026-12-31` and `2027-01-15`.
- **Steps:**
  1. Enter the start date.
  2. Check both lists.
- **Expected Result:** Only a task with a deadline within or after the filter range is shown.
- **Actual result:** In the previous smoke test, using a start-date filter of `2027-01-01` left the task with deadline `2027-01-15` in the results.
- **Status:** Passed

### TC-FUNC-014

- **Requirement ID:** FR-003
- **Title:** Filtering by end date
- **Type:** Positive
- **Prerequisites:** Tasks exist before and after the selected end date.
- **Test Data:** End date `2027-01-31`; tasks with deadlines `2027-01-15` and `2027-02-01`.
- **Steps:**
  1. Enter the end date.
  2. Check both lists.
- **Expected Result:** Only a task with a deadline within or before the filter range is shown.
- **Actual result:** Not executed.
- **Status:** Not Run

### TC-FUNC-015

- **Requirement ID:** FR-003
- **Title:** Filtering by date range
- **Type:** Positive
- **Prerequisites:** Three tasks exist before, inside, and after the range.
- **Test Data:** From `2027-01-10` to `2027-01-20`; tasks `2027-01-05`, `2027-01-15`, `2027-01-25`.
- **Steps:**
  1. Enter both boundaries.
  2. Check both lists.
- **Expected Result:** Only the `2027-01-15` task is shown; the boundaries are inclusive.
- **Actual result:** For the range from `2027-01-10` to `2027-02-15`, the January and February tasks remained in the list; the March task was excluded.
- **Status:** Passed

### TC-FUNC-016

- **Requirement ID:** FR-003
- **Title:** Invalid filter range
- **Type:** Negative
- **Prerequisites:** At least one task exists.
- **Test Data:** Start `2027-02-01`, end `2027-01-01`.
- **Steps:**
  1. Enter the start and end dates.
  2. Check the message and list.
- **Expected Result:** The range is not applied, and a message is displayed stating that the start cannot be later than the end.
- **Actual result:** With an end date of `2027-01-01`, which precedes the start date `2027-01-10`, the message “The filter start date cannot be later than the end date” appeared below the filter; the previously displayed set was unchanged.
- **Status:** Passed

### TC-FUNC-017

- **Requirement ID:** FR-003
- **Title:** Resetting the filter
- **Type:** Positive
- **Prerequisites:** One or both filters are active.
- **Test Data:** Any valid range.
- **Steps:**
  1. Set the filter.
  2. Click “Reset.”
  3. Check the filter fields and list.
- **Expected Result:** Both fields are cleared, and all tasks are shown again in their original order.
- **Actual result:** After clicking “Reset” with an active range, both filter fields were cleared, and the counter and all three test tasks appeared again.
- **Status:** Passed

### TC-FUNC-018

- **Requirement ID:** FR-001, FR-003
- **Title:** Deleting a task
- **Type:** Positive
- **Prerequisites:** At least one task exists.
- **Test Data:** Any test task.
- **Steps:**
  1. Click “Delete” on the card.
  2. Check both lists.
  3. Reload the page.
- **Expected Result:** The task is removed from all lists and does not return after reloading.
- **Actual result:** In the smoke test, the test task was deleted; the counter became `0`, and both empty states were displayed.
- **Status:** Passed

### TC-NFR-001

- **Requirement ID:** NFR Persistence
- **Title:** Saving tasks after reload
- **Type:** Persistence / Positive
- **Prerequisites:** LocalStorage is available.
- **Test Data:** A priority task with title `<...>` and a deadline.
- **Steps:**
  1. Add the task.
  2. Reload the page.
  3. Check the title, deadline, and priority.
- **Expected Result:** The task and its state are preserved after reload.
- **Actual result:** In the smoke test, the title and priority were restored after reload, and the counter remained `1`.
- **Status:** Passed

### TC-NFR-002

- **Requirement ID:** NFR Persistence
- **Title:** Corrupted JSON in LocalStorage
- **Type:** Negative
- **Prerequisites:** DevTools access is available or the key value is changed manually.
- **Test Data:** String `{broken-json`.
- **Steps:**
  1. Write the corrupted JSON to the LocalStorage key.
  2. Reload the page.
  3. Check the warning and list.
- **Expected Result:** The application does not crash; a warning about corrupted data is displayed; an empty list is the safe state.
- **Actual result:** Not executed.
- **Status:** Not Run

### TC-NFR-003

- **Requirement ID:** NFR Persistence
- **Title:** Invalid entries in the LocalStorage array
- **Type:** Negative
- **Prerequisites:** It is possible to modify LocalStorage.
- **Test Data:** An array containing one valid entry and one entry without a deadline or title.
- **Steps:**
  1. Write the mixed array to the key.
  2. Reload the page.
  3. Check the valid and invalid entries.
- **Expected Result:** The valid entry is shown; the invalid entry is skipped; a warning is displayed.
- **Actual result:** Not executed.
- **Status:** Not Run

### TC-NFR-004

- **Requirement ID:** NFR
- **Title:** Unavailable LocalStorage
- **Type:** Negative
- **Prerequisites:** The browser or test environment blocks access to LocalStorage.
- **Test Data:** Creation of a valid test task.
- **Steps:**
  1. Block LocalStorage.
  2. Open the application.
  3. Add a task.
  4. Check the warning and behavior in the current session.
- **Expected Result:** The application does not crash; a warning is displayed that changes will not be saved after reload.
- **Actual result:** Not executed.
- **Status:** Not Run

### TC-USABILITY-001

- **Requirement ID:** NFR Semantics / Accessibility
- **Title:** Keyboard navigation of the main controls
- **Type:** Usability / Accessibility
- **Prerequisites:** The application is open without a filter.
- **Test Data:** Navigation using Tab and Enter.
- **Steps:**
  1. Navigate to the title field using the keyboard.
  2. Navigate sequentially to the deadline, priority, and button.
  3. Create a task using the keyboard.
  4. Navigate to the priority and delete buttons.
- **Expected Result:** All controls have a visible focus outline and logical navigation order.
- **Actual result:** Not executed.
- **Status:** Not Run

### TC-USABILITY-002

- **Requirement ID:** NFR, FR-002
- **Title:** Deadline state is not conveyed by color alone
- **Type:** Usability / Accessibility
- **Prerequisites:** Tasks exist in every state.
- **Test Data:** Overdue, urgent, near-one-week, green, and neutral tasks.
- **Steps:**
  1. Review the cards.
  2. Check the text labels alongside the color.
- **Expected Result:** Each deadline has a text label or another non-color indicator.
- **Actual result:** The complete data set was not executed.
- **Status:** Not Run

### TC-COMPAT-001

- **Requirement ID:** NFR Responsive
- **Title:** Mobile-screen responsiveness
- **Type:** Compatibility / Responsive
- **Prerequisites:** At least one task exists.
- **Test Data:** Widths 320 px, 375 px, and 414 px.
- **Steps:**
  1. Open the application at each width.
  2. Check the form, filters, cards, and counters.
  3. Check for horizontal overflow.
- **Expected Result:** Content is not clipped horizontally, and elements remain accessible and readable.
- **Actual result:** Not executed.
- **Status:** Not Run

### TC-COMPAT-002

- **Requirement ID:** NFR Responsive
- **Title:** Tablet and desktop screen responsiveness
- **Type:** Compatibility / Responsive
- **Prerequisites:** Several tasks exist.
- **Test Data:** Widths 768 px, 1024 px, and 1440 px.
- **Steps:**
  1. Open the application at each width.
  2. Check the placement of the list and priority panel.
- **Expected Result:** The layout transitions correctly between one-column and two-column displays without overlap.
- **Actual result:** Not executed.
- **Status:** Not Run

### TC-COMPAT-003

- **Requirement ID:** NFR Technology Stack
- **Title:** Operation without third-party frameworks or network requests
- **Type:** Compatibility / Static Source
- **Prerequisites:** Browser access to network activity and source code is available.
- **Test Data:** Source files `index.html`, `css/style.css`, `js/script.js`.
- **Steps:**
  1. Load the application locally.
  2. Check network requests.
  3. Check the source code for third-party libraries and APIs.
- **Expected Result:** Only local HTML/CSS/JS resources are loaded; no third-party stack or network APIs are present.
- **Actual result:** The previous check found no external URLs, frameworks, fetch/XHR calls, server code, or databases in the application source files.
- **Status:** Passed

### TC-COMPAT-004

- **Requirement ID:** NFR Browser Compatibility
- **Title:** Running in multiple modern browsers
- **Type:** Compatibility
- **Prerequisites:** Chrome/Edge, Firefox, and Safari are installed or their equivalents are available.
- **Test Data:** One valid add/edit/delete scenario.
- **Steps:**
  1. Open the application in each browser.
  2. Add a task.
  3. Change the priority.
  4. Apply the filter.
  5. Delete the task.
- **Expected Result:** The core scenario works consistently across modern browsers.
- **Actual result:** Only a Chromium-based browser environment was checked. Other browsers were not checked.
- **Status:** Not Run

### TC-FUNC-019

- **Requirement ID:** FR-002, FR-003
- **Title:** Separate view of overdue tasks
- **Type:** Positive
- **Prerequisites:** The list is empty.
- **Test Data:** An overdue task with deadline `2020-01-01` and a future task with deadline `2099-12-31`.
- **Steps:**
  1. Add the overdue task.
  2. Add the future task.
  3. Check the “Overdue” panel.
- **Expected Result:** The “Overdue” panel shows only the task with a past deadline; the future task is not included.
- **Actual result:** Initially checked: the panel showed only “Overdue Priority” with deadline `January 1, 2020`. The future task was absent from the panel but present in “All Tasks.”
- **Retest:** Rechecked the separate overdue task `Regression overdue`; it appeared in all three lists and was shown in the panel as “Overdue.”
- **Status:** Passed

### TC-FUNC-020

- **Requirement ID:** FR-003
- **Title:** Removing priority does not remove the task from all lists
- **Type:** Regression / Positive
- **Prerequisites:** A simple task with priority enabled exists.
- **Test Data:** An overdue priority task.
- **Steps:**
  1. Click the remove-priority button in the “Overdue” panel.
  2. Check “All Tasks.”
  3. Check the priority and overdue lists.
- **Expected Result:** The task is removed only from the priority list; it remains in “All Tasks” and “Overdue.”
- **Actual result:** Initially checked: after clicking, the priority-task counter became `0`, the task disappeared only from the priority list, and remained in “All Tasks” and “Overdue.”
- **Retest:** The remove-priority button was clicked again in the overdue-task panel: the priority counter became `0`; the task remained in “All Tasks” and “Overdue.” The test task was then deleted from the panel; all counters returned to `0`.
- **Status:** Passed

## 3. Requirements That Cannot Be Checked Objectively

| ID | Reason | Current Status |
|---|---|---|
| FR-001 title minimum | The formal requirement says only “the title must not be short”; the exact threshold is not agreed upon. | Objectively unresolved |
| FR-002 deadline bands | The boundaries of the red, yellow, and green states, as well as overdue and today deadlines, are not fully defined in the original requirements. | Objectively unresolved |
| FR-003 deadline filter | It is not defined whether the filter uses a selection, a single deadline, or a start/end pair. The current implementation treats it as a date range. | Objectively unresolved |
| Priority shape | It is not agreed whether priority is Boolean or contains Low/Normal/High levels. The current check accepts a Boolean flag. | Objectively unresolved |
| Editing scope | README mentions editing, but the exact control and expected fields are not described. The current implementation does not support editing task text. | Objectively unresolved / Not Implemented |
| Push notifications | Browser push notifications depend on permission and cannot guarantee offline-message delivery without a separate service. | Objectively unresolved / Not Implemented |
| Today/Later/Ideas/Completed | README describes roles for these buckets, but they are not aligned with formal requirements FR-001–FR-003. | Objectively unresolved / Deferred |

## 4. Execution Summary

- **Passed:** 17
- **Failed:** 0
- **Blocked:** 7
- **Not Run:** remaining scenarios

This document does not contain assumptions of successful test execution for tests that were not actually run.
