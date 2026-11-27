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

  get id() { return this._id; }
  get title() { return this._title; }
  get department() { return this._department; }
  get level() { return this._level; }
  get credits() { return this._credits; }
  get instructor() { return this._instructor; }
  get description() { return this._description; }
  get semester() { return this._semester; }

  getDetailsText() {
    return `${this.id}
Title: ${this.title}
Department: ${this.department}
Level: ${this.level}
Credits: ${this.credits}
Instructor: ${this.instructor}
Semester: ${this.semester || "Unknown"}

${this.description}`;
  }
}