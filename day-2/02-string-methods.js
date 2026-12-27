// exe 1
const input = " ALICE@MAIL.com ";
console.log(input.trim().toLowerCase())

// exe 2
// const email = "dana@mail.com";
const noAt = "dana-mail.com";
// console.log(email.includes("@"))
console.log(noAt.includes("@"))

// exe 3
const email = "dana@mail.com";
console.log(email.slice(0, email.indexOf("@")))

// exe 4
function greet(name) {
    return `Hello ${name}!`
}
console.log(greet("Kobi"))

// exe 5
const csv = "Alice,25,Tel Aviv";
console.log(csv.split(","))

// exe 6
function censor(text) {
    return text.replaceAll("secret", "******")
}
console.log(censor("This is a big secret!"))

// exe 7
function truncate(str, maxLength) {
return (str.length <= maxLength ? str : str.slice(0, maxLength - 3) + "...")
}
console.log(truncate("Hello world", 8))
console.log(truncate("Hi", 8))
