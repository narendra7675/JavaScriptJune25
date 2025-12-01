//8 falsy values in js:
//false
//0
//-0
//0n - BigInt
//"", '' - empty string
//null
//undefined
//NaN
//other than above falsy, everything becomes truthy.
if (false) {
  //false
  console.log('bye');
} else {
  console.log('hi'); //hi
}

if (0) {
  //false
  console.log('bye');
} else {
  console.log('hi'); //hi
}

if (-0) {
  //false
  console.log('bye');
} else {
  console.log('hi'); //hi
}

if (null) {
  //false
  console.log('bye');
} else {
  console.log('hi'); //hi
}

if (NaN) {
  //false
  console.log('bye');
} else {
  console.log('hi'); //hi
}

console.log('====truthy=====');

if (5) {
  console.log('hello');
}
if ('narendra') {
  console.log('narendra'); //narendra
}
// // if(narendra){//error
// //     console.log('narendra');//ReferenceError: narendra is not defined
// }
if ('0') {
  //true
  //this zero is string
  console.log('hello'); //hello
}
if ('false') {
  //true
  //false is mention in single quote, it act as string.
  console.log('hi'); //hi
}

if ([]) {
  console.log('hello');
}
if (' ') {
  console.log('black string, not empty string');
}

let a = 0.0;
let b = 0.0;
console.log(a / b); //NaN

if (Infinity) {
  console.log('hello'); //hello
}
console.log(9 / 0); //Infinity

console.log('===');

if (function () {}) {
  //true
  console.log('hello'); //hello
}

if (new Date()) {
  //true
  console.log('hi');
} else {
  console.log('bye');
}

if (' ') {
  //true
  console.log('hello blank string, not empty string');
}

if (1.1) {
  //true
  console.log('hello 1.1');
}

let browser = 'chrome';
if (browser) {
  //true
  console.log('pass');
} else {
  console.log('fail');
}
