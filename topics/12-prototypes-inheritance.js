// 12 — Prototypes & Inheritance: the prototype chain.
// Run: node topics/12-prototypes-inheritance.js

function Animal(name) { this.name = name; }
Animal.prototype.speak = function () { return `${this.name} makes a sound`; };

const dog = new Animal("Rex");
console.log("dog.speak():", dog.speak()); // found on Animal.prototype
console.log("Object.getPrototypeOf(dog) === Animal.prototype ->", Object.getPrototypeOf(dog) === Animal.prototype);

// The chain: dog -> Animal.prototype -> Object.prototype -> null
console.log("dog.hasOwnProperty('name') ->", dog.hasOwnProperty("name")); // own
console.log("dog.hasOwnProperty('speak') ->", dog.hasOwnProperty("speak")); // inherited

const arr = [1, 2, 3];
console.log("arr.hasOwnProperty('length') ->", arr.hasOwnProperty("length")); // true, own
console.log("arr.hasOwnProperty('map') ->", arr.hasOwnProperty("map")); // false, inherited from Array.prototype

// Manual prototypal inheritance (pre-class style)
function Dog(name) { Animal.call(this, name); }
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;
Dog.prototype.speak = function () { return `${this.name} barks`; };

const rex = new Dog("Rex");
console.log("rex.speak():", rex.speak());
console.log("rex instanceof Animal ->", rex instanceof Animal);
