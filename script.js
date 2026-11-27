const fileInput = document.getElementById("file-input");
const errorMessage = document.getElementById("error-message");
const courseList = document.getElementById("course-list");
const courseDetails = document.getElementById("course-details");

let allCourses = [];

function readCourseFile(event) {
  const file = event.target.files[0];
  const reader = new FileReader();
  reader.onload = function () {
    loadCourses(reader.result);
  };
  reader.readAsText(file);
}

function loadCourses(fileText) {
  const rawCourses = JSON.parse(fileText);
  allCourses = rawCourses.map(function (data) {
    return new Course(data);
  });
  displayCourses(allCourses);
}

function displayCourses(courses) {
  courseList.textContent = "";
  courses.forEach(function (course) {
    const item = document.createElement("div");
    item.className = "course-item";
    item.textContent = course.id;
    courseList.appendChild(item);
  });
}

fileInput.addEventListener("change", readCourseFile);