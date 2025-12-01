async function fetchData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('fetching the data');
      resolve(100);
    }, 2000);
  });
}

//calling function:
let data = await fetchData();
console.log(data);

async function getUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: 1, name: 'narendra' });
    }, 2000);
  });
}

let user = await getUser();
console.log(user); //{ id: 1, name: 'narendra' }

//*************** */
//return: array of orders object:

async function getOrders() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { orderId: 101, item: 'Laptop' },
        { orderId: 102, item: 'Keyboard' },
      ]);
    }, 1500);
  });
}

let orders = await getOrders();
console.log(orders);
console.log(typeof(orders));//object
// [
//   { orderId: 101, item: 'Laptop' },
//   { orderId: 102, item: 'Keyboard' }
// ]
