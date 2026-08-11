// 35 — Object Descriptors: writable, enumerable, configurable, freeze/seal.
// Run: node topics/35-object-descriptors.js

const obj = {};
Object.defineProperty(obj, "id", { value: 1, writable: false, enumerable: false, configurable: false });
obj.id = 999; // silently ignored — not writable
console.log("id stayed:", obj.id, "| enumerable (shows in keys)?", Object.keys(obj).includes("id"));
console.log("full descriptor:", Object.getOwnPropertyDescriptor(obj, "id"));

const frozen = Object.freeze({ a: 1 });
frozen.a = 2; frozen.b = 3; // both silently fail
console.log("Object.freeze — nothing changed:", frozen);

const sealed = Object.seal({ a: 1 });
sealed.a = 2;      // OK — existing values ARE editable
sealed.b = 3;       // ignored — can't add new props
console.log("Object.seal — editable but not extendable:", sealed);

const nonExtensible = Object.preventExtensions({ a: 1 });
nonExtensible.a = 2; // OK
nonExtensible.b = 3; // ignored
delete nonExtensible.a; // OK — can still delete
console.log("preventExtensions — editable+deletable, not addable:", nonExtensible);

console.log("Object.isFrozen:", Object.isFrozen(frozen), "| Object.isSealed:", Object.isSealed(sealed));
