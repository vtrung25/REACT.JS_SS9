function createObject<K extends string, V>(keys: K[], values: V[]): Record<K, V> {
    const result: Record<K, V> = {} as Record<K, V>;
    const minLength = Math.min(keys.length, values.length);
    for (let i = 0; i < minLength; i++) {
        result[keys[i] as K] = values[i];
    }
    return result;
}
const keys = ["name", "age", "city"];
const values = ["Alice", 30, "New York"];
const obj = createObject(keys, values);
console.log(obj); // Output: { name: "Alice", age: 30, city: "New York" }

const keys2 = ["a", "b"];
const values2 = [1, 2, 3];
const obj2 = createObject(keys2, values2);
console.log(obj2); // Output: { a: 1, b: 2 }

const keys3 = ["x", "y", "z"];
const values3 = [true];
const obj3 = createObject(keys3, values3);
console.log(obj3); // Output: { x: true }