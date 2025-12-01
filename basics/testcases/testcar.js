import { Car, BMW } from '../../inheritance/inheritance.js';
let bm = new BMW();
bm.start(); //BMW -- start // overridden method
bm.stop(); //car -- stop //inherited method
bm.refuel(); //car -- refuel //inherited method
bm.autoParking(); //BMW -- start //individual method
console.log(bm.speed); //individual speed
BMW.billing();
bm.loading(); //inherited from the car
//when a BMW doesn't have loading function, even though it calls the loading function, will it take from the parent or grand parent?
//always remembers, it takes from the immediate parent if parent class overridden.
//the movement I override, then preference will be given to the overridden method:

//there is no concept of variable overridden.
//overridden concept only applicable for methods. not for the variables.

console.log('---created Car class object---');

let cr = new Car();
cr.start(); //car -- start
cr.stop(); //car -- stop
cr.refuel(); //car -- refuel
//cr.autoParking();//error: parent class object can not access the child class object properties.
console.log(cr.speed);
cr.loading();

console.log('---------');
//Inheritance is all about IS - A Relationship.
//What do you mean by IS - A Relationship?
//A. IS - A relationship says that do not do unnecessary relationships.
//BMW IS-A Car. Car IS-A Vehicle. BMW is a Vehicle.

//no concept of top casting/down casting in JS:

let b1 = new BMW();
let c1 = new Car();
c1 = b1;
console.log(c1.speed); //200
c1.start(); //BMW -- start
c1.stop(); //car -- stop
c1.refuel(); //car -- refuel
c1.autoParking(); //BMW -- start
