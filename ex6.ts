function firstMatch<T>(array: T[], predicate: (item: T) => boolean): T | undefined {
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
 


