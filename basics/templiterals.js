//template literals -- backtick: ``

let mes = `hi this is my JS code
           I'm so happy
           This is my JS learning`;

console.log(mes);

//let m1 = 'it's my code; //syntax error
let m1 = "it's my code";
console.log(m1); //it's my code
//to escape any character, we can use back slash.

let n1 = "it's my JS code";
console.log(n1); //it's my JS code

//let m2 = "it"s my JS code";//syntax error

let m2 = 'it"s my JS code';
console.log(m2); //it"s my JS code

//with the placeholder: ${}
let empName = 'narendra';
let age = 30;
console.log(`Hey ${empName} and your age is ${age}`);
//Hey narendra and your age is 30

let a = 100;
let b = 200;
console.log(`the sum is : ${a + b}`); //the sum is : 300

let a1 = +'100';
let b1 = 400;
console.log(`the sum is: ${a1 + b1}`); //the sum is: 500

let mesg = `Hi, I\`m so happy`;
//to escape any character, we can use back slash.
console.log(mesg);
console.log(`${a} , ${b}`); //100, 200


console.log([] == "");
console.log([] == []);