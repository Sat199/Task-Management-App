// ----- Step 1: Create an array to hold all tasks -----
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ----- Step 2: Add new tasks -----
document.getElementById("addTaskBtn").addEventListener("click", addTask);

function addTask() {
  const name = document.getElementById("taskName").value.trim();
  const category = document.getElementById("category").value.trim();
  const deadline = document.getElementById("deadline").value;
  const status = document.getElementById("status").value;

  if (!name) {
    alert("Please enter a task name!");
    return;
  }

  const task = {
    name,
    category,
    deadline,
    status
  };

  tasks.push(task);
  saveTasks();
  displayTasks();
  clearInputs();
}

// ----- Step 3: Display task list -----
function displayTasks(filtered = tasks) {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  if (filtered.length === 0) {
    taskList.innerHTML = "<p>No tasks found.</p>";
    return;
  }

  filtered.forEach((task, index) => {
    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task-item");

    // Check for overdue
    const currentDate = new Date().toISOString().split("T")[0];
    if (task.status !== "Completed" && task.deadline < currentDate) {
      task.status = "Overdue";
    }

    // Task info
    taskDiv.innerHTML = `
      <strong>${task.name}</strong> - ${task.category} <br>
      Deadline: ${task.deadline || "N/A"} <br>
      Status: <span class="${task.status.toLowerCase()}">${task.status}</span>
      <br><br>
      <select onchange="updateStatus(${index}, this.value)">
        <option value="In Progress" ${task.status === "In Progress" ? "selected" : ""}>In Progress</option>
        <option value="Completed" ${task.status === "Completed" ? "selected" : ""}>Completed</option>
      </select>
      <button onclick="deleteTask(${index})">Delete</button>
    `;

    taskList.appendChild(taskDiv);
  });

  saveTasks();
}

// ----- Step 4: Update status -----
function updateStatus(index, newStatus) {
  tasks[index].status = newStatus;
  saveTasks();
  displayTasks();
}

// ----- Step 5: Delete task -----
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  displayTasks();
}

// ----- Step 6: Filter tasks -----
document.getElementById("applyFilter").addEventListener("click", filterTasks);
document.getElementById("clearFilter").addEventListener("click", () => displayTasks());

function filterTasks() {
  const statusFilter = document.getElementById("filterStatus").value;
  const categoryFilter = document.getElementById("filterCategory").value;

  let filtered = tasks;

  if (statusFilter !== "All") {
    filtered = filtered.filter(task => task.status === statusFilter);
  }

  if (categoryFilter !== "All") {
    filtered = filtered.filter(task => task.category === categoryFilter);
  }

  displayTasks(filtered);
}

// ----- Step 7: Local Storage -----
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ----- Step 8: Clear inputs -----
function clearInputs() {
  document.getElementById("taskName").value = "";
  document.getElementById("category").value = "";
  document.getElementById("deadline").value = "";
  document.getElementById("status").value = "In Progress";
}

// ----- Step 9: Load tasks on start -----
displayTasks();
