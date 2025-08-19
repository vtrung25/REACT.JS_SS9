"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function identity(value) {
    return value;
}
// Số
console.log(identity(5)); // Output: 5
// Chuỗi
console.log(identity("hello")); // Output: "hello"
// Đối tượng
console.log(identity({ a: 1 })); // Output: { a: 1 }
// Mảng
console.log(identity([1, 2, 3])); // Output: [1, 2, 3]
