function testing() {
  console.log('hello');
}

function pop() {
  console.log('bye');
}
//call the function:
testing(); //will be executed in the stack memory.
pop();

function greet() {
  sayHi(); // this is called inside greet
  console.log('Done greeting');
}

function sayHi() {
  console.log('Hi!');
}

greet();

//RangeError: Maximum call stack size exceeded
//Circular chaining/Circular function calling:Infinite calling
// function testing1() {
//   console.log('hello');
//   pop1();
// }

// function pop1() {
//   console.log('bye');
//   testing1();
// }
// //call the function:
// testing1(); //will be executed in the stack memory.

//login-search-addtocart-payment-order-logout-endofProgram.

//Recursion:
//A function is calling itself
// function login(){
//     console.log('login to app');
//     login();
// }
//RangeError: Maximum call stack size exceeded
