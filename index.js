class Task {
    congViec = null;
    nguoiLam = null;
    trangThaiCongViec = false;
}

class TaskList {
    tasks = []
}

let taskList = new TaskList();
let tasks = taskList.tasks;

const jobInput = document.getElementById("jobInput");
const workerInput = document.getElementById("workerInput");
const addBtn = document.getElementById("addBtn");
const jobList = document.getElementById("jobList");

function renderTasks() {
    jobList.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {
        let task = tasks[i];

        let li = document.createElement("li");

        let statusBtnText = "";
        if (task.trangThaiCongViec === true) {
            statusBtnText = "Hoàn tác";
        } else {
            statusBtnText = "Hoàn thành";
        }

        let span = document.createElement("span");
        span.innerText = `${task.congViec} (Người làm: ${task.nguoiLam})`;

        if (task.trangThaiCongViec === true) {
            span.classList.add("completed");
        }

        let toggleBtn = document.createElement("button");
        toggleBtn.innerText = statusBtnText;
        toggleBtn.onclick = function () {
            toggleTask(task.id);
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Xóa";
        deleteBtn.onclick = function () {
            deleteTask(task.id);
        };

        li.appendChild(span)
        li.appendChild(toggleBtn)
        li.appendChild(deleteBtn)

        jobList.appendChild(li)
    }
}

function addTask() {
    const congViec = jobInput.value.trim();
    const nguoiLam = workerInput.value.trim();

    if (congViec === "" || nguoiLam === "") {
        alert("Vui lòng nhập đầy đủ công việc và người làm!");
        return
    }

    const newTask = new Task();

    if (tasks.length === 0) {
        newTask.id = 1;
    } else {
        newTask.id = tasks[tasks.length - 1].id + 1;
    }

    newTask.congViec = congViec;
    newTask.nguoiLam = nguoiLam;

    tasks.push(newTask);

    jobInput.value = "";
    workerInput.value = "";
    renderTasks();
}

function toggleTask(id){
    for (let i = 0; i < tasks.length; i++){
        if (tasks[i].id === id){
            if (tasks[i].trangThaiCongViec === true){
                tasks[i].trangThaiCongViec = false;
            } else {
                tasks[i].trangThaiCongViec = true;
            }
            break;
        }
    }
    renderTasks();
}

function deleteTask(id) {
    let newTasks = [];
    for (let i = 0; i < tasks.length; i++){
        if (tasks[i].id !== id){
            newTasks.push(tasks[i]);
        }
    }
    tasks = newTasks;
    taskList.tasks = tasks
    renderTasks();
}

addBtn.addEventListener("click", addTask);