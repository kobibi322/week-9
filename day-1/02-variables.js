// exe 1
const name = "Alice";
const score = 95;
const active = true;
const nothing = null;
let missing;
console.log(typeof name, typeof score, typeof active, typeof nothing, typeof nothing);

// exe 2
const price = 10;
price = 20; // אסור
let discount = 5;
discount = 8; // מותר

// exe 3
5 === "5"; // false
5 == "5"; // true
null === undefined; // false
null == undefined; // true

// exe 4
"5" + 1; // "51"
"5" - 1; // 4
"5" + 1 + 1; // "511"
1 + 1 + "5"; // "25"

// exe 5
function safeDivide(a, b) {
Number(a, b);
if (b === 0){
return "שגיאה";
}
else{
return a/b;
}
}
console.log(safeDivide("10","2"));
console.log(safeDivide("10",0));