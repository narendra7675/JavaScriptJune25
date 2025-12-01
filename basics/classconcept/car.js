//private variable: A variable can not access outside of the class:
class Car {
  //name - public variable
  //price - private variable
  #price;
  /**
   *
   * @param {string} name
   * @param {number} price
   */
  constructor(name, price) {
    this.name = name;
    this.#price = price;
  }
  //public
  testDrive() {
    console.log(this.#price);
  }
  //public function: getter behavior
  getPrice() {
    return this.#price;
  }
  //public: setter
  setPrice(price) {
    this.#price = price;
  }
  //OOP: Encapsulation: private data of a class can be accessed using the public method.
}

let c1 = new Car('BMW', 40);
console.log(c1.name);
// console.log(c1.#price);//syntax error: can not access outside of the class:
c1.testDrive();

c1.setPrice(60);

let price = c1.getPrice();
console.log(price);
