// Dummy user database that we are allowing for now is this
const students = { "palak": "SF24CE279", "riya": "SF24CE280" };
const counselors = { "counselor1": "pass123", "counselor2": "pass456" };

function showForm(type) {
  const studentForm = document.getElementById("student-form");
  const counselorForm = document.getElementById("counselor-form");
  const studentTab = document.getElementById("student-tab");
  const counselorTab = document.getElementById("counselor-tab");

  if (type === "student") {
    studentForm.classList.remove("hidden");
    counselorForm.classList.add("hidden");
    studentTab.classList.add("active");
    counselorTab.classList.remove("active");
  } else {
    counselorForm.classList.remove("hidden");
    studentForm.classList.add("hidden");
    counselorTab.classList.add("active");
    studentTab.classList.remove("active");
  }
}

function studentLogin() {
  const user = document.getElementById("student-username").value.trim();
  const pass = document.getElementById("student-password").value.trim();
  const msg = document.getElementById("student-msg");

  if (students[user] && students[user] === pass) {
    msg.style.color = "green";
    msg.textContent = "Login successful! Redirecting in a second or so...";
    setTimeout(() => window.location.href = "dashboard.html", 1000);
  } else {
    msg.style.color = "red";
    msg.textContent = "Invalid student username or password.Please check";
  }
}

function counselorLogin() {
  const user = document.getElementById("counselor-username").value.trim();
  const pass = document.getElementById("counselor-password").value.trim();
  const msg = document.getElementById("counselor-msg");

  if (counselors[user] && counselors[user] === pass) {
    msg.style.color = "green";
    msg.textContent = "Login successful! Redirecting...";
    setTimeout(() => window.location.href = "dashboard.html", 1000);
  } else {
    msg.style.color = "red";
    msg.textContent = "Invalid counselor username or password.";
  }
}
