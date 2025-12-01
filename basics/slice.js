let number = [1, 2, 3, 4, 5, 6];
let num = number.slice(2, 4); 
console.log(num); //[3, 4] //excludes 4th index
console.log(number); //[1, 2, 3, 4, 5, 6]
let num1 = number.slice().reverse();
//slice() creates a copy of the array so the original isn’t mutated, and reverse() reverses the copy.
console.log(num1);

let lastThreeNum = [1, 2, 3, 4, 5, 6];
let ltn = lastThreeNum.slice(-3);
console.log(ltn); //[ 4, 5, 6 ]

let ltn1 = lastThreeNum.slice(-3, -6);
console.log(ltn1); //[]

let nm = [1, 2, 3, 4, 5, 6];
let nm1 = nm.slice(1);
console.log(nm1); //[ 2, 3, 4, 5, 6 ]