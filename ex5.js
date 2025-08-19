"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class DataStore {
    data = [];
    add(item) {
        this.data.push(item);
    }
    getAll() {
        return this.data;
    }
    remove(index) {
        if (index >= 0 && index < this.data.length) {
            this.data.splice(index, 1);
        }
    }
}
const numberStore = new DataStore();
numberStore.add(1);
numberStore.add(2);
numberStore.add(3);
console.log(numberStore.getAll());
numberStore.remove(1);
console.log(numberStore.getAll());
const personStore = new DataStore();
personStore.add({ name: "John", age: 30 });
personStore.add({ name: "Alice", age: 25 });
console.log(personStore.getAll());
personStore.remove(0);
console.log(personStore.getAll());
