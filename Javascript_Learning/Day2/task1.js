// Day 2 learning of JS
// Variables in JS
console.log("In this task we will learn the concept of variables in JS");
console.log("Variable is container to store the data");
a = 10;
b = "Ganesh";
console.log("Here the a and b are variables that holds the data values with respective assigned we can see below");
console.log("a = ", a, " b = ", b);
console.log("here the a is variable and the value 10 is value/data stored")

// We have the variable decalration where we can make use of var, let and const
// Where var is old way but imp to know var can we reassigned 
// var a = 10;
// var a = 20; allowed

// let is morden and can be block scoped and can not be reassigned and the values can be updated
// let a = 10;
// let a = 20; not allowed
// a = 20; is allowed

// const is morden and safest can not be reassigned and cannot be changed 
// const country = "India";
// country = "USA"; not allowed

var a = 10;
// var a = 20; allowed

let b = 10;
// let b = 20; Not allowed
// b = 30; this is okay and just updates the value

const country = "India";
// country = "USA"; not allowed

// The let is block scoped 
let a = 10;
{
    let b = 30;
    console.log(b);
}
console.log("We can access the a here a = ", a, " But same we can't access b here");

