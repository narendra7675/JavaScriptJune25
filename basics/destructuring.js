//extract values from array/objects and assign them to variables.

let products = ['macbook pro', 'ipad', 'airpods'];
let [a, b, c] = products;

console.log(a); //macbook pro
console.log(b); //ipad
console.log(c); //airpods

let [first, , third] = products;
console.log(first); //macbook pro
console.log(third); //airpods

//default values to variables:
let [x = 'sim', y, z, p = 'imouse', q] = products;
console.log(x);
console.log(y);
console.log(z);
console.log(p);
console.log(q);

console.log('===========');

let login = ['admin', 'admin@123'];
let [username = 'narendra', password] = login;
console.log(username);
console.log(password);

console.log('===========');

let numbers = [1, 2, 3, 4, 5];
let [head, ...tail] = numbers;

console.log(head);
console.log(tail);

console.log('-----deconstructing with objects-----');

let person = {
  name: 'narendra',
  age: 30,
  salary: 7.37,
  isActive: true,
};

//in objects, we have to give exact 'key' names to fetch the value from object:
// let {name, age, salary, } = person;
// console.log(name);
// console.log(age);
// console.log(salary);

//or
//in object, when we want to print with custom name, we can rename the key in below format:
// let{name: myName, age: myAge, salary: mySalary} = person;
// console.log(myName);
// console.log(myAge);
// console.log(mySalary);

// the advantage of destructing is that, I can fetch wahtever I want from the object, I can fetch it here:

// let {name: personName} = person;
// console.log(personName);//narendra

let { name, age, salary, isActive, city = 'LA' } = person;
//I can add default value without changing the original object:
console.log(age);
console.log(name);
console.log(city); //LA

console.log('----------------');

let user = {
  name: 'pradeep',
  age: 30,
  city: 'pune',
  isPermanent: true,
};

//designing a function:
function getInfo({ name, isPermanent }) {
  console.log(name); //pradeep
  console.log(isPermanent); //true
}

function getDetails({ name, city }) {
  console.log(name);
  console.log(city);
}

//calling the function
getInfo(user); //call by reference
getDetails(user);
