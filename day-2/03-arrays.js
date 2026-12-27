// exe 1
const colors = ["red", "green", "blue"];
console.log(colors[0])
console.log(colors[colors.length - 1])
console.log(colors.length)

// exe 2
const arr = ["A", "B"];
arr.push("C")
console.log(arr)
arr.pop()
console.log(arr)

// exe 3
const arr2 = ["B", "C"];
arr2.unshift("A")
console.log(arr2)
arr2.shift()
console.log(arr2)

// exe 4
const nums = [10, 20, 30, 40, 50];
console.log(nums.slice(nums.length/2-1,nums.length/2+1))
console.log(nums)

// exe 5
const letters = ["a", "b", "c", "d", "f"];
console.log(letters.splice(letters.length/2-1, 2))
console.log(letters)

// exe 6
const nums = [5, 10, 15, 10, 20];
console.log(nums.indexOf(10))
console.log(nums.includes(100))
console.log(nums.lastIndexOf(10))

// exe 7
function addItem(list, item) {
    if (list.includes(item)){
        return list
    }
    else {
        list.push(item)
        return list
    }
}
console.log(addItem(["milk", "eggs"], "bread"))
console.log(addItem(["milk", "eggs"], "milk"))

// exe 8
function insertAt(arr, index, value){
    arr.splice(index, 0, value)
    return arr
}
console.log(insertAt([1, 2, 4, 5], 2, 3))