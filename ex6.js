"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function firstMatch(array, predicate) {
    for (const item of array) {
        if (predicate(item)) {
            return item;
        }
    }
    return undefined;
}
const numbers = [1, 2, 3, 4, 5];
const firstEven = firstMatch(numbers, item => item % 2 === 0);
console.log(firstEven);
