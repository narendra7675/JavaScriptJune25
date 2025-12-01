import { TestUtil, age } from '../utils/testUtil.js';

let u1 = new TestUtil();
u1.readData();
u1.writeData();
TestUtil.print(u1);
console.log(TestUtil.count);
console.log(age);
TestUtil.drive(u1);
