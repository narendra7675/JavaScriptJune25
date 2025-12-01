let a = 100;
let b = 200;
console.log(a + b); //300
console.log(a - b); //-100
console.log(b / a); //2
console.log(a * b); //20000

let x = 'hello';
let y = 'playwright';
console.log(x + y); //helloplaywright
console.log(a + b + x + y); //300helloplaywright
console.log(x + y + a + b); //helloplaywright100200
console.log(x + y + (a + b)); //helloplaywright300
console.log(a + b + x + y + (a + b)); //300helloplaywright300

console.log('the value of a is: ' + a); //the value of a is: 100
console.log('the value of b is: ' + b); //the value of a is: 200
console.log('the sum is: ' + (a + b)); //the sum is: 300

console.log(true + 'hello' + false); //truehellofalse
console.log(12.33 + 12.44 + x + y + a + b); //24.77helloplaywright100200
