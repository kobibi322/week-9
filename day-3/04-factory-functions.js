// exe 1
function makeCounter(start = 0){
    let count = start
    return{
        increment() {count ++},
        decrement() {count --},
        reset(){count = start},
        value(){return count}
    }
}
const c = makeCounter(5);
c.increment();
c.increment();
console.log(c.value());
c.reset();
console.log(c.value());
console.log(c.count);

// exe 2
function makeStack() {
    const stack = []
    return{
        push(item){stack.push(item)},
        pop(){return stack.pop()},
        peek(){
            p = stack.pop()
            stack.push(p)
            return p
        },
        size(){return stack.length}
    }
}
const stack = makeStack();
stack.push(1); stack.push(2); stack.push(3);
console.log(stack.peek());
console.log(stack.pop());
console.log(stack.size());

// exe 3
function makeLogger(prefix) {
    const arr = []
    function str(prefix, msg){return `[${prefix}] ${msg}`}
    return{
        log(msg){console.log(str(prefix, msg)); arr.push(str(prefix, msg));},
        warn(msg){console.log(str(prefix, msg)); arr.push(str(prefix, msg));},
        error(msg){console.log(str(prefix, msg)); arr.push(str(prefix, msg));},
        history(msg){return arr}
    }
}
const logger = makeLogger('App');
logger.log('started');
logger.warn('slow');
console.log(logger.history());

// exe bonus
function makeTrackedCounter(name, start = 0) {
    let count = start
    function str (name, count) {return`[${name}] count: ${count}`}
    return{
        increment() {count ++; console.log(str(name, count))},
        decrement() {count --; console.log(str(name, count))},
        reset(){count = start},
        value(){return count}
    }
}
const tc = makeTrackedCounter("score", 0);
tc.increment();
tc.increment();
