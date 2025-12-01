let user = {
    name: 'narendra',
    city: 'LA'
};

let person = {...user};
console.log(person );//{ name: 'narendra', city: 'LA' }
person.city = 'hyderabad';
//this is nit impacting the user object. two objects got created.
console.log(person);//{ name: 'narendra', city: 'hyderabad' }
console.log(user);//{ name: 'narendra', city: 'LA' }

let u1 = {
    name:'tom',
    age:30
};

let u2 = u1;
//now only one object got created but having two reference names. u1 and u2.
console.log(u1);//{ name: 'tom', age: 30 }
console.log(u2);//{ name: 'tom', age: 30 }
u2.age = 50;
console.log(u1);//{ name: 'tom', age: 50 }
console.log(u2);//{ name: 'tom', age: 50 }