let user = {
  name: 'tom',
  age: 30,
  address: {
    city: 'bangalore',
    zip: 56011,
    area: {
      areaname: 'new area',
    },
  },
};

console.log(user); //{
//   name: 'tom',
//   age: 30,
//   address: { city: 'bangalore', zip: 56011, area: { areaname: 'new area' } }
console.log(user.name); //tom
console.log(user.address);
//OR
console.log('address:', user.address);
//{ city: 'bangalore', zip: 56011, area: { areaname: 'new area' } }
console.log(user.address.city); //bangalore
console.log(user.address.zip); //56011
console.log(user.address.area); //{ areaname: 'new area' }
console.log(user.address.area.areaname); //new area

for (let ele in user) {
  console.log(ele + ':' + user[ele]);
}
// name:tom
// age:30
// address:[object Object]

for (let key in user) {
  console.log(`${key}:`, user[key]);
}
// name: tom
// age: 30
// address: { city: 'bangalore', zip: 56011, area: { areaname: 'new area' } }

for (let key in user) {
  console.log(`${key}: ${user[key]}`);
}
// name: tom
// age: 30
// address: [object Object]

//use template literals
console.log(`name: ${user.name}`); //name: tom

console.log('-----JSON.stringify-----');
//if you want to print nested objects as JSON:
for (let key in user) {
  console.log(`${key}: ${JSON.stringify(user[key])}`);
}

// name: "tom"
// age: 30
// address: {"city":"bangalore","zip":56011,"area":{"areaname":"new area"}}
