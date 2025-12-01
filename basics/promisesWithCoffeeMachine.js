console.log('when all promises are resolved');
//Asynchronous function to get the coffee: it can be async but its not mandatory to write.

async function startMachine() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('1.Machine started');
      resolve();
    }, 5000);
  });
}

function boilWater() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('2.water is boiled');
      resolve();
    }, 3000);
  });
}

function addCoffeePowder() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('3.Coffee powder added');
      resolve();
    }, 2000);
  });
}

function pourInCup() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('4.Poured in cup');
      resolve();
    }, 2500);
  });
}

function serveCoffee() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('5. coffee is served');
      resolve();
    }, 1000);
  });
}

//calling the function using .then() chaining:
// startMachine()
//   .then(boilWater)
//   .then(addCoffeePowder)
//   .then(pourInCup)
//   .then(serveCoffee)
//   .then((results) => console.log('enjoy your coffee'));

/**
 * either .then chaining or async-await will work, because both are using the same async functions:
 */

//async-await: format:
async function makeCoffee() {
  await startMachine();
  await boilWater();
  await addCoffeePowder();
  await pourInCup();
  await serveCoffee();
  console.log('enjoy your coffee');
}
makeCoffee();

console.log('when any one of the promise is rejected');

function startMachine1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('1.Machine started');
      resolve();
    }, 8000);
  });
}

function boilWater1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('2.water is boiled');
      resolve();
    }, 3000);
  });
}

function addCoffeePowder1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log('3.adding coffee powder rejected');
      reject();
    }, 5000);
  });
}

function pourInCup1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('4.Poured in cup');
      resolve();
    }, 2500);
  });
}

function serveCoffee1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log('5. coffee is not served');
      reject();
    }, 500);
  });
}

//calling the function using .then() chaining:
startMachine1()
  .then(boilWater1)
  .then(addCoffeePowder1)
  .then(pourInCup1)
  .then(serveCoffee1)
  .then((results) => console.log('enjoy your coffee'))
  .catch((error) => console.log('something went wrong: ' + error));

//output:
// 1.Machine started
// 2.water is boiled
// 3.adding coffee powder rejected
// something went wrong: undefined

//async-await:
//AC: fetch the data from API:
//GET call: url
//await json response:
//await read the json:

async function fetchData() {
  console.log('fetching the data');
  let response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
  let data = await response.json();
  console.log('title: ' + data.title);
}
fetchData();

// {
//   "userId": 1,
//   "id": 1,
//   "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
//   "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
// }

async function fetchData1() {
  console.log('fetching the data.... from API');
  let response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
  let data = await response.json();
  console.log('API body: ' + data.body);
}
fetchData1();
