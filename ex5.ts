class DataStore<T> {
    private data: T[] = [];


    add(item: T): void {
        this.data.push(item);
    }


    getAll(): T[] {
        return this.data;
    }


    remove(index: number): void {
        if (index >= 0 && index < this.data.length) {
            this.data.splice(index, 1);
        }
    }
}
const numberStore = new DataStore<number>();
numberStore.add(1);
numberStore.add(2);
numberStore.add(3);
console.log(numberStore.getAll()); 
numberStore.remove(1);
console.log(numberStore.getAll()); 


const personStore = new DataStore<{ name: string, age: number }>();
personStore.add({ name: "John", age: 30 });
personStore.add({ name: "Alice", age: 25 });
console.log(personStore.getAll()); 
personStore.remove(0);
console.log(personStore.getAll());