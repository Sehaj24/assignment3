// Function to draw the multiplication table
function drawTable() {
  const rowsInput = document.getElementById("rows");
  const colsInput = document.getElementById("cols");
  const table = document.getElementById("resultTable");

  const rows = parseInt(rowsInput.value, 10);
  const cols = parseInt(colsInput.value, 10);

  // conditional statement for validation which will check numbers must be between 1 and 15
  if (
    isNaN(rows) || isNaN(cols) ||
    rows < 1 || cols < 1 ||
    rows > 15 || cols > 15
  ) {
    alert("Please enter row and column values between 1 and 15.");
    return;
  }

  // this will help to clear old table
  table.innerHTML = "";

  // Header row
  const headerRow = table.insertRow();
  const cornerCell = document.createElement("th");
  cornerCell.textContent = "#";
  headerRow.appendChild(cornerCell);

  for (let c = 1; c <= cols; c++) {
    const th = document.createElement("th");
    th.textContent = c;
    headerRow.appendChild(th);
  }

  // Data rows
  for (let r = 1; r <= rows; r++) {
    const tr = table.insertRow();

    
    const rowHeader = document.createElement("td");
    rowHeader.textContent = r;
    tr.appendChild(rowHeader);

    for (let c = 1; c <= cols; c++) {
      const td = document.createElement("td");
      td.textContent = r + " × " + c + " = " + (r * c);
      tr.appendChild(td);
    }
  }
}

// Run drawTable only when button is clicked
window.addEventListener("DOMContentLoaded", function () {
  const button = document.getElementById("drawBtn");
  button.addEventListener("click", drawTable);
});
