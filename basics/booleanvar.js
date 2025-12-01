//true ==> 1
//false ==> 0

if (true) {
  console.log('pass');
}
if (1) {
  console.log('pass one');
}

console.log(1 + false); //1+0=1
console.log('1' + false);
//whenever we use plus operator with the string, concatenation will come into picture.
console.log('2' - false); //2-0=2
console.log(2 - false); //2-0=2

if (5) {
  console.log('bye'); //bye --> truthy value
}

console.log(true + true); //1 + 1 =2
console.log('true' + true); //truetrue
console.log('true' - true); //NaN
//true doesn't represents any number here. JS can't identify.
