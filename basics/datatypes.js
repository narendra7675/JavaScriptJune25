//number:
//size: 8 bytes = 64 bits
//1 byte = 8 bits
let a = 10;
let b = 12.33;
let c = 100;
console.log(a); //10
console.log(typeof a); //number
console.log(typeof b);

//string
//size: 2 bytes for each character
let empName = 'narendra';
let browser = 'chrome'; //6*2 = 12 bytes
let num = '100'; //100 will consider as string because we have written in single quotes.
console.log(typeof empName);
console.log(typeof num);

//boolean: true or false:
//size: 4 bytes = 32 bits
let flag = true;
let isActive = false;
console.log(typeof flag);
console.log(typeof isActive);

//undefined:
//size: not fixed, it depends on the JS engine which we use. It can vary.
let p;
let q = undefined;
console.log(q);
console.log(p);
console.log(typeof p);

//null:
//size: it may vary from 0 to 4 bytes.
let driver = null;
console.log(driver);
console.log(typeof driver);
