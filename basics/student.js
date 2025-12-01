//nested if - if - if -else - if - else - if
let marks = 90;

if (marks >= 90) {
  console.log('grade A'); //grade A
  if (marks >= 95) {
    console.log('grade A++');
    if (marks === 100) {
      console.log('eligible for scholarship');
    }
  }
} else {
  if (marks >= 75) {
    console.log('grade B');
  } else {
    if (marks > 70) {
      console.log('grade C');
    }
  }
}

console.log('====marks1====');

let marks1 = 75;

if (marks1 >= 90) {
  console.log('grade A'); 
  if (marks1 >= 95) {
    console.log('grade A++');
    if (marks1 === 100) {
      console.log('eligible for scholarship');
    }
  }
} else {
  if (marks1 >= 75) {
    console.log('grade B'); //grade B
  } else {
    if (marks1 > 70) {
      console.log('grade C');
    }
  }
}

console.log('====marks2====');

let marks2 = 70;

if (marks2 >= 90) {
  console.log('grade A'); 
  if (marks2 >= 95) {
    console.log('grade A++');
    if (marks2 === 100) {
      console.log('eligible for scholarship');
    }
  }
} else {
  if (marks2 >= 75) {
    console.log('grade B'); 
  } else {
    if (marks2 >= 70) {
      console.log('grade C'); //grade C
    }
  }
}

console.log('====marks3====');

let marks3 = 100;

if (marks3 >= 90) {
  console.log('grade A'); 
  if (marks3 >= 95) {
    console.log('grade A++');
    if (marks3 === 100) {
      console.log('eligible for scholarship');
    }
  }
} else {
  if (marks3 >= 75) {
    console.log('grade B'); 
  } else {
    if (marks3 >= 70) {
      console.log('grade C'); //grade C
    }
  }
}
