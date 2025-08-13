function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}
const person = { name: "Linh", age: 19 };
const job = { title: "Students", salary: 1000 };
const result = mergeObjects(person, job);
console.log(result);