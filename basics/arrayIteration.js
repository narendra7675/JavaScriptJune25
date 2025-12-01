let product = ['macbook', 'samsung', 'iphone', 'sim', 'keyboard'];
//how to iterate this array?
//In order to iterate array, we can use typical index based loop, for in and for of loop.

//forEach method:
product.forEach((ele) => {
  console.log(ele);
  if (ele === 'sim') {
    console.log('I am using airtel sim');
    return true;
  }
});
//output:
// macbook
// samsung
// iphone
// sim
// I am using airtel sim
// keyboard
let flag = product.some((ele) => {
  console.log(ele);
  if (ele === 'sim') {
    console.log('I am using airtel simmm');
    return true;
  }
});
//output:
// console.log(flag);
// macbook
// samsung
// iphone
// sim
// I am using airtel simmm
// true
