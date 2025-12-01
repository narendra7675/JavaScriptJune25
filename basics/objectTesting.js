//create the object using the class: Latest JS: ES6
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
}

//create the object of this class.
//Whenever I create object, it'll call constructor
//to initiate the constructor variables, we need to use 'this' keyword.
let p1 = new Product('macbook', 1000);
console.log(p1.name); //macbook
console.log(p1.price); //1000

//create an object without a reference name.
new Product('iphone', 2000);
new Product('samsung', 1000);
//GC will destroy the no reference & null reference objects in JS.

let prName = new Product('keyboard', 200).name;
console.log(prName); //keyboard
let prPrice = new Product('keyboard', 200).price;
console.log(prPrice); //200
//I have created  object and calling object to give the object name. In the same way, created one more object to give your price. GC destroys these kind of objects as well.
