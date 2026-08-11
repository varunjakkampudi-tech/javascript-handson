// 40 — Applied Prototypal Inheritance: a 3-level chain (Person -> Employee ->
// Manager) built with constructor functions, Object.create, and .call() to
// delegate up the chain — the pre-ES6 way `class ... extends` is desugared to.
// Run: node topics/40-multilevel-inheritance-project.js

function Person(name, age) {
  this.name = name;
  this.age = age;
}

Person.prototype.getDetails = function () {
  return { name: this.name, age: this.age };
};

function Employee(name, age, hra, da, basicSalary) {
  Person.call(this, name, age);
  this.hra = hra;
  this.da = da;
  this.basicSalary = basicSalary;
}
Employee.prototype = Object.create(Person.prototype);
Employee.prototype.constructor = Employee;

Employee.prototype.getDetails = function () {
  const personDetails = Person.prototype.getDetails.call(this);
  return { ...personDetails, hra: this.hra, da: this.da, basicSalary: this.basicSalary };
};

Employee.prototype.calculateSalary = function () {
  return this.basicSalary + this.hra + this.da;
};

function Manager(name, age, hra, da, basicSalary) {
  Employee.call(this, name, age, hra, da, basicSalary);
}
Manager.prototype = Object.create(Employee.prototype);
Manager.prototype.constructor = Manager;

Manager.prototype.getDetails = function () {
  const employeeDetails = Employee.prototype.getDetails.call(this);
  return { ...employeeDetails, salary: this.calculateSalary(), promotionEligible: this.isPromotionEligible() };
};

Manager.prototype.isPromotionEligible = function () {
  return this.age > 30 && this.calculateSalary() > 50000;
};

const employee = new Employee("Priya", 28, 8000, 4000, 30000);
const manager = new Manager("Rahul", 35, 15000, 8000, 40000);

console.log("employee details:", employee.getDetails());
console.log("manager details:", manager.getDetails());

console.log("manager instanceof Manager ->", manager instanceof Manager);
console.log("manager instanceof Employee ->", manager instanceof Employee);
console.log("manager instanceof Person ->", manager instanceof Person);
console.log("employee instanceof Manager ->", employee instanceof Manager);

// Methods live once on the prototype, shared by every instance — not copied per object.
console.log("shared calculateSalary method ->", employee.calculateSalary === manager.calculateSalary);

// Extending a built-in prototype works the same way, but is a code smell in
// production (global side effects, clashes with future spec additions) —
// prefer a plain helper function instead:
function sum(numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
console.log("sum via helper function:", sum([1, 2, 3, 4, 5]));
