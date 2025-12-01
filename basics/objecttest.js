//An object is collection of properties: key-value pair format
//key - string
//value - anything

let user = {
  name: 'narendra',
  age: 29,
  status: 'active',
  isEmployed: true,
};
//access object properties:
console.log(user.name); //narendra
console.log(user.age); //29
//print whole object
console.log(user); //{ name: 'narendra', age: 29, status: 'active', isEmployed: true }
console.log(user['status']); //active

//add more prop:
user.city = 'LA';
console.log(user.city);
console.log(user); //prints updated object with city name LA.

//delete a prop:
delete user.isEmployed;
console.log(user);
//{ name: 'narendra', age: 29, status: 'active', city: 'LA' }

console.log(user.isEmployed); //undefined
if (user.name === 'narendra') {
  console.log('pass'); //pass
}

user.age = 40;
console.log(user);
//{ name: 'narendra', age: 40, status: 'active', city: 'LA' }

//iterate the object properties:
//using for...in loop:
//for..in loop iterates the keys of object.
let car = {
  name: 'bmw',
  price: 40,
  model: 'x1',
  color: 'red',
};
for (let ele in car) {
  console.log(ele);
}
for (let keyValues in car) {
  console.log(keyValues + ':' + car[keyValues]);
}

let person = {
  name: 'tom',
  age: 30,
};
person = null; //null ref object
console.log(person.name); //null.name: error
//TypeError: Cannot read properties of null (reading 'name')
