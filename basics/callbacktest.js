//callback: passing the function as a parameter to another function:
//passing the function name to another function as a parameter:
//call a function by passing the another function name:

//4 arrow or anonymous functions:
let sum = (a, b) => a + b;
let sub = (a, b) => a - b;
let div = (a, b) => b / a;
let mul = (a, b) => a * b;

//calculator function
function calculator(callback, a, b) {
  //callback = sum
  return callback(a, b);
}

//calling the function
let s1 = calculator(sum, 10, 20); //call by function and values
//sum = (a, b) => a + b;
console.log(s1); //30
s1 = calculator(mul, 10, 20);
console.log(s1); //200

console.log('============');

let addition = function (a, b) {
  return a + b;
};
let subtraction = function (a, b) {
  return a - b;
};
let division = function (a, b) {
  return b / a;
};
let multiplication = function (a, b) {
  return a * b;
};

//actual function which will be exposed to user:
function performCalculator(a, b, functionName) {
  console.log('perform some calculations here...' + functionName.name);
  //perform some calculations here...function(a, b){
  // return a + b;
  return functionName(a, b);
}

//user is calling:
let res = performCalculator(10, 30, addition);
console.log(res);

//cn we use callback function with named functions? Yes.
function summing(a, b) {
  return a + b;
}
function calc(funcName, a, b) {
  return funcName(a, b);
}
let t1 = calc(summing, 10, 30);
console.log(t1); //40

//design a function: never create any arrow/anonymous function body while designing the function:
function doSomething(funcName, url) {
  console.log(`entering the url ${url}`); //entering the url https://www.google.com
  funcName(); //hello app
}

//caller: call this function now:
//call by passing callback function body and url value:
doSomething(() => {
  console.log('hello app');
}, 'https://www.google.com');

//function defined using arrow function:
const performOperation = (a, b, operation) => {
  return operation(a, b);
};

const results1 = performOperation(4, 2, (x, y) => x * y);
console.log(results1);
