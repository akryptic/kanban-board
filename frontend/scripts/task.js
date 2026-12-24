import { showForm } from "./form.js";
import { getRandomId } from "./utils.js";

let tasks = JSON.parse(localStorage.tasks ?? "[]");
let filteredTasks = [];

// Filter (lets see what BS I will do :/ )
const filterBtns = document.querySelectorAll("button[data-priority-filter]");

filterBtns.forEach((btn) =>
  btn.addEventListener("click", (e) => {
    filterBtns.forEach((fBtn) => fBtn.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.priorityFilter;
    setFilter(filter);
  }),
);

export function setFilter(filter) {
  switch (filter) {
    case "all":
      filteredTasks = tasks;
      break;
    case "high":
      filteredTasks = tasks.filter((t) => t.priority === "high");
      break;
    case "medium":
      filteredTasks = tasks.filter((t) => t.priority === "medium");
      break;
    case "low":
      filteredTasks = tasks.filter((t) => t.priority === "low");
      break;
    default:
      alert("Somehting went terribelly wrong!!!!!");
  }

  renderTasks();
}

export class Task {
  constructor() {
    this.id = getRandomId();
    this.title = "";
    this.content = "";
    this.priority = "high";
  }
}

export function saveTask(task) {
  if (task) {
    tasks.push(task);
  }
  localStorage.tasks = JSON.stringify(tasks);
  renderTasks();
}

function editTask(e) {
  const editBtn = e.target.closest(".edit-btn");
  if (!editBtn) return;

  const id = editBtn.parentElement.dataset.id;

  const e_task = tasks.find((task) => task.id === id);
  if (!e_task) {
    return alert("Something went terribelly wrong! :(");
  }

  showForm(e_task);
}

function deleteTask(e) {
  const deleteBtn = e.target.closest(".delete-btn");
  if (!deleteBtn) return;

  const id = deleteBtn.parentElement.dataset.id;

  const index = tasks.findIndex((task) => task.id === id);
  if (index !== -1) {
    tasks.splice(index, 1);
    saveTask();
  }
}

const taskList = document.getElementById("task-list");

taskList.addEventListener("click", editTask);
taskList.addEventListener("click", deleteTask);

export function renderTasks() {
  taskList.innerHTML = "";

  taskList.previousElementSibling.querySelector("span").textContent = filteredTasks.length;

  filteredTasks.forEach((task) => {
    taskList.innerHTML += `
    <div class="task">
      <div class="meta">
        <p data-priority="${task.priority}">
          <span class="indicator"></span>
          <span>${task.priority}</span>
        </p>
        <div class="actions" data-id="${task.id}" >
          <button class="edit-btn" >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"id
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="icon"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
              />
            </svg>
          </button>
          <button class="delete-btn" >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="icon"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
              />
            </svg>
          </button>
        </div>
      </div>
      <div class="content">
        <h4>${task.title}</h4>
        <p id="content">${task.content}</p>
      </div>
    </div>
    `;
  });
}
