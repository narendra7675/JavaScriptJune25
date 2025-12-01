//bigint:
let num = 197545656565469521684568465465884;
console.log(num + 22); //1.9754565656546953e+32

//Specific range in JavaScript for numbers.
console.log(Number.MAX_SAFE_INTEGER); //9007199254740991
console.log(Number.MIN_SAFE_INTEGER); //-9007199254740991

let number = 9007199254740991;
console.log(number + 222); //9007199254741212
//The above anwser is wrong, because the calculation is going beyond the max number.

let number1 = 9007199254740991n;
console.log(number1 + 222); // Cannot mix BigInt and other types, use explicit conversions

//whenever we have to perform any kind of arithmetic or mathematical operations on the big integer, both number should be big integer.

let total = 9007199254740991n;
console.log(total + 222n); //9007199254741213n

console.log(10n + 120n + 200n); //330n
console.log(10n * 2n); //20n
console.log(5n / 2n); //2n
