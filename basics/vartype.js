console.log('====var concept====');
//scope: function scope
var a = 10; //global variable
function test() {
  var a = 20;
  console.log(a); //20
  if (true) {
    var a = 30;
    console.log(a); //30
  }
  console.log(a); //30
}

test();
console.log(a); //10 //preference will always gives to global scope.

var number = 10;
var number = 20;
//redeclaration is allowed
console.log(number);

var t = 10;
t = 20;
//reassignment is allowed

console.log('====let concept====');
//scope: block

let b = 20; //global variable
function rest() {
  let b = 30;
  console.log(b); //30
  if (true) {
    let b = 40;
    console.log(b); //40
    //let b = 50; //reassignment is not allowed
  }
  console.log(b); //30
}
rest();

// console.log(age);
// let age = 30; //error

let m = 10;
//let m = 20; //redeclaration is not allowed with let

console.log('====const concept====');
