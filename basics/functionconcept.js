//named function:

//1. simple function: has no input and no return:

function test() {
  //0 parameterized
  console.log('test function'); //test function
}

//call the function:
test();

function sum() {
  console.log('sum function'); //sum function
  let a = 10 + 20;
  console.log(a); //30
}

sum();

rest();
function rest() {
  console.log('I am taking rest'); //I am taking rest
}
//only named functions can be hoisted. not arrow, anonymous functions.

//2. function: some input but no return:
function add(a, b) {
  console.log('adding two numbers'); //adding two numbers
  let c = a + b;
}
add(10, 20); //call by value/argument

/**
 *
 * @param {string} name
 */
function getTrainerName(name) {
  console.log('my trainer name is: ' + name); //my trainer name is: naveen
  console.log(name.length); //6
  console.log(name.toUpperCase()); //NAVEEN
}
getTrainerName('naveen');

/**
 *
 * @param {string} name
 */
function trainerName(name) {
  console.log('my train er name is: ' + name); //my trainer name is: 100
  console.log(name.length); //3
  console.log(name.toUpperCase()); //100
}
getTrainerName('100');

//3. function: some input and some return:
/**
 *
 * @param {number} a
 * @param {number} b
 * @returns
 */
function addition(a, b) {
  //two params, return: sum of two numbers
  console.log('sum of two numbers'); //sum of two numbers
  let sum = a + b;
  return sum;
}
let s = addition(100, 200);
console.log(s); //300
if (s <= 500) {
  console.log('pass');
}

console.log(addition(200, 300)); //500

//Acceptance Criteria:
//param: browserName: chrome/firefox/edge/safari:
//return: true/false
//return true: if browser is available
//return false: if browser is not available, and print invalid browser

/**
 *
 * @param {string} browserName
 */
function launchBrowser(browserName) {
  console.log('browser name is: ' + browserName);//browser name is: chrome

  switch (browserName.trim().toLowerCase()) {
    case 'chrome':
      console.log('chrome is launched');//chrome is launched
      return true;
    case 'firefox':
      console.log('firefox is launched');
      return true;
    case 'edge':
      console.log('edge is launched');
      return true;
    case 'safari':
      console.log('safari is launched');
      return true;

    default:
      console.log('invalid browser: ' + browserName);
      return false;
  }
};

let isBrowserLaunched = launchBrowser('chrome');
console.log(isBrowserLaunched);//true
if(isBrowserLaunched){
    console.log('enter the url');//enter the url
}
