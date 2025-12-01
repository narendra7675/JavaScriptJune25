//sync - async activities:

//task: async steps --> execute all the async steps in a particular sequence
//step1 - I
//step2 - IV
//step3 - II
//step4 - V
//step5 - I

//Async -- parallel
//1. startMachine -- 5 sec
//2. boilWater -- 3 sec
//3. addCoffeePowder -- 4 sec
//4. pourInCup -- 2 sec
//5. serveCoffee -- 1 sec

//async -- functions: having its own timeout
function startMachine(callback) {
  setTimeout(() => {
    console.log('1.Machine started');
    callback();
  }, 5000);
}

function boilWater(callback) {
  setTimeout(() => {
    console.log('2.water is boiled');
    callback();
  }, 3000);
}

function addCoffeePowder(callback) {
  setTimeout(() => {
    console.log('3.Coffee powder added');
    callback();
  }, 2000);
}

function pourInCup(callback) {
  setTimeout(() => {
    console.log('4.Poured in cup');
    callback();
  }, 2500);
}

function serveCoffee(callback) {
  setTimeout(() => {
    console.log('5. coffee is served');
    callback();
  }, 500);
}

// startMachine(()=>{});
// boilWater(()=>{});
// addCoffeePowder(()=>{});
// pourInCup(()=>{});
// serveCoffee(()=>{});

// //output:
// 5. coffee is served
// 3.Coffee powder added
// 4.Poured in cup
// 2.water is boiled
// 1.Machine started

//callback hell: pyramid of doom...worst way of writing code...
startMachine(() => {
  boilWater(() => {
    addCoffeePowder(() => {
      pourInCup(() => {
        serveCoffee(() => {
          console.log('hey!! your coffee is ready...enjoy!!!');
        });
      });
    });
  });
});

//output:
// 1.Machine started
// 2.water is boiled
// 3.Coffee powder added
// 4.Poured in cup
// 5. coffee is served
// hey!! your coffee is ready...enjoy!!!

//In order to solve the problem(to solve callback hell), we have to start using the promises.
