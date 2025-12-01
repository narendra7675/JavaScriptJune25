//1. while loops:
console.log('---while loop concept---');
//1 to 10:
let i = 1; //start - initialization
while (i <= 10) {
  //conditional
  console.log(i); //12345678910 -- statement
  i++; //increment
}
//OR
//print 1 to 9:
let i1 = 1;
while (i1 < 10) {
  console.log(i1); //12345678910
  ++i1;
}
//OR
//print 0 to 9:
let i2 = 0;
while (i2 <= 9) {
  console.log(i2); //12345678910
  i2 = i2 + 1;
}

//break:
let j = 1;
while (j <= 10) {
  console.log(j);
  if (j === 5) {
    console.log('Bye');
    break;
  }
  j++;
}
//break will break entire loop.

// while(true){
//     console.log('Welcome to narendra practice JS code');
// } //this is generating infinite loop

while (true) {
  console.log('Welcome to narendra  practice JS code');
  break;
}
//whenever you are writting a loop, your target is that somehow I have to come out of the loop.
//If I don't come out of the loop, I'll got stuck inside the infinite loop.

while (1) {
  console.log('Hi');
  break;
}
//1 = true;
//0 = false;

while (false) {
  //doesn't make sense to write this code, it'll never execute it.
  console.log('Welcome to narendra  practice JS code');
  break;
}

let k = 1;
while (true) {
  console.log('Welcome to Hotel Taj');
  if (k === 5) {
    console.log('bye');
    break;
  }
  k++;
}

console.log('---while loop concept---');

//for loop:
//print 1 to 10 on console.
for (let m = 1; m <= 10; m++) {
  console.log(m); //12345678910
}
//OR-
let n = 1;
for (; n <= 10; n++) {
  console.log(n); //12345678910
}
//OR
let nm = 1;
for (; nm <= 10; ) {
  console.log(nm); //12345678910
  nm++;
}
//OR
// for(;;){
//     console.log('bye!!!'); //infinite loop
// }
// //second part is for condition. If we don't write anything, by default ti'll be true.

//print 10 to 1:
for (let s = 10; s >= 1; s--) {
  console.log(s); //10987654321
}
//print all the even numbers between 1 to 10:
for (let num = 1; num <= 10; num++) {
  if (num % 2 === 0) {
    console.log(num); //2 4 6 8 10
  }
}
//print all the odd numbers between 1 to 10:
for (let num1 = 1; num1 <= 10; num1++) {
  if (num1 % 2 === 1) {
    console.log(num1); //1 3 5 7 9
  }
}

// use cases for while loop: if number of iterations are not fixed
// 1. wait for the webelement: 0 5 10 20 25
// 2. wait for page loading: 5 10 15 20
// 3. webtable pagination:
// 4. Infinite page scrolling:
// 5. total number of links/elements: 30, 40, 100
// 6. calendar handling:
// 7. carousel handling:
// 8. get the data from DB-table:

// use cases for for loop: if number of iterations are fixed
// 1. drop down with fixed value: month, day, year, country
// 2. excel/csv: 10 rows: 1 to 10
// 3. Array/list: 5: 0 to 4
// 4. flight/movie/bus booking: seats: 120 : 0 to 119
// 5. Menu Items/Category:
//6. footer links.

//3. do-while loop:

let p = 1;
do {
  console.log(p); //12345678910
  p++;
} while (p <= 10);

let p1 = 1;
do {
  p1++;
  console.log(p1); //234567891011
} while (p1 <= 10);

do {
  console.log('check the element on the page'); //check the element on the page
} while (false);

console.log('-------------');

let d = 1;
do {
  console.log(d);
  d++;
} while (d >= 10); //2>=10: false

// use cases for do-while loop:
// land on the page
// check the element in the beginning itself – at least once
// if the element not present: then you start the loop
