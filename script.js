const todoItemsContainer = document.getElementById("todoItemsContainer");
const addTodoButton = document.getElementById("addTodoButton");
const saveTodoButton = document.getElementById("saveTodoButton");
const todoUserInput = document.getElementById("todoUserInput");

const STORAGE_KEY = "todoList";

function getTodoListFromLocalStorage() {
  const stringifiedTodoList = localStorage.getItem(STORAGE_KEY);
  const parsedTodoList = JSON.parse(stringifiedTodoList);
  return parsedTodoList === null ? [] : parsedTodoList;
}

let todoList = getTodoListFromLocalStorage();
let todosCount = todoList.length;

function saveTodoList() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todoList));
}

function showEmptyStateIfNeeded() {
  const existingEmptyState = document.getElementById("emptyState");

  if (todoList.length === 0 && existingEmptyState === null) {
    const emptyState = document.createElement("p");
    emptyState.id = "emptyState";
    emptyState.classList.add("empty-state");
    emptyState.textContent = "No tasks yet. Add your first task above.";
    todoItemsContainer.appendChild(emptyState);
  } else if (todoList.length > 0 && existingEmptyState !== null) {
    existingEmptyState.remove();
  }
}

function onTodoStatusChange(checkboxId, labelId, todoId) {
  const checkboxElement = document.getElementById(checkboxId);
  const labelElement = document.getElementById(labelId);

  labelElement.classList.toggle("checked");

  const todoObjectIndex = todoList.findIndex(eachTodo => eachTodo.uniqueNo === todoId);
  todoList[todoObjectIndex].isChecked = checkboxElement.checked;
}

function onDeleteTodo(todoId) {
  const todoElement = document.getElementById("todo" + todoId);
  todoElement.remove();

  const deleteElementIndex = todoList.findIndex(eachTodo => eachTodo.uniqueNo === todoId);
  todoList.splice(deleteElementIndex, 1);

  showEmptyStateIfNeeded();
}

function createAndAppendTodo(todo) {
  const todoId = todo.uniqueNo;
  const checkboxId = "checkbox" + todoId;
  const labelId = "label" + todoId;

  const todoElement = document.createElement("li");
  todoElement.classList.add("todo-item-container");
  todoElement.id = "todo" + todoId;
  todoItemsContainer.appendChild(todoElement);

  const inputElement = document.createElement("input");
  inputElement.type = "checkbox";
  inputElement.id = checkboxId;
  inputElement.checked = todo.isChecked;
  inputElement.classList.add("checkbox-input");
  inputElement.onclick = function () {
    onTodoStatusChange(checkboxId, labelId, todoId);
  };
  todoElement.appendChild(inputElement);

  const labelContainer = document.createElement("div");
  labelContainer.classList.add("label-container");
  todoElement.appendChild(labelContainer);

  const labelElement = document.createElement("label");
  labelElement.setAttribute("for", checkboxId);
  labelElement.id = labelId;
  labelElement.classList.add("checkbox-label");
  labelElement.textContent = todo.text;

  if (todo.isChecked === true) {
    labelElement.classList.add("checked");
  }

  labelContainer.appendChild(labelElement);

  const deleteIconContainer = document.createElement("div");
  deleteIconContainer.classList.add("delete-icon-container");
  labelContainer.appendChild(deleteIconContainer);

  const deleteIcon = document.createElement("i");
  deleteIcon.classList.add("far", "fa-trash-alt", "delete-icon");
  deleteIcon.setAttribute("aria-label", "Delete todo");
  deleteIcon.onclick = function () {
    onDeleteTodo(todoId);
  };
  deleteIconContainer.appendChild(deleteIcon);
}

function onAddTodo() {
  const userInputValue = todoUserInput.value.trim();

  if (userInputValue === "") {
    alert("Enter valid text");
    return;
  }

  todosCount = todosCount + 1;

  const newTodo = {
    text: userInputValue,
    uniqueNo: todosCount,
    isChecked: false
  };

  todoList.push(newTodo);
  createAndAppendTodo(newTodo);
  todoUserInput.value = "";

  showEmptyStateIfNeeded();
}

addTodoButton.onclick = onAddTodo;
saveTodoButton.onclick = saveTodoList;

todoUserInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    onAddTodo();
  }
});

for (const todo of todoList) {
  createAndAppendTodo(todo);
}

showEmptyStateIfNeeded();
