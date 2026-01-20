// In the same we can't reassign the values of const variable but we can reassign the values of objects
const obj = { name : "Ganesh", age : 25 };
obj.name = "Harish";

// this is possible and the values get changed but same we can't change the values like below 
// const obj1 = "Ganesh";
// obj1 = "Harish"; this is not allowed

// Outcomes 
/*
    Difference between the let and const? let is block scoped and const is immutable.
    Why is var dangerous? var is dangerous cause the values can be reassignable
    What is block scope? Block scope means the values assinged inside the block can not be accessable outside the block
    Can a const object values change? Yes the values of const object is immutable meaning the reference stays but the values only changed
*/