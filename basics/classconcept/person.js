//class is the blue print for all the objects.
//constructor is entity of person class, because it's written inside this particular class.
//constructor will be called when we create the object of the class.

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  /**
   *
   * @param {number} speed
   */
  drive(speed) {
    console.log(`${this.name} is driving at ${speed} km/hr`);
  }

  getAddress() {
    return 'bangalore, India';
  }

  walking = function () {
    console.log(`${this.name} is walking`);
  };

  getInfo = () => {
    console.log(`some information about ${this.name}`);
  };
}
//create the object of this class: using the new keyword:
let p1 = new Person('devi', 30);
console.log(p1.name); //devi
console.log(p1.age); //30
console.log(p1); //Person { name: 'devi', age: 30 } //this is blue print of the object of this class.

p1.drive(120);
let address = p1.getAddress();
console.log(address);

p1.walking();
p1.getInfo();

// //not passing the arguments
// let p2 = new Person();
// console.log(p2);//Person { name: undefined, age: undefined }
// console.log(p2.name);//undefined

//new Person('tom', 35); //eligible for Garbage collector

class Util {
  static timeOut = 10;

  static readExcelData() {
    console.log('reading data from excel...');
  }

  writeData() {
    console.log('writing data into a file...');
  }
}

let ut = new Util();
//non-static method will always go to the object and store in heap memory:
//static properties will go to common memory allocation(CMA):
ut.writeData();
//all the static methods and static variables will be called by using the class name:
console.log(Util.timeOut);
Util.readExcelData();
// ut.readExcelData();//TypeError: ut.readExcelData is not a function//readExcelData is in CMA, not in object.
// Util.writeData();//TypeError: Util.writeData is not a function//because object is referring to the ut.

//NOTE:
//only named function with function keyword is not allowed in class.
//other than the named function with function keyword, anonymous/arrow/function expressions are allowed in class.
