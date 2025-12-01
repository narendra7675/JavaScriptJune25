let pi = 3.14;

let name = 'tom';
let age = 30;

function add(a, b) {
  console.log(a + b);
  return a + b;
}

let pop = function () {
  console.log('pop');
};

let rest = () => {
  console.log('Im resting');
};

//only one default property(function/variable/object/array), you can export:
//how to read it: math.js by default exporting the testapi function.
//export default property can be renames also in the import statement in another class//no as alias required, default itself is alias.
//non default property can not be renamed in the import file.

// export default function testapi(){
//     console.log('testing my apis...');
// }

//this is not allowed: duplicate defaults are not allowed:
// export default function testui(){
//     console.log('testing my ui...');//SyntaxError: Duplicate export of 'default'
// }

//can we export default variable also?
//export default property can be renames also in the import file.
let price = 100;
export default price;

export { pi, name, add, age, pop, rest };
//export{ * }; --> Can we write like this that I want to export everything from this file? NO. In modern JS, it'll not allow.
//ideally export should be the last statement.

// console.log(pi);
// console.log(add(10, 20));
