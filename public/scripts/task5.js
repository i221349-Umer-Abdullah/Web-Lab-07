const records = [
  {
    id: 1,
    name: "Ali",
    semester: 5,
    courses: [
      { title: "Web Engineering", score: 72 },
      { title: "Software Quality", score: 65 },
      { title: "Theory of Automata", score: 47 }
    ]
  },
  {
    id: 2,
    name: "Nimra",
    semester: 4,
    courses: [
      { title: "Data Structures", score: 84 },
      { title: "Probability", score: 58 }
    ]
  },
  {
    id: 3,
    name: "Umer",
    semester: 6,
    courses: [
      { title: "Networks", score: 61 },
      { title: "Machine Learning", score: 44 }
    ]
  },
  {
    id: 4,
    name: "Sana",
    semester: 3,
    courses: [
      { title: "OOP", score: 90 },
      { title: "Digital Logic", score: 78 },
      { title: "Linear Algebra", score: 81 }
    ]
  }
];

const search = document.querySelector("#search");
const body = document.querySelector("#body");
const sortInfo = document.querySelector("#sortInfo");
const sortButtons = [...document.querySelectorAll("button[data-sort]")];

const uiState = {
  sortBy: "name",
  order: "asc",
  query: "",
  expanded: {}
};

function avgScore(student) {
  const total = student.courses.reduce((sum, course) => sum + course.score, 0);
  return total / student.courses.length;
}

function sortValue(student, key) {
  if (key === "avg") return avgScore(student);
  return student[key];
}

function sortList(data) {
  return [...data].sort((a, b) => {
    const x = sortValue(a, uiState.sortBy);
    const y = sortValue(b, uiState.sortBy);

    let cmp = 0;
    if (typeof x === "string") cmp = x.localeCompare(y);
    else cmp = x - y;

    return uiState.order === "asc" ? cmp : -cmp;
  });
}

function filterList(data) {
  const q = uiState.query.trim().toLowerCase();
  if (!q) return data;

  return data.filter((student) => {
    const inName = student.name.toLowerCase().includes(q);
    const inCourse = student.courses.some((course) =>
      course.title.toLowerCase().includes(q)
    );
    return inName || inCourse;
  });
}

function studentRow(student) {
  const row = document.createElement("tr");
  row.className = "master";
  if (avgScore(student) < 50) {
    row.classList.add("low");
  }

  const isOpen = Boolean(uiState.expanded[student.id]);
  row.innerHTML = `
    <td><button data-expand="${student.id}">${isOpen ? "-" : "+"}</button></td>
    <td>${student.name}</td>
    <td>${student.semester}</td>
    <td>Student</td>
    <td>-</td>
    <td>${avgScore(student).toFixed(1)}</td>
  `;
  return row;
}

function courseRow(course) {
  const row = document.createElement("tr");
  row.className = "child";
  if (course.score < 50) {
    row.classList.add("low");
  }
  row.innerHTML = `
    <td></td>
    <td></td>
    <td></td>
    <td>Course</td>
    <td>${course.title}</td>
    <td>${course.score}</td>
  `;
  return row;
}

function render() {
  body.innerHTML = "";
  const list = sortList(filterList(records));

  list.forEach((student) => {
    body.appendChild(studentRow(student));
    if (uiState.expanded[student.id]) {
      student.courses.forEach((course) => {
        body.appendChild(courseRow(course));
      });
    }
  });

  sortInfo.textContent = `Sort: ${uiState.sortBy} (${uiState.order})`;
}

sortButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.sort;
    if (uiState.sortBy === key) {
      uiState.order = uiState.order === "asc" ? "desc" : "asc";
    } else {
      uiState.sortBy = key;
      uiState.order = "asc";
    }
    render();
  });
});

search.addEventListener("input", () => {
  uiState.query = search.value;
  render();
});

body.addEventListener("click", (event) => {
  const expandBtn = event.target.closest("button[data-expand]");
  if (!expandBtn) {
    return;
  }
  const id = Number.parseInt(expandBtn.dataset.expand, 10);
  uiState.expanded[id] = !uiState.expanded[id];
  render();
});

render();
