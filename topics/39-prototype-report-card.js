// 39 — Applied Prototype Pattern: a student report-card built with constructor
// functions + Function.prototype (no classes), including validation and grading.
// Run: node topics/39-prototype-report-card.js

class MarksValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "MarksValidationError";
  }
}

function Student(name, rollNumber, marks) {
  this.studentName = name;
  this.rollNumber = rollNumber;
  this.marks = marks; // { maths, science, english }
}

Student.prototype.validateMarks = function (value) {
  if (typeof value !== "number" || Number.isNaN(value) || value < 0 || value > 100) {
    throw new MarksValidationError(`Invalid marks "${value}" — must be a number between 0 and 100.`);
  }
};

Student.prototype.calculateSummary = function () {
  const subjects = Object.values(this.marks);
  subjects.forEach((mark) => this.validateMarks(mark));

  const totalMarks = subjects.reduce((sum, mark) => sum + mark, 0);
  const averageMarks = totalMarks / subjects.length;
  const percentage = (totalMarks / (subjects.length * 100)) * 100;

  return { totalMarks, averageMarks, percentage };
};

Student.prototype.calculateGrade = function (averageMarks) {
  if (averageMarks >= 90) return "A+";
  if (averageMarks >= 80) return "A";
  if (averageMarks >= 70) return "B";
  if (averageMarks >= 60) return "C";
  if (averageMarks >= 50) return "D";
  return "F";
};

Student.prototype.calculatePassFail = function () {
  return Object.values(this.marks).every((mark) => mark >= 35) ? "Pass" : "Fail";
};

Student.prototype.isScholarshipEligible = function (percentage) {
  return this.calculatePassFail() === "Pass" && percentage >= 90;
};

Student.prototype.getReportCard = function () {
  const { totalMarks, averageMarks, percentage } = this.calculateSummary();
  return {
    studentName: this.studentName,
    rollNumber: this.rollNumber,
    marks: this.marks,
    totalMarks,
    averageMarks,
    percentage,
    grade: this.calculateGrade(averageMarks),
    passFail: this.calculatePassFail(),
    scholarshipEligible: this.isScholarshipEligible(percentage),
  };
};

const topper = new Student("Aria", "R101", { maths: 95, science: 92, english: 90 });
console.log("report card:", topper.getReportCard());

const average = new Student("Kai", "R102", { maths: 60, science: 55, english: 70 });
console.log("report card:", average.getReportCard());

try {
  const invalid = new Student("Zed", "R103", { maths: 120, science: 50, english: 40 });
  invalid.getReportCard();
} catch (error) {
  console.log("validation caught:", error.name, "-", error.message);
}
