//ideally import should be the first statement.
//in the curly bracket, I will write only which are non-default export properties.
//default export property, should be written out side of curly brackets.


import price, { pi, add, name, pop, rest } from './math.js';
console.log(pi);
let s = add(10, 20);
console.log(s);


console.log(name);

pop();
rest();
console.log(price);

// console.log(age);//ReferenceError: age is not defined
// //age is exported but not imported.
// //it will give same error even if it is not exported:
