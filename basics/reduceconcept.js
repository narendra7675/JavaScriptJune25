//reduce means combine them together and generate a final single value/output.
let numbers = [1, 2, 3, 4, 5];
let sum = numbers.reduce((total, num) => total + num, 0);
console.log(sum); //15
//total=0, total=total+num=1+2=3+3=6+4=10+5=15

let multi = numbers.reduce((total, ele) => total * ele, 1);
console.log(multi); //120
//when we don't give initial value:
// Since you haven't specified an initialValue, reduce() uses the first element (1) as the initial total, and starts the callback function on the second element (2)

let dict = ['hello', 'javascript', 'playwright'];
let results = dict.reduce((join, ele) => join + ele);
console.log(results); //hellojavascriptplaywright

//hello,javascript,playwright
results = dict.reduce((join, ele) => join + ',' + ele);
console.log(results); //hello,javascript,playwright

let marks = [85, 90, 78, 92, 88]; //85+90+78+92+88/5
let average = marks.reduce((total, add) => total + add, 0) / marks.length;
console.log(average);
