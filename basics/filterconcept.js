//filter means we have to filter it out.
//array size may or may not reduce. It depends.
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let even = numbers.filter((ele) => ele % 2 === 0);
console.log(even); //[ 2, 4, 6, 8, 10 ]

let odd = numbers.filter((ele) => ele % 2 === 1);
console.log(odd); //[ 1, 3, 5, 7, 9 ]
let oddone = numbers.filter((ele) => ele % 2 != 0);
console.log(oddone); //[ 1, 3, 5, 7, 9 ]

let newNum = numbers.filter((ele) => ele > 5);
//newNum will give which are greater than 5
console.log(newNum); //[ 6, 7, 8, 9, 10 ]

//give me those numbers greater than 3 and less than 7
let myNum = numbers.filter((ele) => ele >= 3 && ele <= 7);
console.log(myNum); //[ 3, 4, 5, 6, 7 ]

let links = ['help', 'contact', 'music', 'prime', 'price'];
//give me only those links where the size of the link is greater than 4.
let newLinks = links.filter((ele) => ele.length > 4);
console.log(newLinks); //[ 'contact', 'music', 'prime', 'price' ]
console.log('------------');
//give me those footerlinks which starts with amazon.
let footerLinks = [
  'amazon help',
  'contact',
  'amazon music',
  'amazon prime',
  'price',
];
let amazonList = footerLinks.filter((ele) => ele.startsWith('amazon'));
console.log(amazonList); //[ 'amazon help', 'amazon music', 'amazon prime' ]

let num = [-85, 0, -9, -89, 92, -67, 78, -95, 43, 88];
//give me a positive numbers:
let finalNum = num.filter((ele) => ele > 0).filter((ele) => ele > 70);
console.log(finalNum); //[ 92, 78, 88 ]

console.log('------------');

let headers = [
  'amazon help',
  'contact',
  'amazon music',
  'amazon prime',
  'price',
];
let finalHeader = headers
  .filter((ele) => ele.startsWith('amazon'))
  .filter((ele) => ele.includes('prime'));
console.log(finalHeader); //[ 'amazon prime' ]
