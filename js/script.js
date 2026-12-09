"use strict";

const STORAGE_KEY = "quikorganaze.tasks.v1";
const MAX_TITLE_LENGTH = 120;
const MIN_TITLE_LENGTH = 2;

const elements = {
  taskForm: document.querySelector("#taskForm"),
  taskTitle: document.querySelector("#taskTitle"),
  taskDeadline: document.querySelector("#taskDeadline"),
  taskPriority: document.querySelector("#taskPriority"),
  titleError: document.querySelector("#titleError"),
  deadlineError: document.querySelector("#deadlineError"),
  filterForm: document.querySelector("#filterForm"),
  filterStart: document.querySelector("#filterStart"),
  filterEnd: document.querySelector("#filterEnd"),
  clearFilters: document.querySelector("#clearFilters"),
  filterError: document.querySelector("#filterError"),
  taskList: document.querySelector("#taskList"),
  priorityList: document.querySelector("#priorityList"),
  overdueList: document.querySelector("#overdueList"),
  taskTemplate: document.querySelector("#taskTemplate"),
  taskCount: document.querySelector("#taskCount"),
  allTaskCount: document.querySelector("#allTaskCount"),
  priorityCount: document.querySelector("#priorityCount"),
  overdueCount: document.querySelector("#overdueCount"),
  storageWarning: document.querySelector("#storageWarning")
};

let tasks = [];
let storageAvailable = true;

function parseLocalDate(dateString) {
  const parts = dateString.split("-").map(Number);
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function startOfToday() {
  const today = new Date();
  return new Date(today.getFullYear(), today.getMonth(), today.getDate());
}

function getDaysUntil(dateString) {
  const millisecondsPerDay = 24 * 60 * 60 * 1000;
  return Math.round((parseLocalDate(dateString) - startOfToday()) / millisecondsPerDay);
}

function createId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function validateStoredTask(task) {
  return Boolean(
    task &&
    typeof task.id === "string" &&
    typeof task.title === "string" &&
    task.title.trim().length >= MIN_TITLE_LENGTH &&
    /^\d{4}-\d{2}-\d{2}$/.test(task.deadline) &&
    typeof task.priority === "boolean"
  );
}

function showStorageWarning(message) {
  elements.storageWarning.textContent = message;
  elements.storageWarning.hidden = false;
}

function hideStorageWarning() {
  elements.storageWarning.hidden = true;
}

function loadTasks() {
  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY);
    if (!storedValue) {
      return [];
    }

    const parsedValue = JSON.parse(storedValue);
    if (!parsedValue || !Array.isArray(parsedValue.tasks)) {
      throw new Error("Неправильна структура даних");
    }

    const validTasks = parsedValue.tasks.filter(validateStoredTask);
    if (validTasks.length !== parsedValue.tasks.length) {
      showStorageWarning("Частину пошкоджених збережених задач пропущено.");
    }
    return validTasks;
  } catch (error) {
    if (error instanceof SyntaxError || error.message === "Неправильна структура даних") {
      showStorageWarning("Збережені дані пошкоджені. Порожній список безпечний.");
      return [];
    }
    storageAvailable = false;
    showStorageWarning("LocalStorage недоступний. Зміни збережуться лише до перезавантаження.");
    return [];
  }
}

function saveTasks() {
  if (!storageAvailable) {
    return false;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, tasks }));
    hideStorageWarning();
    return true;
  } catch (error) {
    storageAvailable = false;
    showStorageWarning("Не вдалося зберегти зміни в LocalStorage.");
    return false;
  }
}

function validateTaskForm() {
  const title = elements.taskTitle.value.trim();
  const deadline = elements.taskDeadline.value;
  let isValid = true;

  elements.titleError.textContent = "";
  elements.deadlineError.textContent = "";

  if (title.length < MIN_TITLE_LENGTH) {
    elements.titleError.textContent = "Введіть назву довжиною щонайменше 2 символи.";
    isValid = false;
  } else if (title.length > MAX_TITLE_LENGTH) {
    elements.titleError.textContent = "Назва не може перевищувати 120 символів.";
    isValid = false;
  }

  if (!deadline) {
    elements.deadlineError.textContent = "Оберіть дедлайн.";
    isValid = false;
  }

  return isValid;
}

