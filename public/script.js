const form = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Add Task
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const task = taskInput.value;

    await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task })
    });

    taskInput.value = "";
    loadTasks();
});

// Load Tasks
async function loadTasks() {
    const res = await fetch("/api/tasks");
    const tasks = await res.json();

    taskList.innerHTML = "";

    tasks.forEach(t => {
        const div = document.createElement("div");
        div.className = "task-card";

        div.innerHTML = `
            <span>${t.task}</span>
            <div>
                <button class="edit-btn" onclick="editTask('${t._id}', '${t.task}')">Edit</button>
                <button class="delete-btn" onclick="deleteTask('${t._id}')">Delete</button>
            </div>
        `;

        taskList.appendChild(div);
    });
}

// Delete Task
async function deleteTask(id) {
    await fetch(`/api/tasks/${id}`, {
        method: "DELETE"
    });
    loadTasks();
}

// Edit Task
async function editTask(id, oldTask) {
    const newTask = prompt("Edit Task:", oldTask);

    if (newTask) {
        await fetch(`/api/tasks/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ task: newTask })
        });
        loadTasks();
    }
}

loadTasks();
