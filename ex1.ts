function identity<T>(value: T): T {
    return value;
}
// Số
console.log(identity<number>(5)); // Output: 5
// Chuỗi
console.log(identity<string>("hello")); // Output: "hello"
// Đối tượng
console.log(identity<{ a: number }>({ a: 1 })); // Output: { a: 1 }
// Mảng
console.log(identity<number[]>([1, 2, 3])); // Output: [1, 2, 3]