const fileInput = document.getElementById("file-input");
const errorMessage = document.getElementById("error-message");
const courseList = document.getElementById("course-list");
const courseDetails = document.getElementById("course-details");

let allCourses = [];

function readCourseFile(event) {
  const file = event.target.files[0];
  errorMessage.textContent = "";
  if (!file) {
    return;
  }
  const reader = new FileReader();
  reader.onload = function () {
    loadCourses(reader.result);
  };
  reader.onerror = function () {
    showError("Could not read the file.");
  };
  reader.readAsText(file);
}

function loadCourses(fileText) {
  let rawCourses;
  try {
    rawCourses = JSON.parse(fileText);
  } catch (error) {
    showError("Invalid JSON file format.");
    return;
  }
  if (!Array.isArray(rawCourses)) {
    showError("JSON file must contain a list of courses.");
    return;
  }
  // Keeping only entries that are objects
  allCourses = rawCourses.filter(isCourseObject).map(function (data) {
    return new Course(data);
  });
  if (allCourses.length === 0) {
    showError("No valid courses found in the file.");
    return;
  }
  displayCourses(allCourses);
}

function isCourseObject(data) {
  return data !== null && typeof data === "object";
}

function showError(message) {
  errorMessage.textContent = message;
  allCourses = [];
  displayCourses(allCourses);
}

function displayCourses(courses) {
  courseList.textContent = "";
  courses.forEach(function (course) {
    const item = document.createElement("div");
    item.className = "course-item";
    item.textContent = course.id;
    item.addEventListener("click", function () {
      showCourseDetails(course);
    });
    courseList.appendChild(item);
  });
}

function showCourseDetails(course) {
  courseDetails.textContent = course.getDetailsText();
}

fileInput.addEventListener("change", readCourseFile);