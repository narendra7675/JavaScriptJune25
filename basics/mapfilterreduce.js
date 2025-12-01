let score = [85, 92, 67, 78, 95, 43, 88, 76, 91, 82];
//get the passing score (score>=70), then add 5  to each number as a bonus, then calculate the average.

let avg =
  score
    .filter((ele) => ele >= 70)
    .map((ele) => ele + 5)
    .reduce((average, sum) => average + sum, 0) /
  score.filter((ele) => ele >= 70).length;

console.log(avg); //90.875

let prices = [25, 60, 50, 80, 35, 120, 45, 90];
//get the lower prices(price<50), apply 10% discount, calculate total.

let finalBill = prices
  .filter((ele) => ele < 50)
  .map((ele) => ele * 0.9)
  .reduce((total, cal) => total + cal, 0);
console.log(finalBill);
