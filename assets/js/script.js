const addBtn = document.getElementById("addbtn");
const clrBtn = document.getElementById("clrbtn");
const form = document.getElementById("studentForm");
const tableBody = document.getElementById("tableBody");
const noData = document.getElementById("noData");

function clearData() {
  stu_name.value = "";
  stu_grid.value = "";
  stu_age.value = "";
  stu_course.value = "";
  document.querySelectorAll('input[name="gender"]').forEach(r => r.checked = false);
}

class Student {
  constructor(name, grid, age, course, gender) {
    this.name = name;
    this.grid = grid;
    this.age = age;
    this.course = course;
    this.gender = gender;
  }
}

class StudentManagment {
  constructor() {
    this.Students = [];
    this.editIdx = -1;
  }

  addOrUpdateStudent(e) {
    e.preventDefault();

    const name = stu_name.value.trim();
    const grid = stu_grid.value.trim();
    const age = Number(stu_age.value);
    const course = stu_course.value;
    const genderEl = document.querySelector('input[name="gender"]:checked');

    if (!name || !grid || !age || !course || !genderEl) {
      Swal.fire("Error", "Please fill all fields", "error");
      return;
    }

    if (age < 5 || age > 45) {
      Swal.fire(
        "Invalid Age",
        "Age must be between 5 and 45 years",
        "warning"
      );
      return;
    }

    const student = new Student(name, grid, age, course, genderEl.value);

    if (this.editIdx === -1) {
      this.Students.push(student);
      Swal.fire("Success", "Student Added", "success");
    } else {
      this.Students[this.editIdx] = student;
      Swal.fire("Updated", "Student Updated", "success");
    }

    this.editIdx = -1;
    addBtn.innerText = "Add Student";
    clearData();
    this.showStudent();
  }

  showStudent() {
    tableBody.innerHTML = "";
    noData.style.display = this.Students.length ? "none" : "block";

    this.Students.forEach((s, i) => {
      tableBody.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${s.name}</td>
        <td>${s.grid}</td>
        <td>${s.age}</td>
        <td>${this.getCourse(s.course)}</td>
        <td>${s.gender}</td>
        <td>
          <button onclick="stuManagment.deleteStudent(${i})"><i class="ri-delete-bin-line"></i></button>
          <button onclick="stuManagment.editStudent(${i})"><i class="ri-edit-line"></i></button>
        </td>
      </tr>`;
    });
  }

  deleteStudent(i) {
    this.Students.splice(i, 1);
    this.showStudent();
  }

  editStudent(i) {
    this.editIdx = i;
    const s = this.Students[i];

    stu_name.value = s.name;
    stu_grid.value = s.grid;
    stu_age.value = s.age;
    stu_course.value = s.course;
    document.querySelector(`input[value="${s.gender}"]`).checked = true;

    addBtn.innerText = "Update";
  }

  getCourse(c) {
    return c === "1" ? "Full Stack" : c === "2" ? "UI / UX" : "AI / ML";
  }
}

const stuManagment = new StudentManagment();
form.addEventListener("submit", e => stuManagment.addOrUpdateStudent(e));
clrBtn.addEventListener("click", e => { e.preventDefault(); clearData(); });
