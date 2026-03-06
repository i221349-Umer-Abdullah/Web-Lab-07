const generatorForm = document.querySelector("#generator");
const rowsInput = document.querySelector("#rows");
const colsInput = document.querySelector("#cols");
const errorText = document.querySelector("#error");
const output = document.querySelector("#output");

function validSize(value) {
  return Number.isInteger(value) && value >= 1 && value <= 20;
}

function addHover(cell) {
  cell.addEventListener("mouseenter", () => {
    cell.dataset.prev = cell.style.backgroundColor;
    cell.style.backgroundColor = "#fde68a";
  });

  cell.addEventListener("mouseleave", () => {
    cell.style.backgroundColor = cell.dataset.prev || "";
  });
}

function buildGrid(rows, cols) {
  const table = document.createElement("table");
  table.className = "gen-table";

  for (let r = 1; r <= rows; r += 1) {
    const tr = document.createElement("tr");
    tr.style.backgroundColor = r % 2 === 0 ? "#f8fafc" : "#ffffff";

    for (let c = 1; c <= cols; c += 1) {
      const td = document.createElement("td");
      td.textContent = `row ${r}, col ${c}`;
      addHover(td);
      tr.appendChild(td);
    }

    table.appendChild(tr);
  }

  return table;
}

generatorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  errorText.textContent = "";

  const rowCount = Number.parseInt(rowsInput.value, 10);
  const colCount = Number.parseInt(colsInput.value, 10);

  if (!validSize(rowCount) || !validSize(colCount)) {
    errorText.textContent = "Enter valid integers from 1 to 20.";
    return;
  }

  output.innerHTML = "";
  output.appendChild(buildGrid(rowCount, colCount));
});
