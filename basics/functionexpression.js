let testing = function getTrainer() {
  console.log('get the trainer details');
};
//calling the function:
testing(); //get the trainer details
//getTrainer();//ReferenceError

//if you really want to know about internal function name
console.log(testing.name); //getTrainer

//function expression with params:
/**
 *
 * @param {number} a
 * @param {number} b
 * @returns
 */
let add = function addingTwoNumbers(a, b) {
  let sum = a + b;
  return sum;
};
let s1 = add(10, 20);
console.log(s1); //30
//what is the original name/internal name of the function:
console.log(add.name); //addingTwoNumbers

/**
 *
 * @param {string} browserName
 */
let launchedBrowser = function openBrowser(browserName) {
  console.log('browser name is: ' + browserName);
  switch (browserName.trim().toLowerCase()) {
    case 'chrome':
      console.log('chrome is launched');
      return true;
    case 'firefox':
      console.log('firefox is launched');
      return true;

    default:
      console.log('invalid browser: ' + browserNasme);
      return false;
  }
};
if (launchedBrowser('chrome')) {
  console.log('enter the url');
} else {
  console.log('no need to enter the url');
}
