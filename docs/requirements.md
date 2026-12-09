## General Information

## Product Goal

## Sources of Requirements

## Functional Requirements

### FR-001

**Description:**
The system must allow the user to add tasks.

**Input:**
- Task title
- Deadline
- Priority

**Rules:**
- The title must not be too short.
- A deadline is required.

**Result:**
The new task appears in the list.

**Priority:** Must have

### FR-002

**Description:**
The system must allow the user to view tasks sorted in ascending order, from the nearest deadline to the furthest.

**Rules:**
- Deadlines use three colors: green for deadlines in 2–3 weeks, yellow for deadlines in about 1 week, and red for deadlines in 1–6 days.

**Result:**
A list of all tasks.

**Priority:** Must have

### FR-003

**Description:**
The system must allow the user to select relevant deadlines in the task list and mark any deadline as a priority (with a red light-bulb indicator).

**Input:**
- Task title
- Deadline

**Rules:**
- Show all tasks that fall within the entered deadline range.
- Add a view for priority tasks.
- Allow the user to change a task's priority status: add it to or remove it from the priority category.

**Result:**
The new task appears in the list.

**Priority:** Must have

## Technical Requirements

### Technology Stack
- HTML5
- CSS3
- Vanilla JavaScript

### Architecture
- Client-side web application.
- No backend.
- Separate structure, styling, and application logic.
- Use LocalStorage for data persistence when required by the application's functionality.

### Project Structure
- `index.html`
- `css/style.css`
- `js/script.js`
- `assets/`

### Technical Constraints
- Do not use React, Angular, or Vue.
- Do not use Bootstrap or Tailwind CSS.
- Do not use Node.js as a backend server.
- Do not use server-side databases.
- Do not use third-party libraries.
- Do not use external APIs.

### Code Quality
- Follow the KISS (Keep It Simple, Stupid) principle.
- Follow the DRY (Don't Repeat Yourself) principle.
- Use clear, descriptive variable names.
- Organize application logic into functions.
- Avoid code duplication.
- Use semantic HTML.
- Ensure responsive design across different screen sizes.
