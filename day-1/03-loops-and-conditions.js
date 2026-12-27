// exe 1
for (let i = 1; i <= 50; i++) {
    if (i % 3 == 0 && i % 9 != 0){
        console.log(i)
    }
}

// exe 2
function printTriangle(n) {
let triangle = "*"
for (let i = 1; i <= n; i++) {
    console.log(triangle)
    triangle += "*"
}
}
printTriangle(7)

// exe 3
function fizzbuzz(n) {
const result = [];
for (let i = 1; i <= n; i++) {
    if (i % 15 == 0){
        result.push("FizzBuzz")
    }
    else if (i % 3 == 0){
        result.push("Fizz")
    }
    else if (i % 5 == 0){
        result.push("Buzz")
    }
    else{
        result.push(i)
    }
}
return result;
}
console.log(fizzbuzz(15))

// exe 4
function isPrime(n) {
if (n < 2) return false;
for (let i = 2; i<= n/2; i++){
    if (n % i == 0) return false;
}
return true
}
console.log(isPrime(1))

// exe 5
function sumDigits(n) {
let sum = 0;
while (n > 0){
    sum += n % 10;
    n = Math.floor(n / 10);
}
return sum;
}
console.log(sumDigits(1234))
console.log(sumDigits(9999))