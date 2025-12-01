//splice: add/remove elements at specific locations:

//array.splice(startIndex, deleteCount, item1, item2...);

let cart = ['apple', 'banana', 'oranges', 'grapes', 'kiwi'];
//remove 1 element at index 2

let removed = cart.splice(2, 1);
console.log(removed); //[ 'oranges' ]
console.log(cart); //[ 'apple', 'banana', 'grapes', 'kiwi' ]
//Observe the cart items, few items are removed from the initial cart items.

let cart1 = ['apple', 'banana', 'oranges', 'grapes', 'kiwi'];
//remove 3 elements starting from index 2.
let removed1 = cart1.splice(2, 3);
console.log(removed1); //['oranges', 'grapes', 'kiwi'];
console.log(cart1); //['apple', 'banana']

//remove from the end: with the help of negative index:

let cart2 = ['apple', 'banana', 'oranges', 'grapes', 'kiwi'];
//start from last 2 elements and remove 2:
let removed2 = cart2.splice(-2, 2);
console.log(removed2); //['grapes', 'kiwi']
console.log(removed2); //[ 'apple', 'banana', 'oranges' ]

//array.splice(startIndex, deleteCount, item1, item2...);
//adding more elements:
let cart3 = ['apple', 'banana', 'oranges', 'grapes', 'kiwi'];
//add single fruit at index 1:
let updatedCart = cart3.splice(0, 0, 'mango');
console.log(cart3); //[ 'mango', 'apple', 'banana', 'oranges', 'grapes', 'kiwi' ]

//add multiple elements:
let numbers = [4, 5, 6];
numbers.splice(0, 0, 1, 2, 3);
console.log(numbers); //[ 1, 2, 3, 4, 5, 6 ]

//replace:
let days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
//replcae wednesday --> partyday
days.splice(2, 1, 'partyday');
console.log(days); //[ 'monday', 'tuesday', 'partyday', 'thursday', 'friday' ]

//replace:
let months = ['jan', 'feb', 'mar', 'apr', 'may', 'june'];
//replace 3 elements with at index 2
//'mar', 'apr', 'may' with 'Spring'
months.splice(2, 3, 'Spring');
console.log(months); //[ 'jan', 'feb', 'Spring', 'june' ]

let months1 = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];
//replace 3 elements with index 2
//'March', 'April', 'May' --> 'Spring', 'Summer', 'Holidays'
let replaced = months1.splice(2, 3, 'Spring', 'Summer', 'Holidays');
console.log(replaced); //[ 'March', 'April', 'May' ]
console.log(months1);

