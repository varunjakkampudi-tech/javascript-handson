// 13 — Classes & OOP: ES6 class sugar, extends/super, private fields, statics.
// Run: node topics/13-classes-oop.js

class Animal {
  constructor(name) { this.name = name; }
  speak() { return `${this.name} makes a sound`; }
}

class Dog extends Animal {
  #secret = 42; // truly private field
  speak() { return `${this.name} barks (super says: "${super.speak()}")`; }
  static create(name) { return new Dog(name); } // factory static method
  revealSecret() { return this.#secret; }
}

const rex = Dog.create("Rex");
console.log(rex.speak());
console.log("private field via method:", rex.revealSecret());
// rex.#secret would be a SyntaxError outside the class body — private fields
// are truly inaccessible from anywhere except the class's own methods.

console.log("rex instanceof Dog ->", rex instanceof Dog);
console.log("rex instanceof Animal ->", rex instanceof Animal);

// Getters/setters + static properties in a class
class Circle {
  static PI = 3.14159;
  constructor(r) { this.r = r; }
  get area() { return Circle.PI * this.r ** 2; }
}
const c = new Circle(3);
console.log("circle area:", c.area.toFixed(2));
