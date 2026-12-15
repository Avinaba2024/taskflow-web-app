/**
 * TaskFlow - Interactive Task Management Logic
 * Demonstrates: Functions, Arrays, Objects, DOM Manipulation, Events,
 * Form Validation, Search/Filter/Sort, CRUD, and localStorage Persistence.
 * Author: Avinaba Banerjee
 */

const STORAGE_KEY = "taskflow_tasks_v1";
const THEME_KEY = "taskflow_theme_v1";

const DEFAULT_TASKS = [
  {
    id: 1701,
    title: "Design Responsive Landing Layout",
    category: "Design",
    priority: "High",
    dueDate: "2026-12-16",
    notes: "Build semantic HTML5 header, hero grid, KPI cards, and mobile navigation menu.",
    completed: true
  },
  {
    id: 1702,
    title: "Implement CRUD & Form Validation",
    category: "Development",
    priority: "High",
    dueDate: "2026-12-17",
    notes: "Support adding, editing, deleting, and completing tasks with inline validation.",
    completed: true
  },
  {
    id: 1703,
    title: "Add Search, Category Filter & Sorting",
    category: "Development",
    priority: "Medium",
    dueDate: "2026-12-18",
    notes: "Filter dynamically by search term, category, status, and sort by due date or priority.",
    completed: false
  },
  {
    id: 1704,
    title: "Cross-Device Responsive Testing",
    category: "Testing",
    priority: "Medium",
    dueDate: "2026-12-19",
    notes: "Verify layout breakpoints across desktop (1440px), tablet (768px), and mobile (375px).",
    completed: false
  },
  {
    id: 1705,
    title: "Deploy Live Site via GitHub Pages",
    category: "Deployment",
    priority: "High",
    dueDate: "2026-12-20",
    notes: "Push final commits to main branch, enable GitHub Pages, and test all live assets.",
    completed: false
  }
];

let tasks = loadTasks();

// DOM References
const taskGrid = document.getElementById("taskGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const statusFilter = document.getElementById("statusFilter");
const sortSelect = document.getElementById("sortSelect");

const totalCountEl = document.getElementById("totalCount");
const completedCountEl = document.getElementById("completedCount");
const pendingCountEl = document.getElementById("pendingCount");
const highPriorityCountEl = document.getElementById("highPriorityCount");
const completionPercentEl = document.getElementById("completionPercent");
const progressFillEl = document.getElementById("progressFill");

const taskModal = document.getElementById("taskModal");
const modalTitle = document.getElementById("modalTitle");
const taskForm = document.getElementById("taskForm");
const taskIdInput = document.getElementById("taskId");
const taskTitleInput = document.getElementById("taskTitle");
const taskCategoryInput = document.getElementById("taskCategory");
const taskPriorityInput = document.getElementById("taskPriority");
const taskDueInput = document.getElementById("taskDue");
const taskNotesInput = document.getElementById("taskNotes");
const titleError = document.getElementById("titleError");
const dueError = document.getElementById("dueError");

const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const toastEl = document.getElementById("toast");

// Storage Helpers
function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [...DEFAULT_TASKS];
  } catch (err) {
    return [...DEFAULT_TASKS];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Toast Notification
let toastTimer;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2600);
}

// Filtering & Sorting
function getFilteredTasks() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const status = statusFilter.value;
  const sortBy = sortSelect.value;

  const filtered = tasks.filter((task) => {
    const matchesQuery =
      task.title.toLowerCase().includes(query) ||
      task.notes.toLowerCase().includes(query);
    const matchesCategory = category === "All" || task.category === category;
    const matchesStatus =
      status === "All" ||
      (status === "Completed" && task.completed) ||
      (status === "Pending" && !task.completed);
    return matchesQuery && matchesCategory && matchesStatus;
  });

  const priorityRank = { High: 3, Medium: 2, Low: 1 };
  filtered.sort((a, b) => {
    if (sortBy === "dueAsc") return a.dueDate.localeCompare(b.dueDate);
    if (sortBy === "priorityDesc") return priorityRank[b.priority] - priorityRank[a.priority];
    return a.title.localeCompare(b.title);
  });

  return filtered;
}

// Render KPI Dashboard
function updateKPIs() {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const highPriority = tasks.filter((t) => t.priority === "High" && !t.completed).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  totalCountEl.textContent = total;
  completedCountEl.textContent = completed;
  pendingCountEl.textContent = pending;
  highPriorityCountEl.textContent = highPriority;
  completionPercentEl.textContent = `${percent}%`;
  progressFillEl.style.width = `${percent}%`;
}

