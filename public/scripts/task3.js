const STORE_KEY = "umer_lab6_kanban";

const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const priorityInput = document.querySelector("#priorityInput");
const board = document.querySelector("#board");
const laneLists = [...document.querySelectorAll(".lane-list")];

function initialState() {
  return {
    todo: [
      { id: "t-1", title: "Exam prep", priority: "high" },
      { id: "t-2", title: "Make summary notes", priority: "medium" }
    ],
    progress: [],
    done: []
  };
}

function getSavedState() {
  const raw = localStorage.getItem(STORE_KEY);
  if (!raw) {
    return initialState();
  }

  try {
    const parsed = JSON.parse(raw);
    if (parsed.todo && parsed.progress && parsed.done) {
      return parsed;
    }
  } catch (_error) {
    return initialState();
  }

  return initialState();
}

let state = getSavedState();

function saveState() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

function priorityClass(priority) {
  if (priority === "high") return "prio-high";
  if (priority === "medium") return "prio-medium";
  return "prio-low";
}

function makeCard(task) {
  const li = document.createElement("li");
  li.className = "card-item";
  li.draggable = true;
  li.dataset.id = task.id;

  li.innerHTML = `
    <div class="card-head">
      <strong>${task.title}</strong>
      <button class="danger" data-delete="${task.id}">Delete</button>
    </div>
    <span class="badge ${priorityClass(task.priority)}">${task.priority.toUpperCase()}</span>
  `;

  li.addEventListener("dragstart", (event) => {
    event.dataTransfer.setData("text/plain", task.id);
  });

  return li;
}

function renderBoard() {
  laneLists.forEach((list) => {
    const lane = list.dataset.lane;
    list.innerHTML = "";
    state[lane].forEach((task) => list.appendChild(makeCard(task)));
  });
}

function findTask(taskId) {
  for (const laneName of Object.keys(state)) {
    const idx = state[laneName].findIndex((task) => task.id === taskId);
    if (idx >= 0) {
      return { laneName, idx };
    }
  }
  return null;
}

function moveTask(taskId, targetLane) {
  const source = findTask(taskId);
  if (!source || source.laneName === targetLane) {
    return;
  }
  const [task] = state[source.laneName].splice(source.idx, 1);
  state[targetLane].push(task);
  saveState();
  renderBoard();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) {
    return;
  }

  state.todo.push({
    id: `t-${Date.now()}`,
    title,
    priority: priorityInput.value
  });

  saveState();
  renderBoard();
  taskForm.reset();
});

board.addEventListener("click", (event) => {
  const delBtn = event.target.closest("button[data-delete]");
  if (!delBtn) {
    return;
  }

  const taskId = delBtn.dataset.delete;
  const source = findTask(taskId);
  if (!source) {
    return;
  }

  state[source.laneName].splice(source.idx, 1);
  saveState();
  renderBoard();
});

laneLists.forEach((list) => {
  list.addEventListener("dragover", (event) => {
    event.preventDefault();
    list.classList.add("over");
  });

  list.addEventListener("dragleave", () => {
    list.classList.remove("over");
  });

  list.addEventListener("drop", (event) => {
    event.preventDefault();
    list.classList.remove("over");
    const taskId = event.dataTransfer.getData("text/plain");
    moveTask(taskId, list.dataset.lane);
  });
});

renderBoard();
saveState();
