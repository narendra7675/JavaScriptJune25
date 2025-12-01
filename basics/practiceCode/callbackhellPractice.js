function startMachine(callback) {
  setTimeout(() => {
    console.log('1.Machine started');
    callback();
  }, 5000);
}

function boilWater(callback) {
  setTimeout(() => {
    console.log('2.Water is boiled');
    callback();
  }, 7000);
}

function addCoffeePowder(callback) {
  setTimeout(() => {
    console.log('3.Coffee Powder is added');
    callback();
  }, 3000);
}
function pourInCup(callback) {
  setTimeout(() => {
    console.log('4.Poured in cup');
    callback();
  }, 2000);
}
function serveCoffee(callback) {
  setTimeout(() => {
    console.log('5.Coffee is served, enjoy your day');
    callback();
  }, 4000);
}

//asynchronous functions:
// startMachine(()=>{});
// boilWater(()=>{});
// addCoffeePowder(()=>{});
// pourInCup(()=>{});
// serveCoffee(()=>{});

//callbackhell or pyramid of doom:
startMachine(() => {
  boilWater(() => {
    addCoffeePowder(() => {
      pourInCup(() => {
        serveCoffee(() => {});
      });
    });
  });
});
