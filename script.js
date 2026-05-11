const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");


// Load tasks when page opens
window.onload = function () {
    loadTasks();
};


// Add task
addBtn.addEventListener("click", function () {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    
    // Get current date and time
    const currentDate = new Date();

    const dateTime =
        currentDate.toLocaleDateString() + " " +
        currentDate.toLocaleTimeString();

    
    const taskObj = {
        text: taskText,
        date: dateTime
    };

    createTask(taskObj);

    saveTask(taskObj);

    taskInput.value = "";
});


// Create task element
function createTask(taskObj) {

    const li = document.createElement("li");


    // Left section
    const leftDiv = document.createElement("div");

    leftDiv.classList.add("left-section");


    // Checkbox
    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";


    // Task text
    const taskSpan = document.createElement("span");

    taskSpan.textContent = taskObj.text;

    taskSpan.classList.add("task-text");


    // Date
    const dateSpan = document.createElement("small");

    dateSpan.textContent = taskObj.date;

    dateSpan.classList.add("task-date");


    // Tick functionality
    checkbox.addEventListener("change", function () {

        taskSpan.classList.toggle("completed");

    });


    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(taskSpan);
    leftDiv.appendChild(document.createElement("br"));
    leftDiv.appendChild(dateSpan);


    // Delete button
    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.classList.add("delete-btn");


    deleteBtn.addEventListener("click", function () {

        li.remove();

        deleteTask(taskObj.text);

    });


    li.appendChild(leftDiv);

    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}


// Save task
function saveTask(taskObj) {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(taskObj);

    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// Load tasks
function loadTasks() {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(function(taskObj) {

        createTask(taskObj);

    });
}


// Delete task
function deleteTask(taskText) {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks = tasks.filter(function(task) {

        return task.text !== taskText;

    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}