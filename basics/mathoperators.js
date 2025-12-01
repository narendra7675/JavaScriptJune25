//addition (+) / concatenation
console.log(1 + 1); //2
console.log(1 + '1'); //11
//concatenation will be preferred here when we're adding string to anything.
console.log('1' + '1'); //11

//subtraction:
console.log(1 - '1'); //0
//JS will convert string to number internally.
console.log('5' - '2'); //5 - 2 = 3
console.log('5' - '2'); //5 - 2 = 3
console.log(5 - 'hello'); //NaN - not a number
console.log('narendra' - 'pathala'); //NaN

//* Multiplication:
console.log(2 * 3); //6
console.log('2' * 3); //6
console.log('narendra' * 3); //NaN
console.log('narendra' * 'pathala' - '2'); //NaN

let price = '1000';
console.log(price + 5); //10005
console.log(price - 5); //995

let MRP = 1000;
console.log(MRP + 5); //1005

//1. Concatenation happens only in addition operator.
//2. Conversion will happen other than addition operator.

// / division:
console.log(6 / 2); //3
console.log('6' / 2); //6/2 = 3
console.log('6' / '2'); //6/2=3
console.log(9 / 2); //4.5
console.log(9.0 / 2); //4.5
console.log(9 / 0); //Infinity
//A  number which is divided by ZERO is infinity
console.log(0 / 9); //0
console.log(0 / 0); //NaN
//According to JS, ZERO is not a number
console.log(0.0 / 0); //NaN
console.log(0.0 / 0.0); //NaN

//Modulus % - findout remainder
console.log(8 % 2); //0
console.log(9 % 2); //1
console.log('8' % 2); //0
console.log('9' % '2'); //1
console.log('800' + '200'); //800200
//In case of plus operation, it'll be always concatenation.

//power - exponential: **
console.log(2 ** 3); //6
console.log(3 ** '2'); //9

//+ : UnaryPlus Operator:
console.log(+'42'); //42
//convert string to number
console.log(+'42' + 5); //42+5=47
console.log(+'800' + +'200'); //1000
//this plus operator behaves like UnaryPlus Operator.

//-: Unary negation operator:
console.log(-'42'); //-42
console.log(-'42' + 1); //-41
console.log(-'hello'); //NaN
