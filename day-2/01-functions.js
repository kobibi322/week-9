// exe 1
// 1. Function declaration:
function square(n) {return n * n};
// 2. Function expression:
const square2 = function(n) {return n * n};
// 3. Arrow function:
const square3 = n => n * n;
console.log(square(2))
console.log(square2(2))
console.log(square3(2))

// exe 2
function greet(name = "Guest") {
    return "Hello, " + name
}
console.log(greet())
console.log(greet("Kobi"))

// exe 3
function calcArea(w, h) {
    return w * h;
}
console.log(calcArea(3, 4));

// exe 4 
function abs(n) {
if (n < 0) {return -n}
return n;
}
const absArrow = n => (n < 0 ? -n : n);
console.log(abs(3));
console.log(absArrow(-4));

// exe 5
let count = 10;
function addFive() {
let result = count + 5;
return result;
}
console.log(addFive()); // 15
if (true) {
let secret = 99;
console.log(secret); // 99
}
console.log(secret); // ReferenceError: secret is not defined

// exe 6
console.log(hoistedFn()); // works!
function hoistedFn() { return "works!"; }
console.log(notHoistedFn()); // ReferenceError: Cannot access 'notHoistedFn' before initialization
const notHoistedFn = function() { return "works too"; };