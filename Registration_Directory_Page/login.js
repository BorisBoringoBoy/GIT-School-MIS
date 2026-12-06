const userForm = document.getElementById("userForm");

if (userForm) {
  userForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Grab all inputs
    const studentData = {
      name: document.getElementById("userName").value.trim(),
      birthDate: document.getElementById("userBirthDate").value,
      gender: document.getElementById("userGender").value,
      nationality: document.getElementById("userNationality").value.trim(),
      officialAddress: document.getElementById("userOfficialAddress").value.trim(),
      currentAddress: document.getElementById("userCurrentAddress").value.trim(),
      grade: document.getElementById("userGrade").value,
      academicYear: document.getElementById("userAcademicYear").value.trim(),
      term: document.getElementById("userTerm").value,
      games: document.getElementById("userGames").value.trim(),
      religion: document.getElementById("userReligion").value.trim(),
      fatherName: document.getElementById("userFatherName").value.trim(),
      fatherNumber: document.getElementById("userFatherNumber").value.trim(),
      motherName: document.getElementById("userMotherName").value.trim(),
      motherNumber: document.getElementById("userMotherNumber").value.trim()
    };

    // Validate all fields (belt and suspenders — HTML `required` should catch these)
    const missingFields = Object.entries(studentData)
      .filter(([, value]) => !value)
      .map(([key]) => key);

    if (missingFields.length > 0) {
      alert("Please fill in all required fields.");
      return;
    }

    const savedStudents = localStorage.getItem("students");
    const studentList = savedStudents ? JSON.parse(savedStudents) : [];

    studentList.push(studentData);
    localStorage.setItem("students", JSON.stringify(studentList));

    alert(studentData.name + " has been registered successfully!");

    userForm.reset();
    window.location.href = "./UserDataDirectory.html";
  });
}