function sortTasksByDeadline(taskArray) {
  return [...taskArray].sort((first, second) => {
    const deadlineComparison = first.deadline.localeCompare(second.deadline);
    if (deadlineComparison !== 0) {
      return deadlineComparison;
    }
    return first.title.localeCompare(second.title, "uk");
  });
}

function getFilteredTasks() {
  const start = elements.filterStart.value;
  const end = elements.filterEnd.value;

  elements.filterError.textContent = "";
  if (start && end && start > end) {
    elements.filterError.textContent = "Дата початку фільтра не може бути пізніше за дату завершення.";
    return null;
  }

  return tasks.filter((task) => {
    if (start && task.deadline < start) {
      return false;
    }
    if (end && task.deadline > end) {
      return false;
    }
    return true;
  });
}

function formatDeadline(deadline) {
  return new Intl.DateTimeFormat("uk-UA", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(parseLocalDate(deadline));
}

function getUrgency(deadline) {
  const daysUntil = getDaysUntil(deadline);
  if (daysUntil < 0) {
    return { key: "overdue", label: "Прострочено" };
  }
  if (daysUntil <= 6) {
    return { key: "urgent", label: "Терміново" };
  }
  if (daysUntil <= 13) {
    return { key: "soon", label: "Через близько одного тижня" };
  }
  if (daysUntil <= 21) {
    return { key: "green", label: "Через 2-3 тижні" };
  }
  return { key: "later", label: "Без термінового терміну" };
}

function isOverdue(task) {
  return getDaysUntil(task.deadline) < 0;
}

function createTaskCard(task) {
  const fragment = elements.taskTemplate.content.cloneNode(true);
  const card = fragment.querySelector(".task-card");
  const title = fragment.querySelector(".task-title");
  const deadlineLabel = fragment.querySelector(".deadline-label");
  const urgencyLabel = fragment.querySelector(".urgency-label");
  const priorityButton = fragment.querySelector(".priority-button");
  const priorityLabel = fragment.querySelector(".priority-label");
  const editButton = fragment.querySelector(".edit-button");
  const editTitle = fragment.querySelector(".edit-title");
  const editDeadline = fragment.querySelector(".edit-deadline");
  const deleteButton = fragment.querySelector(".delete-button");
  const urgency = getUrgency(task.deadline);

  card.dataset.taskId = task.id;
  card.dataset.urgency = urgency.key;
  title.textContent = task.title;
  deadlineLabel.textContent = `Дедлайн: ${formatDeadline(task.deadline)}`;
  urgencyLabel.textContent = urgency.label;
  urgencyLabel.dataset.urgency = urgency.key;

  priorityButton.dataset.action = "toggle-priority";
  priorityButton.setAttribute("aria-pressed", String(task.priority));
  priorityLabel.textContent = task.priority
    ? "Прибрати з пріоритетних"
    : "Додати у пріоритетні";
  priorityButton.setAttribute(
    "aria-label",
    task.priority
      ? `Прибрати «${task.title}» із пріоритетних`
      : `Додати «${task.title}» у пріоритетні`
  );

  editButton.dataset.action = "edit";
  editButton.setAttribute("aria-label", `Редагувати задачу «${task.title}»`);
  editTitle.value = task.title;
  editDeadline.value = task.deadline;

  deleteButton.dataset.action = "delete";
  deleteButton.setAttribute("aria-label", `Видалити задачу «${task.title}»`);

  return fragment;
}

function renderEmptyState(list, message) {
  const item = document.createElement("li");
  item.className = "empty-state";
  item.textContent = message;
  list.replaceChildren(item);
}

function renderTasks() {
  const filteredTasks = getFilteredTasks();
  if (!filteredTasks) {
    return;
  }

  const sortedTasks = sortTasksByDeadline(filteredTasks);
  const priorityTasks = sortedTasks.filter((task) => task.priority);
  const overdueTasks = sortTasksByDeadline(tasks.filter(isOverdue));

  elements.taskList.replaceChildren();
  elements.priorityList.replaceChildren();
  elements.overdueList.replaceChildren();

  if (sortedTasks.length === 0) {
    renderEmptyState(elements.taskList, "Задач за обраним фільтром немає.");
  } else {
    sortedTasks.forEach((task) => {
      elements.taskList.append(createTaskCard(task));
    });
  }

  if (priorityTasks.length === 0) {
    renderEmptyState(elements.priorityList, "Пріоритетних задач немає.");
  } else {
    priorityTasks.forEach((task) => {
      elements.priorityList.append(createTaskCard(task));
    });
  }

  if (overdueTasks.length === 0) {
    renderEmptyState(elements.overdueList, "Прострочених задач немає.");
  } else {
    overdueTasks.forEach((task) => {
      elements.overdueList.append(createTaskCard(task));
    });
  }

  const taskWord = tasks.length === 1 ? "задача" : "задач";
  elements.taskCount.textContent = `${tasks.length} ${taskWord}`;
  elements.allTaskCount.textContent = String(sortedTasks.length);
  elements.priorityCount.textContent = String(priorityTasks.length);
  elements.overdueCount.textContent = String(overdueTasks.length);
}

elements.taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validateTaskForm()) {
    return;
  }

  const newTask = {
    id: createId(),
    title: elements.taskTitle.value.trim(),
    deadline: elements.taskDeadline.value,
    priority: elements.taskPriority.checked
  };

  tasks.push(newTask);
  saveTasks();
  elements.taskForm.reset();
  elements.titleError.textContent = "";
  elements.deadlineError.textContent = "";
  renderTasks();
  elements.taskTitle.focus();
});

