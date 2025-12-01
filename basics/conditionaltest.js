console.log(10 == 10);

let a = 10;
let b = 20;
if (a > b) {
  console.log('pass');
} else {
  console.log('fail'); //fail
}

if (true) {
  console.log('Hello!');
} else {
  console.log('Bye!'); //unreachable code or dead code
}

let isElementDisplayed = true;
if (isElementDisplayed) {
  console.log('click on the element');
} else {
  console.log('wait for the element');
}

//compare: == vs ===
//==: loose equality: value
//===: strict equality: value + dataType

let n1 = 10;
let n2 = '10';
console.log(n1 == n2); //true
console.log(n1 === n2); //false

console.log(true == 1); //true
console.log(true === 1); //false

console.log(false == 0); //true
console.log(false === 0); //false

console.log('' == 0); //0==0=true
console.log('' === 0); //false

console.log('=====');

console.log([] == 0); //true
//console.log([] === 0);//false

//special case: interview question
console.log(null == undefined); //true
console.log(null === undefined); //object === undefined =>false
console.log(typeof null); //object
console.log(typeof undefined); //undefined

if (null == undefined) {
  console.log('click on element'); //click on element
} else {
  console.log('close browser');
}

console.log('======');

if (null === undefined) {
  console.log('click on the element');
} else {
  console.log('close a browser'); //close a browser
}

console.log(test == 0);
