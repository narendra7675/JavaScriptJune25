// var a = 10;
// function test() {
//   var a = 30;
//   console.log(a);
//   if (true) {
//     var a = 40;
//     console.log(a);
//   }
//   console.log(a);
// }

// test();
// 0;

// let browser = '   C hrome';

// switch (browser.trim().toLowerCase()) {
//   case 'chrome':
//     console.log('launch chrome');
//     break;
//   case 'safari':
//     console.log('launch safari');
//     break;
//   case 'edge':
//     console.log('launch edge');
//     break;
//   case 'firefox':
//     console.log('launch firefox');
//     break;

//   default:
//     console.log(`let's pass the valid browser: ${browser}`);
//     break;
// }

// if(new Date()){
//   console.log('pass');
// }
// else{
//   console.log('fail');
// }

//while loop:
// let i = 1;
// while(i<=10){
//   console.log(`value of: ${i}`);
//   i++;
// }

//for loop:
// for(let i = 1; i<=10; i++ ){
//   console.log(i);
//   if(i===5){
//     console.log('bye');
//     break;
//   }

// }

//do-while loop:
// let i = 1;
// do{
//   console.log(i);
//   i++;
// }
// while(i<=10);

//for in loop:
// let array = [1,2,3,4,5,6];
// for(let ele of array){
//   console.log(ele);
// }

//ternary operator:
// let age = 20;
// let eligible = age>=18? 'Major': 'Minor';
// console.log(eligible);

// let browser = 'ie';
// browser === 'chrome'? console.log('launch chrome'): browser === 'edge'? console.log('launch edge'): browser ==='safari'? console.log('launch safari'): console.log('invalid browser detected');

// function showDashboard(){
//   console.log('Welcome to dashboard');
// }

// function redirectToLogin(){
//   console.log('go to login page');
// }

// let isLoggedIn = false;
// isLoggedIn? showDashboard(): redirectToLogin();

//arrays:

// let array = [10,20,30,40,50,60];
// console.log(array);
// console.log(array.length);
// array.push(1);
// array.push(400);
// console.log(array);
// let RemoveAtEnd = array.pop();
// console.log(RemoveAtEnd);
// array.unshift('chrome');
// console.log(array);
// array.shift();
// console.log(array);

let browser = ['chrome', 'safari', 'edge', 'firefox'];

// let count = browser.length-1

// for(let i=0; i<=browser.length-1; i++){
//   console.log(browser[i]);
//   if(browser[i] === 'edge'){
//     console.log('bye');
//     break;
//   }
// }

// console.log (browser.reverse());

// for (let ele of browser){
//   console.log(ele);
// }

// let applications = [...browser];
// console.log(applications);

// let obj = {
//   username: 'narendra',
//   age: 30,
// };

// let object = { ...obj };
// console.log(obj);
// console.log(object);

//join:
// let words = ['learning', 'playwright with', 'javascript and', 'typescript'];
// let sentence = words.join('-');
// console.log(sentence);

// let sentence1 = 'I am learning playwright with JavaScript and TypeScript';
// let newSentence = sentence1.split(' ');
// console.log(newSentence);

// let arr = [1, 2, 3, 4, 5];
// let a = arr.slice(1,4);
// console.log(a);//slice create a copy of original array, original array is not mutated.

// let lastThree = arr.slice(-3);
// console.log(lastThree);

let cart = ['apple', 'banana', 'orange', 'grapes'];
// cart.splice(0, 0, 'pineapple', 'guva');
// console.log(cart);
// cart.splice(0, 2, 10, 30);
// console.log(cart);
// cart.splice(0, 6);
// console.log(cart);

// let orange = cart.indexOf('orange');
// console.log(orange);
// let orange1 = cart.indexOf('narendra');
// console.log(orange1);

// if(cart.indexOf('grapes') ===3){
//     console.log('pass');
// }
// else{
//     console.log('fail');
// }
// if(cart.indexOf('narendra') ===3){
//     console.log('pass');
// }
// else{
//     console.log('fail');
// }

// if(cart.includes('apples')){
//     console.log('pass');
// }
// else{
//     console.log('fail');
// }

// let msg = [
//   'hi',
//   'this',
//   'is',
//   'javascript',
//   'and',
//   'this',
//   'automation',
//   'this',
// ];

// let n1 = msg.indexOf('this');
// console.log(n1);
// let n2 = msg.indexOf('this', n1+1);
// console.log(n2);

// let values = [];

// for (let ele in msg) {
//   if (msg[ele] === 'this') {
//     values.push(ele);
//   }
// }
// console.log(values);
// console.log(values[2]);
// console.log(values.indexOf('1'));

// for(let i = 0; i<=msg.length-1; i++){
//     if(msg[i] === 'this'){
//         values.push(i);
//     }
// }
// console.log(values);
// console.log(values.indexOf(1));

// let msg = [
//   'hi',
//   'this',
//   'is',
//   'javascript',
//   'and',
//   'this',
//   'automation',
//   'this',
// ];

// //console.log(msg.indexOf('this' , msg.indexOf('this')+1));

// let user = {
//   name: 'narendra',
//   age: 30
// }
// console.log(user.name);
// Object.seal(user);
// user.name = 'tom';
// console.log(user);
// user.city = 'LA';
// console.log(user);

let user = {
  name: 'abhi',
  age: 30,
  address: {
    city: 'hyderabad',
    zip: 516360,
    area: {
      areaname: 'proddutur',
    },
  },
};

//console.log(user);
console.log(user.address.area.areaname);

for (let ele in user) {
  console.log(ele + ' : ' + user[ele]);
}

console.log('-----------');
for (let keys in user) {
  console.log(`${keys}: `, user[keys]);
}
