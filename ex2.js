"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function wrapInArray(value) {
    return [value];
}
console.log(wrapInArray(5)); // Output: [5]
console.log(wrapInArray("hello")); // Output: ["hello"]
console.log(wrapInArray({ a: 1 })); // Output: [{ a: 1 }]
