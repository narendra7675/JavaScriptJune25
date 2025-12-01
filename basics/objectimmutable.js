//freeze vs seal

let user = {
  name: 'narendra',
  city: 'LA',
};
console.log(user);

//1. freeze();
Object.freeze(user);
//user.salary = 30;//Cannot add property salary, object is not extensible
// user.city = 'Hyderabad';
//TypeError: Cannot assign to read only property 'city' of object
//delete user.city;//TypeError: Cannot delete property 'city'

//2. seal();
//it will allow modifications, but won't allow adding/updating.
let person = {
  name: 'narendra',
  city: 'LA',
};
Object.seal(person);
person.city = 'Hyderabad';
console.log(person); //{ name: 'narendra', city: 'Hyderabad' }
//person.salary = 30; //TypeError: Cannot add property salary, object is not extensible
//delete person.city;//TypeError: Cannot delete property 'city'
