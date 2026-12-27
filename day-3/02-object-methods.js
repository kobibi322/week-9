// exe 1
const person = { name:"Alice", age:30, city:"TLV" };
console.log(Object.keys(person));
console.log(Object.values(person));
console.log(Object.entries(person));

// exe 2
function mergeConfig(defaults, overrides) {
    return Object.assign({}, defaults, overrides)
}
const defaults = { theme:"light", lang:"he", timeout:5000 };
const overrides = { theme:"dark", timeout:10000 };
console.log(mergeConfig(defaults, overrides))

// exe 3
const config = {api:"https://x.com", timeout:5000 };
Object.freeze(config)
config.timeout = 9999;
console.log(config.timeout);

// exe 4
function filterNulls(obj) {
    for (let [key,value] of Object.entries(obj)){
        if(value == null) delete obj[key]
    }
    return obj
}
console.log(filterNulls({name:"Alice", age:null, city:"TLV"}))

// exe 5
function countValues(arr){
    const obj = {}
    for(let a of arr){
        obj[a] = (obj[a] || 0) + 1
    }
    return obj
}
console.log(countValues(["a","b","a","c","b","a"]))

// exe 6
function overrideTheme(config, newTheme){
    const newConfig = {...config, theme:newTheme}
    return newConfig
}
const config = { theme: "light", lang: "he", timeout: 5000 };
console.log(overrideTheme(config, "dark"))
console.log(config)

// exe 7
function inverseObject(obj){
    const newObj = {}
    for (let [key,value] of Object.entries(obj)){
        newObj[value]= key
    }
    return newObj
}
console.log(inverseObject({a:1, b:2, c:3}))

// exe 8
function indexBy(arr, key){
    const obj = {}
    for (const o of arr) {
        obj[o[key]] = o
    }
    return obj
}
console.log(indexBy([{id:1,name:"A"},{id:2,name:"B"}], "id"))

// exe 9
function safeGet(obj, key) {
    return key in obj ? obj[key]: "not found"
}
const user = { name: "Alice", age: 25 };
console.log(safeGet(user, "name"))
console.log(safeGet(user, "email"))

// exe 10
function raisePricesAbove(prices, threshold, percent){
    return Object.fromEntries(Object.entries(prices).filter((a) => a[1] > threshold).map((arr) => [arr[0], arr[1] += (arr[1] * percent / threshold)]))
}
console.log(raisePricesAbove({pen:5, computer:3000, notebook:10 }, 100, 10))
