function wrapInArray<T>(value: T): T[] {
    return [value];
}
console.log(wrapInArray(5)); // Output: [5]
console.log(wrapInArray("hello")); // Output: ["hello"]
console.log(wrapInArray({ a: 1 })); // Output: [{ a: 1 }]