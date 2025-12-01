let age = 30;
console.log('hello world'); //top-level - outside of the class, somewhere in the js file.
//it will be exported automatically:

//can we have default export for the class? YES.
//whenever we do export default, in the import file, we need to write it outside of curly brackets.
// export default class Test{
// test(){
//   console.log('test');
// }
// }

class TestUtil {
  static count = 0;

  //static block: static block will be executed whenever you're trying to access this class, before everything, static block will be automatically executes.

  static {
    console.log('static block....1');
  }
  static {
    console.log('static block....2');
  }
  //Use cases to note down here.
  //Non-static to non-static: use this keyboard:
  readData() {
    console.log('reading data...');
    this.#readCellData();
  }
  writeData() {
    console.log('writing data');
  }

  //private method:
  #readCellData() {
    console.log('reading cell data');
  }

  //static to static: using the class name:
  static print(tuu) {
    console.log('printing...');
    TestUtil.drive(tuu); // drive() expects a parameter from print()
  }

  /**
   *
   * @param {TestUtil} tu
   */
  static drive(tu) {
    //tu = u1
    console.log('driving...');
    //s->NS:
    //1. create the object of the class and access NS method.
    // let t1 = new TestUtil();
    // t1.readData();

    //2. Use call by reference concept.
    tu.readData();
  }
}
export { TestUtil, age };

//static function calling static function: use the class name:
//non-static function calling the another non-static function: use this keyword:
//non-static function calling the static function: use the class name:
//static function is calling the non-static function: then two choices:
//1. create the object of the class and access NS method.
//2. Use call by reference concept.
