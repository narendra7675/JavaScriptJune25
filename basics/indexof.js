let numbers = [1, 2, 3, 4, 5, 6];
let num = numbers.indexOf(2);
console.log(num); //1

let mesg = ['Hi', 'This', 'is', 'javascript', 'code'];
let m = mesg.indexOf('Hi');
console.log(m); //0

let n = mesg.indexOf('narendra');
console.log(n); //-1
if (mesg.indexOf('javascript') === 3) {
  console.log('pass');
} else {
  console.log('fail');
}

console.log(mesg.includes('code')); //true
//it determines whether an array includes certain element, true or false as appropriate.
console.log(mesg.includes('coding')); //false
//----------------------------------------------
let message = [
  'Hi',
  'this',
  'is',
  'javascript',
  'this',
  'code',
  'automation',
  'this',
];
let n1 = message.indexOf('this'); //1st occurrence of 'this'
console.log(n1); //1
//what will be the index of 'this'?

//2nd occurrence of 'this'
let n2 = message.indexOf('this', n1 + 1);
console.log(n2); //4

//3rd occurrence of 'this'
let n3 = message.indexOf('this', n2 + 1);
console.log(n3); //7
//----------------------------------------------
let mes = [
  'Hi',
  'this',
  'is',
  'javascript',
  'this',
  'code',
  'automation',
  'this',
];
let values = [];
for (let i = 0; i <= mes.length - 1; i++) {
  if (mes[i] === 'this') {
    values.push(i);
  }
}
console.log('print this indexes:', values);
console.log(values[0]);
console.log(values.indexOf(1));
//----------------------------------------------
let message1 = [
  'Hi',
  'narendra',
  'is',
  'javascript', 
  'narendra',
  'code',
  'automation',
  'narendra',
];

//1st occurrence:
console.log(message1.indexOf('narendra')); //1

//2nd occurrence of 'narendra'
console.log(message1.indexOf('narendra', 2)); //4
//I'm looking for 'narendra', but you tell me from where I have start the counting. I need to start it from 2. Why from 2? Since there is already one narendra sitting at index 1.
//OR
console.log(message1.indexOf('narendra', message1.indexOf('narendra') + 1)); //4
//how to read? I'm looking of 'narendra' index, first you calculate first index of 'narendra' then start a counting immediately after that.

//3rd occurrence of 'narendra'
console.log(message1.indexOf('narendra', 5)); //7
//OR
console.log(
  message1.indexOf(
    'narendra',
    message1.indexOf('narendra', message1.indexOf('narendra') + 1) + 1
  )
);
//to calculate index of 'narendra', first you calculate the entire 2nd occurrence then you start after that. means add +1 to it.
//----------------------------------------------
//used for loop to retrieve indexes of 'narendra'
let message2 = [
  'Hi',
  'narendra',
  'this',
  'is',
  'javascript',
  'narendra',
  'code',
  'automation',
  'narendra',
  'this',
  'year',
  'goal',
  'narendra',
  'prepare',
  'narendra',
  'daily',
  'narendra',
  'crack',
  'interview',
  'narendra',
];
let m22 = message2.length;
console.log(m22);
let indicesFor = [];

for (let i = 0; i < message2.length; i++) {
  if (message2[i] === 'narendra') {
    indicesFor.push(i);
  }
}

console.log(`'Indexes of 'narendra':`, indicesFor);

//Used while loop to retrieve indexes of 'narendra'
let message3 = [
  'Hi',
  'narendra',
  'this',
  'is',
  'javascript',
  'narendra',
  'code',
  'automation',
  'narendra',
  'this',
  'year',
  'goal',
  'narendra',
  'prepare',
  'narendra',
  'daily',
  'narendra',
  'crack',
  'interview',
  'narendra',
];
let indexValues = [];

let k = 0;
while (k < message3.length) {
  if (message3[k] === 'narendra') {
    indexValues.push(k);
  }
  k++;
}
console.log(`Indexes of 'narendra':`, indexValues);
