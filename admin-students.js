const ADMIN_PASSWORD = "1234"; // ← غيّرها

function verifyAdmin() {
    const input = document.getElementById("adminPassInput").value;
    const error = document.getElementById("authError");

    if (input === ADMIN_PASSWORD) {
        document.getElementById("adminAuthModal").style.display = "none";
        document.getElementById("adminPageContent").style.display = "block";
        loadStudents();
    } else {
        error.textContent = "كلمة المرور غير صحيحة";
    }
}

/* ======= منطق إدارة الطلاب ======= */

const studentsBox = document.getElementById("studentsBox");

function loadStudents() {
    studentsBox.innerHTML = "";
    const students = JSON.parse(localStorage.getItem("students")) || [];
    students.forEach(createStudentCard);
}

function createStudentCard(student) {
    const div = document.createElement("div");
    div.className = "student-card";

    div.innerHTML = `
        <h4>${student.name}</h4>
        <p>المستوى: ${student.level}</p>
        <p>الأجزاء المحفوظة: ${student.parts} / 30</p>
        <p>الحصص المتبقية: ${student.sessions}</p>
        <button class="delete-student" onclick="deleteStudent(${student.id})">حذف</button>
    `;

    studentsBox.appendChild(div);
}

function addStudent() {
    const name = studentName.value.trim();
    const level = studentLevel.value.trim();
    const parts = studentParts.value;
    const sessions = studentSessions.value;

    if (!name || !level || !parts || !sessions) {
        alert("أدخل جميع البيانات");
        return;
    }

    const students = JSON.parse(localStorage.getItem("students")) || [];

    students.push({
        id: Date.now(),
        name,
        level,
        parts,
        sessions
    });

    localStorage.setItem("students", JSON.stringify(students));
    studentName.value = studentLevel.value = studentSessions.value = "";
    studentParts.value = "";

    loadStudents();
}

function deleteStudent(id) {
    if (!confirm("هل تريد حذف الطالب؟")) return;
    let students = JSON.parse(localStorage.getItem("students")) || [];
    students = students.filter(s => s.id !== id);
    localStorage.setItem("students", JSON.stringify(students));
    loadStudents();
}
