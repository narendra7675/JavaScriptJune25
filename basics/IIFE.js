//IIFE: Immediately invoked function expression: no name - anonymous function:
//this doesn't support function expression:
//but I can return something from IIFE
//we have to store in a variable if we return something from the IIFE.

(function () {
  console.log('start the server'); //start the server
})();

(function (name) {
  console.log('start the server: ' + name); //start the server: tomcat
})('tomcat');

/**
 *
 */
let newEmpName = (function (empName) {
  console.log('emp name is: ' + empName);//emp name is: subhodh
  return empName.toUpperCase();
})('subhodh');
console.log(newEmpName);//SUBHODH
