interface User {
    id: number;
    name: string;
    email: string;
    age?: number;
}

function updateUser<T extends Partial<Pick<User, 'name' | 'email' | 'age'>>>(user: User, updates: T): User | string {
    // Kiểm tra nếu updates chứa id
    if ('id' in updates) {
        return "Id cannot be changed";
    }

    // Tạo object mới bằng cách sao chép user và áp dụng updates
    return { ...user, ...updates };
}
const user: User = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
};

// Cập nhật name
const updates1 = { name: "Alice Johnson" };
console.log(updateUser(user, updates1));
// Output: { id: 1, name: "Alice Johnson", email: "alice@example.com" }

// Cập nhật email và age
const updates2 = { email: "alice.johnson@example.com", age: 25 };
console.log(updateUser(user, updates2));
// Output: { id: 1, name: "Alice", email: "alice.johnson@example.com", age: 25 }

// Thử cập nhật id (lỗi)
const updates3 = { id: 2, name: "Alice Johnson" };
console.log(updateUser(user, updates3));


// Kiểm tra user gốc không bị thay đổi
console.log(user);