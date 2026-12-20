const addTaskButton = document.querySelector("#addtaskbtn");
const taskList = document.querySelector("ul");
const taskInput = document.querySelector("#textspace");
const editPopup = document.querySelector("#popup");
const editInput = document.querySelector("#task-edit");
const updateButton = document.querySelector("#update");
const cancelButton = document.querySelector("#cancel");
const themeSwitch = document.querySelector(".switch input");
const deleteAllButton = document.querySelector("#remove");
const deletePopup = document.querySelector("#delpopup");
const cancelDeleteButton = document.querySelector("#delcancel");
const confirmDeleteButton = document.querySelector("#delupdate");
const overlay = document.querySelector("#overlay");
const selectAllCheckbox = document.querySelector("#allchecked");
const saveButton = document.querySelector("#save");

let taskBeingEdited = null;

function createTask(task, date) {
  const item = document.createElement("li");
  const header = document.createElement("div");
  const body = document.createElement("div");
  const dateLabel = document.createElement("p");
  const taskText = document.createElement("span");
  const checkbox = document.createElement("input");
  const editButton = document.createElement("button");
  const deleteButton = document.createElement("button");

  header.classList.add("header");
  body.classList.add("text-body");
  taskText.classList.add("task");
  taskText.innerText = task;
  dateLabel.innerText = date;
  checkbox.classList.add("checkbox");
  checkbox.type = "checkbox";

  editButton.classList.add("edit");
  editButton.innerText = "✏️";
  editButton.title = "Edit";
  editButton.addEventListener("click", function () {
    taskBeingEdited = taskText;
    editInput.value = taskText.innerText;
    editPopup.style.display = "flex";
    overlay.style.display = "block";
    editInput.focus();
  });

  deleteButton.innerText = "❌";
  deleteButton.title = "Delete";
  deleteButton.addEventListener("click", function () {
    item.remove();
    selectAllCheckbox.checked = false;
  });

  header.append(checkbox, dateLabel, editButton, deleteButton);
  body.appendChild(taskText);
  item.append(header, body);
  taskList.appendChild(item);
}

function closePopups() {
  editPopup.style.display = "none";
  deletePopup.style.display = "none";
  overlay.style.display = "none";
}

function applyTheme(isDark) {
  document.body.style.backgroundColor = isDark ? "#5d6364" : "white";
  document.querySelector("#outer").style.backgroundColor = isDark
    ? "#333E40"
    : "ghostwhite";
  document.querySelector(".inner").style.backgroundColor = isDark
    ? "#333E40"
    : "white";
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

addTaskButton.addEventListener("click", function () {
  const task = taskInput.value.trim();
  if (!task) return;

  createTask(task, new Date().toLocaleDateString());
  taskInput.value = "";
});

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") addTaskButton.click();
});

updateButton.addEventListener("click", function () {
  if (taskBeingEdited) {
    taskBeingEdited.innerText = editInput.value.trim();
  }
  taskBeingEdited = null;
  closePopups();
});

cancelButton.addEventListener("click", function () {
  taskBeingEdited = null;
  closePopups();
});

deleteAllButton.addEventListener("click", function () {
  deletePopup.style.display = "flex";
  overlay.style.display = "block";
});

confirmDeleteButton.addEventListener("click", function () {
  taskList.replaceChildren();
  selectAllCheckbox.checked = false;
  closePopups();
});

cancelDeleteButton.addEventListener("click", closePopups);

themeSwitch.addEventListener("change", function () {
  applyTheme(themeSwitch.checked);
});

themeSwitch.checked = localStorage.getItem("theme") === "dark";
applyTheme(themeSwitch.checked);

selectAllCheckbox.addEventListener("change", function () {
  taskList.querySelectorAll(".checkbox").forEach(function (checkbox) {
    checkbox.checked = selectAllCheckbox.checked;
  });
});

saveButton.addEventListener("click", function () {
  const savedTasks = [...taskList.querySelectorAll(".checkbox:checked")].map(
    function (checkbox) {
      const item = checkbox.closest("li");
      return {
        task: item.querySelector(".task").innerText,
        date: item.querySelector("p").innerText,
      };
    },
  );
  localStorage.setItem("saveTask", JSON.stringify(savedTasks));
});

const savedTasks = JSON.parse(localStorage.getItem("saveTask") || "[]");
savedTasks.forEach(function (task) {
  createTask(task.task, task.date);
});
