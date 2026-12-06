const studentTableBody = document.getElementById("studentTableBody");
const clearAllBtn = document.getElementById("clearAllBtn");

function getStudents() {
  const savedStudents = localStorage.getItem("students");
  return savedStudents ? JSON.parse(savedStudents) : [];
}

function saveStudents(list) {
  localStorage.setItem("students", JSON.stringify(list));
}

function renderTable() {
  studentTableBody.innerHTML = "";

  const studentList = getStudents();

  // Empty state
  if (studentList.length === 0) {
    const emptyRow = document.createElement("tr");
    const emptyCell = document.createElement("td");
    emptyCell.colSpan = 6;
    emptyCell.textContent = "No students found. Please register someone!";
    emptyCell.style.textAlign = "center";
    emptyCell.style.padding = "20px";
    emptyCell.style.fontStyle = "italic";
    emptyRow.appendChild(emptyCell);
    studentTableBody.appendChild(emptyRow);
    return;
  }

  studentList.forEach(function (student, index) {
    const regNumber = String(index + 1).padStart(2, "0");
    const row = document.createElement("tr");

    const regNumberCell = document.createElement("td");
    regNumberCell.textContent = regNumber;

    const nameCell = document.createElement("td");
    nameCell.textContent = student.name ?? "-";

    const gradeCell = document.createElement("td");
    gradeCell.textContent = student.grade ?? "-";

    const genderCell = document.createElement("td");
    genderCell.textContent = student.gender ?? "-";

    const contactCell = document.createElement("td");
    contactCell.textContent = student.fatherNumber ?? "-";

    const actionCell = document.createElement("td");

    // ✅ FIX: flex wrapper instead of making <td> itself a flex container
    const actionWrapper = document.createElement("div");
    actionWrapper.classList.add("actionWrapper");

    // ----- View button -----
    const viewBtn = document.createElement("button");
    viewBtn.textContent = "View";
    viewBtn.classList.add("viewBtn");

    viewBtn.addEventListener("click", function () {
      alert(
        `STUDENT DETAILS\n` +
        `---------------------\n` +
        `Name: ${student.name}\n` +
        `Birth Date: ${student.birthDate}\n` +
        `Gender: ${student.gender}\n` +
        `Nationality: ${student.nationality}\n` +
        `Official Address: ${student.officialAddress}\n` +
        `Current Address: ${student.currentAddress}\n` +
        `Grade: ${student.grade}\n` +
        `Academic Year: ${student.academicYear}\n` +
        `Term: ${student.term}\n` +
        `Favourite Games: ${student.games}\n` +
        `Religion: ${student.religion}\n` +
        `---------------------\n` +
        `Father's Name: ${student.fatherName}\n` +
        `Father's Phone: ${student.fatherNumber}\n` +
        `Mother's Name: ${student.motherName}\n` +
        `Mother's Phone: ${student.motherNumber}`
      );
    });

    // ----- Delete button -----
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("deleteBtn");

    deleteBtn.addEventListener("click", function () {
      const confirmDelete = confirm(`Are you sure you want to delete ${student.name}?`);
      if (!confirmDelete) return;

      // ✅ FIX: find by identity (name + birthDate + parent number) instead of stale index
      const currentList = getStudents();
      const idx = currentList.findIndex(
        (s) =>
          s.name === student.name &&
          s.birthDate === student.birthDate &&
          s.fatherNumber === student.fatherNumber
      );

      if (idx !== -1) {
        currentList.splice(idx, 1);
        saveStudents(currentList);
        renderTable();
      }
    });

    actionWrapper.appendChild(viewBtn);
    actionWrapper.appendChild(deleteBtn);
    actionCell.appendChild(actionWrapper);

    row.appendChild(regNumberCell);
    row.appendChild(nameCell);
    row.appendChild(gradeCell);
    row.appendChild(genderCell);
    row.appendChild(contactCell);
    row.appendChild(actionCell);

    studentTableBody.appendChild(row);
  });
}

renderTable();

// --- Clear All ---
if (clearAllBtn) {
  clearAllBtn.addEventListener("click", function () {
    const confirmClear = confirm(
      "Are you sure you want to delete ALL students? This cannot be undone."
    );
    if (confirmClear) {
      localStorage.removeItem("students");
      renderTable();
    }
  });
}