//callback hell: pyramid of doom:

//callback examples:
function startMachine(callback) {
  console.log('start the machine');
  callback();
}

startMachine(() => {
  console.log('done!');
});

startMachine(function () {
  console.log('done!!');
});

function getInfo(callback) {
  console.log('gather some info...');
  callback();
}
getInfo(() => {});

function getDetails(callback) {
  console.log('get some details...');
  callback(1000);
}
//x=1000
getDetails((x) => {
  console.log(x); //1000
});
//callback: is not a normal function. it's a arrow function and behaves like a callback function.

function getMyDetails(callback) {
  console.log('get some details...'); //get some details...
  callback('playwright');
}
//x=playwright
getMyDetails((x) => {
  console.log(x); //playwright
});

console.log('---------------');

function getMarks(callback) {
  console.log('get the marks');
  callback(200); //callback = (marks)=>{console.log(marks)}
  return 300;
}

let totalMarks = getMarks((marks) => {
  console.log(marks);
});
console.log(totalMarks);

console.log('---------------');

function openPage(url, callback) {
  console.log('app url' + url);
  let browser = callback('amazon login page');
  console.log(browser);
  return true;
}

let flag = openPage('https://www.amazon.com', (title) => {
  console.log('getting the page title...' + title);
  return 'chrome';
});
console.log(flag); //true

//wait for 5 sec
setTimeout(() => {
  console.log('getting the data from the sheet');
}, 5000);

setTimeout(() => {
  debugger;
}, 4000);
//debugger means, put a screen on freeze. So that I can inspect anything and can write Xpath.
