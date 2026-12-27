// exe 1
const fruits = ["apple", "banana", "grape"];
fruits.forEach((fruit) => console.log(fruit))

// exe 2
const nums = [1, 2, 3, 4];
const newNums = nums.map((num) => num*3)
console.log(newNums)

// exe 3
const nums = [1, 2, 3, 4, 5, 6, 7, 8];
const newNums = nums.filter((num) => num%2 === 0)
console.log(newNums)

// exe 4
const prices = [20, 15, 30, 10];
const total = prices.reduce((acc, price) => acc + price, 0)
console.log(total)

// exe 5
const users = [
{ name: "Dana", age: 15 },
{ name: "Avi", age: 20 },
{ name: "Ron", age: 25 },
];
const user = users.find((user) => user.age >=18)
const index = users.findIndex((user) => user.age >=18)
console.log(user)
console.log(index)

// exe 6
const products = [
{ name: "pencil", price: 5 },
{ name: "pc", price: 3000 },
{ name: "note book", price: 10 },
];
const newProducts = products.filter((product) => product.price < 100).map((product) => product.name)
console.log(newProducts)

// exe 7
const orders = [
{ total: 100, status: "done" },
{ total: 50, status: "pending" },
{ total: 200, status: "done" },
];
const sum = orders.filter((order) => order.status === "done").reduce((acc, order) => acc + order.total, 0)
console.log(sum)

// exe 8 
function countWords(sentences) {
    const arr = sentences.map((words) => words.split(" ").length)
    const sum = arr.reduce((acc, a) => acc + a, 0)
    return sum
}
console.log(countWords(["Hello world", "What happening today"]))
