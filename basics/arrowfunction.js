//=> arrow function - is also no function name --> also a kind of anonymous function:
//no need to write function() keyword as well.

let print = () => {
  console.log('hello world!'); //hello world!
};
print();
console.log('-----------');
//if we have one line of code, then not required to write curly braces.
let say = () => console.log('hello playwright'); //hello playwright
say();
console.log('-----------');
////arrow function with one param: can use ()
let even = (num) => num % 2 === 0; //this arrow function will return boolean
let e1 = even(10);
console.log(e1); //true

console.log('-----------');
//if in our arrow function, when we have only one parameter, then no need to write parentheses:
//if if we have more than one parameter then we have to provide the parentheses in arrow function:

//arrow function with one param: no need to use ()
let pop = (number) => number * 2;
let p = pop(100);
console.log(p); //200

//arrow function with two params:
let sub = (a, b) => a - b;
let sb = sub(10, 20);
console.log(sb); //-10

console.log('-----------');
let bye = (e) => console.log(e); //narendra
bye('narendra');

console.log('-----------');
//external name: openBrowser
//internal name: no name --> anonymous
//param - 1 param -> browserName
//return: boolean: true/false
/**
 *
 * @param {string} browserName
 * @returns
 */
let openBrowser = (browserName) => {
  switch (browserName) {
    case 'chrome':
      console.log('launch chrome'); //launch chrome
      return true;

    default:
      console.log('invalid browser');
      return false;
  }
};
let flag = openBrowser('chrome');
console.log(flag); //true

console.log('-----------');

let checkEnv = (envName, browserVersion) => {
  console.log(envName); //qa
  console.log(browserVersion); //125.11
  return 0;
};
let n = checkEnv('qa', 125.11);
console.log(n); //0
