class Course {
  constructor(data) {
    // Storing fields with defaults for missing values
    this._id = data.id || "Unknown ID";
    this._title = data.title || "Untitled";
    this._department = data.department || "Unknown";
    this._level = data.level || "Unknown";
    this._credits = data.credits || "Unknown";
    this._instructor = data.instructor || "Unknown";
    this._description = data.description || "No description available.";
    this._semester = data.semester || "";
  }
}