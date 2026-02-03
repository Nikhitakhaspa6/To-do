let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
function addTask() {
  const input = document.getElementById("taskInput");
  if (input.value.trim() === "") return;
  tasks.push({
    text: input.value,
    completed: false
  });
  input.value = "";
  saveTasks();
  renderTasks();
}
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}
function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="task">
        <input type="checkbox" ${task.completed ? "checked" : ""} 
               onchange="toggleTask(${index})">
        <span class="${task.completed ? "completed" : ""}">
          ${task.text}
        </span>
      </div>
      <button class="delete" onclick="deleteTask(${index})">✖</button>
    `;
    list.appendChild(li);
  });
  updateReport();
}
function updateReport() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const report = document.getElementById("reportText");
  if (total === 0) {
    report.textContent = "No tasks yet";
    return;
  }
  const percent = Math.round((completed / total) * 100);
  report.textContent = `${completed} / ${total} tasks completed (${percent}%)`;
}
renderTasks();