elements.filterStart.addEventListener("change", renderTasks);
elements.filterEnd.addEventListener("change", renderTasks);

elements.clearFilters.addEventListener("click", () => {
  elements.filterStart.value = "";
  elements.filterEnd.value = "";
  elements.filterError.textContent = "";
  renderTasks();
});

function handleTaskAction(event) {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) {
    return;
  }

  const card = actionButton.closest("[data-task-id]");
  if (!card) {
    return;
  }

  const taskId = card.dataset.taskId;
  const task = tasks.find((item) => item.id === taskId);
  if (!task) {
    return;
  }

  if (actionButton.dataset.action === "edit") {
    const view = card.querySelector(".task-card-view");
    const editForm = card.querySelector(".task-edit-form");
    view.hidden = true;
    editForm.hidden = false;
    editForm.querySelector(".edit-title").focus();
    return;
  }

  if (actionButton.dataset.action === "cancel-edit") {
    const view = card.querySelector(".task-card-view");
    const editForm = card.querySelector(".task-edit-form");
    editForm.querySelector(".edit-error").textContent = "";
    editForm.hidden = true;
    view.hidden = false;
    return;
  }

  if (actionButton.dataset.action === "toggle-priority") {
    task.priority = !task.priority;
  } else if (actionButton.dataset.action === "delete") {
    tasks = tasks.filter((item) => item.id !== taskId);
  }

  saveTasks();
  renderTasks();
}

function handleTaskEdit(event) {
  const editForm = event.target.closest(".task-edit-form");
  if (!editForm) {
    return;
  }

  event.preventDefault();
  const card = editForm.closest("[data-task-id]");
  const task = tasks.find((item) => item.id === card.dataset.taskId);
  if (!task) {
    return;
  }

  const title = editForm.querySelector(".edit-title").value.trim();
  const deadline = editForm.querySelector(".edit-deadline").value;
  const error = editForm.querySelector(".edit-error");
  error.textContent = "";

  if (title.length < MIN_TITLE_LENGTH || title.length > MAX_TITLE_LENGTH) {
    error.textContent = `Назва має містити від ${MIN_TITLE_LENGTH} до ${MAX_TITLE_LENGTH} символів.`;
    editForm.querySelector(".edit-title").focus();
    return;
  }

  if (!deadline) {
    error.textContent = "Оберіть дедлайн.";
    editForm.querySelector(".edit-deadline").focus();
    return;
  }

  task.title = title;
  task.deadline = deadline;
  saveTasks();
  renderTasks();
}

elements.taskList.addEventListener("click", handleTaskAction);
elements.priorityList.addEventListener("click", handleTaskAction);
elements.overdueList.addEventListener("click", handleTaskAction);
elements.taskList.addEventListener("submit", handleTaskEdit);
elements.priorityList.addEventListener("submit", handleTaskEdit);
elements.overdueList.addEventListener("submit", handleTaskEdit);

tasks = loadTasks();
renderTasks();
