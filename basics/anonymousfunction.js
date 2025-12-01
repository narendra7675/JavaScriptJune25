//a function which has no name:
//function without name:

let say = function () {
  console.log('hello world'); //hello world
};
say();
//anonymous function with function expression also we can say it.
//can we hoist anonymous functions: NO.

let add = function (a, b) {
  return a + b;
};
let s1 = add(10, 20);
console.log(s1); //30

/**
 *
 * @param {string} browserName
 */
let isBrowserLaunched = function (browserName) {
  console.log('browser name is: ' + browserName);
  switch (browserName.trim().toLowerCase()) {
    case 'chrome':
      console.log('launch chrome'); //launch chrome
      return true;
    case 'firefox':
      console.log('launch firefox');
      return true;

    default:
      console.log('invalid browser: ' + browserName);
      return false;
  }
};
if (isBrowserLaunched('chrome')) {
  console.log('enter the app url'); //enter the app url+
}
