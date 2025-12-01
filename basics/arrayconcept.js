//array: collection of multiple elements in single variable.
//[]
//10 20 30 40
let n = []; //empty array
console.log(n.length);
console.log(n); //[]

let arr = [10, 20, 30, 40]; //array literals
console.log(arr.length); //4
console.log(arr[0]); //10
console.log(arr[3]); //40
console.log(arr[4]); //undefined
console.log(arr[-1]); //undefined

//mixed data types:
let empData = ['narendra', 29, 14.33, 'm', true]; //0-4:5
console.log(empData.length); //5
console.log(empData); //[ 'narendra', 29, 14.33, 'm', true ]

//using array constructor:
let numbers = new Array(100, 200, 300, 400);
console.log(numbers); //[ 100, 200, 300, 400 ]

let array = Array.of(10, 20, 30, 40, 50);
console.log(array); //[ 10, 20, 30, 40, 50 ]
console.log(array[0]); //10
//what are the different ways of declaring the array?
//array[], new array(), Array.of()

//dynamic array:In  JS arrays are dynamic in nature

let num = [1, 2, 3];
console.log(num);
num.push(4); //push method will add anything at end
console.log(num); //[ 1, 2, 3, 4 ]
num.push('chrome');
console.log(num); //[ 1, 2, 3, 4, 'chrome' ]

//add to the beginning:
num.unshift('firefox');
console.log(num); //[ 'firefox', 1, 2, 3, 4, 'chrome' ]

//remove element
let browser = ['chrome', 'firefox', 'safari', 'opera', 'edge'];
console.log(browser.length); //5
console.log(browser); //[ 'chrome', 'firefox', 'safari', 'opera', 'edge' ]

//removed from the last: using pop();
let lastRemoved = browser.pop(); //removed last element
console.log(lastRemoved); //edge
console.log(browser); //[ 'chrome', 'firefox', 'safari', 'opera' ]

//removed from the beginning: using shift();
let startRemoved = browser.shift();
console.log(startRemoved); //chrome
console.log(browser); //[ 'firefox', 'safari', 'opera' ]

lastRemoved = browser.pop();
console.log(lastRemoved); //opera
console.log(browser); //[ 'firefox', 'safari' ]

startRemoved = browser.shift();
console.log(startRemoved); //firefox
console.log(browser); //[ 'safari' ]

//print all the values from array: using loops

let myBrowser = ['chrome', 'firefox', 'safari', 'opera', 'edge']; //0-4: 5
//why we use for loop here?
//Ans: where the number of iterations are fixed.

//1. index for loop:
for (let i = 0; i < myBrowser.length; i++) {
  console.log(myBrowser[i]);
  if (myBrowser[i] === 'opera') {
    console.log('this browser is not supported now');
  }
}
//OR
// for (let i=0; i<=myBrowser.length-1; i++){
//     console.log(myBrowser[i]);
// }
console.log('---------');

//2. for...of loop:
//for of will print the array value:
for (let ele of myBrowser) {
  console.log(ele);
  if (ele === 'safari') {
    console.log('run it in the headless mode');
    break;
  }
}

//for... of loop in reverse:
for (let ele of myBrowser.slice().reverse()) {
  console.log(ele);
  if (ele === 'safari') {
    console.log('run it in the headless mode');
  }
}

//print in the reverse order using for...of loop:
let empReverse = ['ravi', 'abhi', 'pooja', 'dinesh', 'sandeep']; //0-4: 5
let count = empReverse.length - 1;
for (let ele of empReverse) {
  console.log(empReverse[count]);
  count--;
}

//how will you read it here:
//ele, you go to myBrowser of elements one by one

let emp = ['ravi', 'abhi', 'pooja', 'dinesh', 'sandeep']; //0-4: 5
for (let i = emp.length - 1; i >= 0; i--) {
  console.log(emp[i]);
}

let empData1 = ['ravi', 'abhi', 'pooja', 'dinesh', 'sandeep']; //0-4: 5

//for... in loop:
//for in loop just print the indexes:

for (let ele in empData1) {
  console.log(ele);
}

for (let ele in empData1) {
  console.log(ele + ' = ' + empData1[ele]);
}

//reverse order method:
empData1.reverse();
console.log(empData1); //[ 'sandeep', 'dinesh', 'pooja', 'abhi', 'ravi' ]

//join:

let words = ['hello', 'playwright', 'with test', 'automation'];
let sentence = words.join(' ');
console.log(sentence); //hello playwright with test automation

let words1 = ['hello', 'playwright', 'with test', 'automation'];
let sentence1 = words1.join('-');
console.log(sentence1); //hello-playwright-with test-automation

//copying and combining:
let first = [1, 2, 3];
let second = [...first];
console.log(second); //[ 1, 2, 3 ]

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let arr3 = [...arr1, ...arr2];
console.log(arr3); //[ 1, 2, 3, 4, 5, 6 ]
console.log('-------');
let result = arr1.concat(arr2);
console.log(result); //[ 1, 2, 3, 4, 5, 6 ]
