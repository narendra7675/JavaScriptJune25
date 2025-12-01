//Map, filter, reduce methods will applicable only in Array.
//map() -> map means transformation. whenever I want to transform the data from one state to another state.
//[1,2,3]-> in output I need a square of each number. then again to transformation keep adding +5 to each number. returns array only.
//  map() ->transformation [1,2,3]->[1,4,9]->[6,9,14]->return array:  size: array size remains same:
//filter()-> for filtering purpose. filter and give me only those numbers total divisible by 2. then greater than >=5. returns array but the size of the array is can be same or reduce also.
// filtering [1,2,3,4,5,6]->[2,4,6]->[6]-> return array: size: <=
//reduce()-> combine all of them together and then give me a single output.
//reduce()-> combine[1,2,3,4,5]-> sum of all the numbers is 15. returns single value.

let numbers = [1, 2, 3, 4, 5];
let newNum = numbers.map((ele) => ele + 5);
console.log(newNum); //[ 6, 7, 8, 9, 10 ]
console.log(newNum.length); //5

//will it impact the existing array? No.
//it will always generate a new array.
console.log(numbers); //[ 1, 2, 3, 4, 5 ]

let myNum = numbers.map((ele) => ele * ele);
console.log(myNum); //[ 1, 4, 9, 16, 25 ]

let words = ['hello', 'world', 'javascript', 'playwright'];
let upperCase = words.map((ele) => ele.toUpperCase());
console.log(upperCase); //[ 'HELLO', 'WORLD', 'JAVASCRIPT', 'PLAYWRIGHT' ]
console.log(upperCase.length); //4

//get the first letter of each word:
let firstLetter = words.map((ele) => ele[0]);
console.log(firstLetter); //[ 'h', 'w', 'j', 'p' ]

//each and every word display like hello! world!...
let newWords = words.map((ele) => ele + '!');
console.log(newWords); //[ 'hello!', 'world!', 'javascript!', 'playwright!' ]

//add 'amazon' word as a prefix to each word:
let links = ['help', 'contact', 'music', 'prime', 'price'];
let footerLinks = links.map((ele) => 'amazon ' + ele);
console.log(footerLinks);


