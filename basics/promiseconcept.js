//pending
//fulfilled - resolved -- it will be given to then()
//rejected - error -- it will be given to catch()

let myPromise = new Promise((resolve, reject) => {
  console.log('start the promise');
  let success = true;
  if (success) {
    resolve('training is done');
  } else {
    reject('failed!');
  }
});

myPromise
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });

//error promise:
let errorPromise = new Promise((resolve, reject) => {
  reject('Oops...something got failed');
});

errorPromise.catch((error) => {
  console.log(error);
});

//result promise:
let resultPromise = new Promise((resolve) => {
  resolve(100);
});

resultPromise.then((result) => {
  console.log(result);
});

//   let syntaxError = new Promise((resolve, reject)=>{
//     reject(200);
//   });

//   syntaxError.then(result =>{
//     console.log(result);
//   })
//   //error: UnhandledPromiseRejection: This error originated either by throwing inside of an async function without a catch block, or by rejecting a promise which was not handled with .catch(). The promise rejected with the reason "200".

//finally block:
console.log('=========truePromise with finally block===========');

let cakePromiseTrue = new Promise((resolve, reject) => {
  console.log('start marking the cake'); //start marking the cake
  let success = true;
  if (success) {
    resolve('cake is ready');
  } else {
    reject(`Sorry, I'm sick`);
  }
});

cakePromiseTrue
  .then((result) => {
    console.log(result); //cake is ready
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log(`let's have a party`); //let's have a party
  });

console.log('=========falsePromise with finally block===========');

let cakePromiseFalse = new Promise((resolve, reject) => {
  console.log('start marking the cake'); //start marking the cake
  let success = false;
  if (success) {
    resolve('cake is ready');
  } else {
    reject(`Sorry, I'm sick`);
  }
});

cakePromiseFalse
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error); //Sorry, I'm sick
  })
  .finally(() => {
    console.log(`let's have a party`); //let's have a party
  });

//chaining promises: this function is returning a promise - resolve

let double = function doubleAmountAfter2Seconds(x) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(x * 2);
    }, 2000);
  });
};

double(5)
  .then((result) => {
    console.log(result); //10
    return double(result);
  })
  .then((result) => {
    console.log(result); //20
    return double(result);
  })
  .then((result) => {
    console.log(result); //40
  });

//Promise.all();
//wait for all promises either to resolve or reject, if it sees any rejection -- stop the execution:
let promise1 = new Promise((resolve, reject) => {
  reject('promise 1 is reject');
});
let promise2 = new Promise((resolve, reject) => {
  resolve('promise 2 is passed');
});

let promise3 = new Promise((resolve, reject) => {
  reject('promise 3 is passed');
});

Promise.all([promise1, promise2, promise3])
  .then((result) => {
    console.log(result);
    console.log('all promises are passed');
  })
  .catch((error) => {
    console.log(error);
    console.log('some promises are failing');
  });

//Promise.race();
//doesn't matter which is getting a resolved or rejected, whoever is winning the race, will get the output according to then and catch.

console.log('========All resolved promises==========');

let p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('p1 is resolved');
  }, 2000);
});
let p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('p2 is resolved');
  }, 4000);
});

let p3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('p3 is resolved');
  }, 6000);
});

Promise.race([p1, p2, p3])
  .then((result) => {
    console.log(result); //p1 is resolved
  })
  .catch((error) => {
    console.log(error);
  });

console.log('========One promise is rejected==========');

let q1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('q1 is resolved');
  }, 2000);
});
let q2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('q2 is resolved');
  }, 4000);
});

let q3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject('q3 is rejected');
  }, 1000);
});

Promise.race([q1, q2, q3])
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error); //q3 is rejected
  });

console.log('===all promises are having same timeout===');

let j1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('j1 is resolved');
  }, 2000);
});
let j2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('j2 is resolved');
  }, 2000);
});

let j3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('j3 is resolved');
  }, 2000);
});

Promise.race([j1, j2, j3])
  .then((result) => {
    console.log(result); //j1 is resolved
  })
  .catch((error) => {
    console.log(error);
  });
