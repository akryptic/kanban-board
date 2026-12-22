import { saveTask, Task } from "./task.js";
import { validateTask } from "./validations.js";

const addBtn = document.getElementById("add-btn");
const formDialog = document.getElementById("form-dialog");
export const form = formDialog.querySelector("form");

let mode = "new";
let editTask;

addBtn.addEventListener("click", () => showForm());

formDialog
  .querySelector("#close-form")
  .addEventListener("click", closeAndResetForm);
formDialog
  .querySelector("#cancel-form")
  .addEventListener("click", closeAndResetForm);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let newTask = new Task();

  const data = new FormData(e.target);
  for (const [k, v] of data.entries()) {
    newTask[k] = v;
  }

  const res = validateTask(newTask);
  if (!res.ok) {
    showFormErrors(res.err);
    return;
  }

  if (mode === "edit") {
    editTask.title = newTask.title;
    editTask.content = newTask.content;
    editTask.priority = newTask.priority;
    saveTask();
  } else {
    saveTask(newTask);
  }

  closeAndResetForm();
});

export function showForm(taskData) {
  // If the task id is empty the form is in add new task mode, else its editing thee task
  const addTaskBtn = form.querySelector('#add-task')
  if (taskData) {
    mode = "edit";
    editTask = taskData;
    setFormFieldValues(taskData);
    addTaskBtn.textContent = "Confirm Edit"
  } else {
    mode = "new";
    editTask = null;
    addTaskBtn.textContent = "Add Task"
  }
  formDialog.showModal();
}

function closeAndResetForm() {
  if (editTask) editTask = null;
  form.reset();
  resetFormErrors();
  formDialog.close();
}

// errors object looks like: { title, content, priority }
const titleField = form.querySelector("#title");
const contentField = form.querySelector("#content");
// const priorityErrField = form.querySelector("priority") // I will handle this latter

function setFormFieldValues(data) {
  titleField.value = data.title;
  contentField.value = data.content;
  form.querySelector(`#p-${data.priority}`).checked = true;
}

function resetFormErrors() {
  if (titleField.parentElement.classList.contains("err"))
    titleField.parentElement.classList.remove("err");
  if (contentField.parentElement.classList.contains("err"))
    contentField.parentElement.classList.remove("err");
}

function showFormErrors(errors) {
  resetFormErrors();

  if (errors.title) {
    titleField.parentElement.classList.add("err");
    titleField.nextElementSibling.textContent = errors.title;
  }

  if (errors.content) {
    contentField.parentElement.classList.add("err");
    contentField.nextElementSibling.textContent = errors.content;
  }
}
