const STORAGE_KEY = "taskflow-todos-v1";

const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");
const emptyState = document.querySelector("#empty-state");
const filterButtons = document.querySelectorAll("[data-filter]");
const clearCompletedButton = document.querySelector("#clear-completed");
const totalCount = document.querySelector("#total-count");
const completedCount = document.querySelector("#completed-count");
const remainingCount = document.querySelector("#remaining-count");
const taskCounter = document.querySelector("#task-counter");
const todayDate = document.querySelector("#today-date");

const starterTasks = [
  { id: 1, title: "Review today's lecture notes", completed: false, createdAt: "Today" },
  { id: 2, title: "Complete the web development exercise", completed: false, createdAt: "Today" },
  { id: 3, title: "Organize project files and folders", completed: true, createdAt: "Today" }
];

let tasks = loadTasks();
let currentFilter = "all";
let nextId = Math.max(0, ...tasks.map((task) => task.id)) + 1;

function loadTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    return savedTasks ? JSON.parse(savedTasks) : starterTasks;
  } catch (error) {
    console.warn("Saved tasks could not be loaded:", error);
    return starterTasks;
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function formatDate(date) {
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(date);
}

function updateDate() {
  todayDate.textContent = new Intl.DateTimeFormat("en", {
    weekday: "short", month: "short", day: "numeric"
  }).format(new Date());
}

function getVisibleTasks() {
  if (currentFilter === "active") return tasks.filter((task) => !task.completed);
  if (currentFilter === "completed") return tasks.filter((task) => task.completed);
  return tasks;
}

function updateSummary() {
  const completed = tasks.filter((task) => task.completed).length;
  const remaining = tasks.length - completed;
  totalCount.textContent = tasks.length;
  completedCount.textContent = completed;
  remainingCount.textContent = remaining;
  taskCounter.textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;
}

function createTaskElement(task) {
  const item = document.createElement("li");
  item.className = `todo-item${task.completed ? " is-complete" : ""}`;

  const toggleButton = document.createElement("button");
  toggleButton.className = "todo-check";
  toggleButton.type = "button";
  toggleButton.setAttribute("aria-label", task.completed ? `Mark ${task.title} as active` : `Complete ${task.title}`);
  toggleButton.setAttribute("aria-pressed", String(task.completed));
  toggleButton.textContent = task.completed ? "✓" : "";
  toggleButton.addEventListener("click", () => toggleTask(task.id));

  const title = document.createElement("span");
  title.className = "todo-text";
  title.textContent = task.title;

  const date = document.createElement("span");
  date.className = "todo-date";
  date.textContent = task.createdAt;

  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-button";
  deleteButton.type = "button";
  deleteButton.setAttribute("aria-label", `Delete ${task.title}`);
  deleteButton.textContent = "×";
  deleteButton.addEventListener("click", () => deleteTask(task.id));

  item.append(toggleButton, title, date, deleteButton);
  return item;
}

function renderTasks() {
  const visibleTasks = getVisibleTasks();
  todoList.replaceChildren(...visibleTasks.map(createTaskElement));
  emptyState.hidden = visibleTasks.length !== 0;
  updateSummary();
}

function addTask(title) {
  tasks.unshift({ id: nextId++, title, completed: false, createdAt: formatDate(new Date()) });
  saveTasks();
  currentFilter = "all";
  updateFilterButtons();
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task);
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

function updateFilterButtons() {
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === currentFilter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = todoInput.value.trim();
  if (!title) {
    todoInput.focus();
    return;
  }
  addTask(title);
  todoForm.reset();
  todoInput.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    updateFilterButtons();
    renderTasks();
  });
});

clearCompletedButton.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  renderTasks();
});

updateDate();
renderTasks();
