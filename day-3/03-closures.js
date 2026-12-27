// exe 1
function makeCounter() {
  let count = 0;
  return {
    inc() {
      count += 1;
    },
    get() {
      return count;
    },
  };
}
const c = makeCounter();
c.inc(); c.inc(); c.inc();
console.log(c.get());

// exe 2
function makeAdder(x) {
  return function (y) {
    return x + y;
  };
}
const add5 = makeAdder(5);
console.log(add5(3));
console.log(add5(10));

// exe 3
function createGreeter(greeting) {
  return function (name) {
    return `${greeting}, ${name}!`;
  };
}
const hi = createGreeter("Hello");
console.log(hi("Dan"));

// exe 4
function bankAccount(initialBalance){
    let balance = initialBalance
    function deposit(amount){return balance += amount}
    function withdraw(amount){return balance < amount ?  "low balance": balance -= amount}
    function getBalance(){return balance}
    return {deposit, withdraw, getBalance}
}
const acc = bankAccount(100);
console.log(acc.deposit(50))
console.log(acc.withdraw(30))
console.log(acc.withdraw(200))
console.log(acc.getBalance())

// exe 5
function makeTimer(){
    let startTime = null
    return { 
        start(){
            startTime = performance.now()
        },
        stop(){
            const stopTime = performance.now() - startTime;
            startTime = null
            return stopTime
        }
}}
const t = makeTimer();
t.start();
console.log(t.stop());

// exe 6
function createRateLimiter(maxCalls, windowMs) {
  let counter = 0
  let now = performance.now();
  return function () {
    let start = performance.now();
    if (start - now >= windowMs) {counter = 0; now = start;}
    if (counter >= maxCalls) {return `Rate limit exceeded ${start - now}`;}
    counter ++;
    return `OK ${start - now}`;
  };
}
const lim = createRateLimiter(3, 10);
console.log(lim());
console.log(lim());
console.log(lim());
console.log(lim());

// exe 7
function memoize(fn) {
  const cache = {};
  return function (n) {    
    if (n in cache) return cache[n]
    const result = fn(n);
    cache[n] = result;
    return result;
  };
}
let calls = 0;
const slowSquare = memoize((n) => { calls++; return n * n; });
console.log(slowSquare(5), calls);
console.log(slowSquare(5), calls);
console.log(slowSquare(6), calls);
