let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let lastReset = localStorage.getItem("lastReset");

const today = new Date().toDateString();

if (lastReset !== today) {
  tasks = tasks.map(t => ({ ...t, done: false }));
  localStorage.setItem("lastReset", today);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    li.innerHTML = `
      <input type="checkbox" ${task.done ? "checked" : ""}>
      ${task.text}
    `;

    li.querySelector("input").addEventListener("change", () => {
      tasks[index].done = !tasks[index].done;
      save();
    });

    list.appendChild(li);
  });

  updateProgress();
}

function addTask() {
  const input = document.getElementById("newTask");
  if (!input.value.trim()) return;

  tasks.push({ text: input.value, done: false });
  input.value = "";
  save();
}

function updateProgress() {
  const done = tasks.filter(t => t.done).length;
  const percent = tasks.length ? (done / tasks.length) * 100 : 0;
  document.getElementById("progress").value = percent;
}

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}

render();