// Render Task Cards
function renderTasks() {
  updateKPIs();
  const visibleTasks = getFilteredTasks();
  taskGrid.innerHTML = "";

  if (visibleTasks.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");

  visibleTasks.forEach((task) => {
    const card = document.createElement("article");
    card.className = `task-card${task.completed ? " completed" : ""}`;
    const priorityClass = `pill-${task.priority.toLowerCase()}`;

    card.innerHTML = `
      <div>
        <div class="task-top">
          <span class="pill pill-category">${escapeHtml(task.category)}</span>
          <span class="pill ${priorityClass}">${escapeHtml(task.priority)}</span>
        </div>
        <h3 class="task-title" style="margin-top:0.6rem;">${escapeHtml(task.title)}</h3>
        <p class="task-notes" style="margin-top:0.35rem;">${escapeHtml(task.notes || "No additional notes.")}</p>
      </div>
      <div>
        <div class="task-meta" style="margin-bottom:0.65rem;">
          <span>Due: <strong>${escapeHtml(task.dueDate)}</strong></span>
          <span>${task.completed ? "Completed" : "In Progress"}</span>
        </div>
        <div class="task-actions">
          <button class="btn btn-outline btn-sm" data-action="toggle" data-id="${task.id}">
            ${task.completed ? "Reopen" : "Complete"}
          </button>
          <button class="btn btn-outline btn-sm" data-action="edit" data-id="${task.id}">Edit</button>
          <button class="btn btn-danger btn-sm" data-action="delete" data-id="${task.id}">Delete</button>
        </div>
      </div>
    `;
    taskGrid.appendChild(card);
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// Modal Controls
function openModal(task = null) {
  titleError.textContent = "";
  dueError.textContent = "";
  if (task) {
    modalTitle.textContent = "Edit Task";
    taskIdInput.value = task.id;
    taskTitleInput.value = task.title;
    taskCategoryInput.value = task.category;
    taskPriorityInput.value = task.priority;
    taskDueInput.value = task.dueDate;
    taskNotesInput.value = task.notes;
  } else {
    modalTitle.textContent = "Add New Task";
    taskForm.reset();
    taskIdInput.value = "";
    taskDueInput.value = new Date().toISOString().split("T")[0];
  }
  taskModal.classList.remove("hidden");
  taskTitleInput.focus();
}

function closeModal() {
  taskModal.classList.add("hidden");
}

// Form Validation & Submission
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = taskTitleInput.value.trim();
  const dueDate = taskDueInput.value;

  let valid = true;
  titleError.textContent = "";
  dueError.textContent = "";

  if (title.length < 3) {
    titleError.textContent = "Task title must be at least 3 characters.";
    valid = false;
  }
  if (!dueDate) {
    dueError.textContent = "Please select a valid due date.";
    valid = false;
  }
  if (!valid) return;

  const existingId = Number(taskIdInput.value);
  if (existingId) {
    tasks = tasks.map((t) =>
      t.id === existingId
        ? {
            ...t,
            title,
            category: taskCategoryInput.value,
            priority: taskPriorityInput.value,
            dueDate,
            notes: taskNotesInput.value.trim()
          }
        : t
    );
    showToast("Task updated successfully.");
  } else {
    tasks.unshift({
      id: Date.now(),
      title,
      category: taskCategoryInput.value,
      priority: taskPriorityInput.value,
      dueDate,
      notes: taskNotesInput.value.trim(),
      completed: false
    });
    showToast("New task added to workspace.");
  }

  saveTasks();
  renderTasks();
  closeModal();
});

// Event Delegation for Task Card Buttons
taskGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const action = btn.dataset.action;

  if (action === "toggle") {
    tasks = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
    saveTasks();
    renderTasks();
    showToast("Task status updated.");
  } else if (action === "edit") {
    const task = tasks.find((t) => t.id === id);
    if (task) openModal(task);
  } else if (action === "delete") {
    tasks = tasks.filter((t) => t.id !== id);
    saveTasks();
    renderTasks();
    showToast("Task deleted.");
  }
});

// Export JSON Feature
document.getElementById("exportJsonBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "taskflow-tasks-export.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Tasks exported as JSON.");
});

// Theme & Navigation Events
function applySavedTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "dark") {
    document.body.classList.add("dark-theme");
    themeToggle.textContent = "Light Mode";
  }
}

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-theme");
  localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
});

menuToggle.addEventListener("click", () => {
  const expanded = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(expanded));
});

// Modal Trigger Events
document.getElementById("openModalBtn").addEventListener("click", () => openModal());
document.getElementById("heroAddBtn").addEventListener("click", () => openModal());
document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("cancelModalBtn").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", closeModal);

// Filter & Search Listeners
[searchInput, categoryFilter, statusFilter, sortSelect].forEach((el) => {
  el.addEventListener("input", renderTasks);
  el.addEventListener("change", renderTasks);
});

// Initialize App
applySavedTheme();
renderTasks();
