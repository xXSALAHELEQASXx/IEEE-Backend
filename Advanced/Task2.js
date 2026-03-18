//Task Manager
let todoList = [];

function createTask(item) {
  todoList.push(item);
}

function removeTask(item) {
  todoList = todoList.filter(entry => entry !== item);
}

function displayTasks() {
  console.log(todoList);
}

createTask("Study JavaScript");
createTask("Finish project");
displayTasks();

removeTask("Study JavaScript");
displayTasks();
