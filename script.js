const fileInput = document.getElementById("file-input");
const errorMessage = document.getElementById("error-message");
const courseList = document.getElementById("course-list");
const courseDetails = document.getElementById("course-details");
const departmentFilter = document.getElementById("department-filter");
const levelFilter = document.getElementById("level-filter");
const creditsFilter = document.getElementById("credits-filter");
const instructorFilter = document.getElementById("instructor-filter");
const sortSelect = document.getElementById("sort-select");

const SEASONS = ["Winter", "Spring", "Summer", "Fall"];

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
  populateFilters(allCourses);
  updateCourseList();
}

function isCourseObject(data) {
  return data !== null && typeof data === "object" && !Array.isArray(data);
}

function showError(message) {
  errorMessage.textContent = message;
  allCourses = [];
  populateFilters(allCourses);
  updateCourseList();
}

function getUniqueValues(courses, propertyName) {
  const values = courses.map(function (course) {
    return String(course[propertyName]);
  });
  return Array.from(new Set(values));
}

function addOption(select, value) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = value;
  select.appendChild(option);
}

function populateDropdown(select, values) {
  select.textContent = "";
  addOption(select, "All");
  values.forEach(function (value) {
    addOption(select, value);
  });
}

function populateFilters(courses) {
  populateDropdown(departmentFilter, getUniqueValues(courses, "department"));
  populateDropdown(levelFilter, getUniqueValues(courses, "level"));
  populateDropdown(creditsFilter, getUniqueValues(courses, "credits"));
  populateDropdown(instructorFilter, getUniqueValues(courses, "instructor"));
}

function matchesSelection(courseValue, selectedValue) {
  return selectedValue === "All" || String(courseValue) === selectedValue;
}

function matchesFilters(course) {
  return (
    matchesSelection(course.department, departmentFilter.value) &&
    matchesSelection(course.level, levelFilter.value) &&
    matchesSelection(course.credits, creditsFilter.value) &&
    matchesSelection(course.instructor, instructorFilter.value)
  );
}

function compareText(textA, textB) {
  const lowerA = textA.toLowerCase();
  const lowerB = textB.toLowerCase();
  if (lowerA < lowerB) {
    return -1;
  }
  if (lowerA > lowerB) {
    return 1;
  }
  return 0;
}

function getSemesterValue(semester) {
  const parts = String(semester).split(" ");
  const seasonIndex = SEASONS.indexOf(parts[0]);
  const year = Number(parts[1]);
  if (parts.length !== 2 || seasonIndex === -1 || isNaN(year)) {
    return null;
  }
  return year * SEASONS.length + seasonIndex;
}

function compareSemesters(courseA, courseB, direction) {
  const valueA = getSemesterValue(courseA.semester);
  const valueB = getSemesterValue(courseB.semester);
  // Keeping missing semesters at the end for both directions
  if (valueA === null && valueB === null) {
    return 0;
  }
  if (valueA === null) {
    return 1;
  }
  if (valueB === null) {
    return -1;
  }
  return (valueA - valueB) * direction;
}

function compareCourses(courseA, courseB, field, direction) {
  if (field === "semester") {
    return compareSemesters(courseA, courseB, direction);
  }
  return compareText(String(courseA[field]), String(courseB[field])) * direction;
}

function sortCourses(courses, sortOption) {
  if (sortOption === "none") {
    return courses;
  }
  const parts = sortOption.split("-");
  const field = parts[0];
  const direction = parts[1] === "desc" ? -1 : 1;
  return courses.sort(function (courseA, courseB) {
    return compareCourses(courseA, courseB, field, direction);
  });
}

function updateCourseList() {
  // Sorting the filtered copy so allCourses keeps its original order
  const filteredCourses = allCourses.filter(matchesFilters);
  const sortedCourses = sortCourses(filteredCourses, sortSelect.value);
  displayCourses(sortedCourses);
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
departmentFilter.addEventListener("change", updateCourseList);
levelFilter.addEventListener("change", updateCourseList);
creditsFilter.addEventListener("change", updateCourseList);
instructorFilter.addEventListener("change", updateCourseList);
sortSelect.addEventListener("change", updateCourseList);