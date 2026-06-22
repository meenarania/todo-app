let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", addTask);

function addTask() {
    if (taskInput.value.trim() === "") return;

    tasks.push({
        text: taskInput.value,
        completed: false
    });

    taskInput.value = "";
    saveTasks();
    displayTasks(tasks);
}

function displayTasks(taskArray) {
    taskList.innerHTML = "";

    taskArray.forEach((task, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${task.text}
            <button onclick="toggleTask(${index})">Done</button>
            <button onclick="deleteTask(${index})">Delete</button>
        `;

        if (task.completed) {
            li.style.textDecoration = "line-through";
        }

        taskList.appendChild(li);
    });
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    displayTasks(tasks);
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks(tasks);
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function filterTasks(type) {
    if (type === "all") {
        displayTasks(tasks);
    } else if (type === "active") {
        displayTasks(tasks.filter(task => !task.completed));
    } else {
        displayTasks(tasks.filter(task => task.completed));
    }
}

displayTasks(tasks);