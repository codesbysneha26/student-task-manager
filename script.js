// =========================
// Student Task Manager
// Part 1
// =========================

// Get HTML Elements
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const toast = document.getElementById("toast");
const currentDate = document.getElementById("currentDate");
const allBtn = document.getElementById("allBtn");
const pendingBtn = document.getElementById("pendingBtn");
const completedBtn = document.getElementById("completedBtn");
const taskTitle = document.getElementById("taskTitle");
const taskDescription = document.getElementById("taskDescription");
const dueDate = document.getElementById("dueDate");
const priority = document.getElementById("priority");

const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

// Array to store tasks
   

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editId = null;

function showCurrentDate(){

    const today = new Date();

    const options = {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    };

    currentDate.textContent =
        "📅 " + today.toLocaleDateString("en-IN", options);

}

// Load Tasks when page opens
displayTasks();
showCurrentDate();

// =========================
// Add Task Button
// =========================

addTaskBtn.addEventListener("click", function () {

    if (
        taskTitle.value.trim() === "" ||
        taskDescription.value.trim() === "" ||
        dueDate.value === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    const task = {

        id: Date.now(),

        title: taskTitle.value,

        description: taskDescription.value,

        date: dueDate.value,

        priority: priority.value,

        completed: false

    };

    tasks.push(task);

     saveTasks();
clearForm();
displayTasks();
showToast("✅ Task Saved Successfully");

    function showToast(message){

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(function(){

        toast.classList.remove("show");

    },2000);

}

});

// =========================
// Save in Local Storage
// =========================

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

// =========================
// Clear Form
// =========================

function clearForm() {

    taskTitle.value = "";
    taskDescription.value = "";
    dueDate.value = "";
    priority.value = "High";

}

// =========================
// Display Tasks
// =========================

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task){

        let badgeClass="high";

        if(task.priority==="Medium"){

            badgeClass="medium";

        }

        if(task.priority==="Low"){

            badgeClass="low";

        }

        const div=document.createElement("div");

        const today = new Date();
today.setHours(0,0,0,0);

const taskDate = new Date(task.date);

const isOverdue =
    taskDate < today && !task.completed;

if(isOverdue){
    div.classList.add("overdue");
}

        div.classList.add("task");

        if(task.completed){

            div.classList.add("completedTask");

        }

        div.innerHTML = `

<h3>${task.title}</h3>

<p>${task.description}</p>

<p><strong>Due Date:</strong> ${task.date}</p>

<p>
<span class="priority ${badgeClass}">
${task.priority}
</span>
</p>
 
${isOverdue ? `<p class="overdue-text">⚠️ Overdue Task</p>` : ""}
<div class="buttons">

<button
class="completeBtn"
onclick="toggleComplete(${task.id})">
${task.completed ? "Undo" : "Complete"}
</button>

<button
class="editBtn"
onclick="editTask(${task.id})">
Edit
</button>

<button
class="deleteBtn"
onclick="deleteTask(${task.id})">
Delete
</button>

</div>

`;

        taskList.appendChild(div);

    });

    updateDashboard();

}

// =========================
// Toggle Complete Task
// =========================

function toggleComplete(id) {

    tasks = tasks.map(function(task){

        if(task.id === id){
            task.completed = !task.completed;
        }

        return task;

    });

      saveTasks();
displayTasks();
showToast("✔️ Task Status Updated");

}

// =========================
// Delete Task
// =========================

function deleteTask(id){

    if(confirm("Are you sure you want to delete this task?")){

        tasks = tasks.filter(function(task){

            return task.id !== id;

        });

        saveTasks();
displayTasks();
showToast("🗑️ Task Deleted");
    }

}

// =========================
// Update Dashboard
// =========================

function updateDashboard(){

    totalTasks.textContent = tasks.length;

    const completed = tasks.filter(function(task){

        return task.completed;

    }).length;

    completedTasks.textContent = completed;

    pendingTasks.textContent = tasks.length - completed;

    const percentage =
tasks.length === 0
? 0
: Math.round((completed / tasks.length) * 100);

progressFill.style.width = percentage + "%";

progressText.textContent =
percentage + "% Completed";

}

// =========================
// Search Task
// =========================

const searchTask = document.getElementById("searchTask");

searchTask.addEventListener("keyup", function(){

    const searchValue = this.value.toLowerCase();

    const allTasks = document.querySelectorAll(".task");

    allTasks.forEach(function(card){

        const text = card.innerText.toLowerCase();

        if(text.includes(searchValue)){

            card.style.display = "block";

        }
        else{

            card.style.display = "none";

        }

    });

});

// =========================
// Initial Dashboard Update
// =========================

updateDashboard();

// =========================
// Edit Task
// =========================

 

function editTask(id){

    const task = tasks.find(function(task){
        return task.id === id;
    });

    taskTitle.value = task.title;
    taskDescription.value = task.description;
    dueDate.value = task.date;
    priority.value = task.priority;

    editId = id;

}

allBtn.addEventListener("click", function(){

    document.querySelectorAll(".task").forEach(function(task){
        task.style.display = "block";
    });

});

pendingBtn.addEventListener("click", function(){

    document.querySelectorAll(".task").forEach(function(task){

        if(task.classList.contains("completedTask")){
            task.style.display = "none";
        }
        else{
            task.style.display = "block";
        }

    });

});

completedBtn.addEventListener("click", function(){

    document.querySelectorAll(".task").forEach(function(task){

        if(task.classList.contains("completedTask")){
            task.style.display = "block";
        }
        else{
            task.style.display = "none";
        }

    });

});