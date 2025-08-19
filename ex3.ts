function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}
// const merged = mergeObjects({ a: 1, b: 2 }, { c: 3, d: 4 });
// console.log(merged); // Output: { a: 1, b: 2, c: 3, d: 4 }
const person = { name: 'John', age: 30 };
const job = {role:"Developer"}
const mergeObjects1 = mergeObjects(person, job);
console.log(mergeObjects1);