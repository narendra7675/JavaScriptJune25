let user = {
  name: 'tom',
  age: 30,
  status: 'active',
  isActive: true,
};

let keys = Object.keys(user);
console.log(keys); //[ 'name', 'age', 'status', 'isActive' ]
console.log(keys.length); //4
//if there are duplicate keys, then it will give latest key value from object.

let values = Object.values(user);
console.log(values); //[ 'tom', 30, 'active', true ]
console.log(values.length); //4

//entries method will returns an array of key/values of an object.

let objEntries = Object.entries(user);
console.log(objEntries);
// [
//   [ 'name', 'tom' ],
//   [ 'age', 30 ],
//   [ 'status', 'active' ],
//   [ 'isActive', true ]
// ]
console.log(objEntries.length); //4

//print the key on the basis of value:

for (let ele in user) {
  if (user[ele] === true) {
    console.log('object key of: ', ele); //object key of:  isActive
    console.log(`object key of ${user[ele]} is: `, ele); //object key of true is:  isActive
  }
}
