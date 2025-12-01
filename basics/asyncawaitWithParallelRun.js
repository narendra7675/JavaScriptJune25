async function getUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: 1, name: 'narendra' });
    }, 1500);
  });
}

async function getOrders() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { orderId: 101, item: 'Laptop' },
        { orderId: 102, item: 'Keyboard' },
      ]);
    }, 2000);
  });
}

//task: run these two functions in a  parallel mode:
// let myUser = getUser(); -->2sec
// let myOrders = getOrders();--> 1.5sec
//myUser and myOrders are Promises here.
//Time taken: max(2, 1.5)--> 2sec

// let [user, orders] = await Promise.all([myUser, myOrders]);
// console.log(user);//{ id: 1, name: 'narendra' }
// console.log(orders);
// [
//   { orderId: 101, item: 'Laptop' },
//   { orderId: 102, item: 'Keyboard' }
// ]

// let data = await Promise.all([myUser, myOrders]);
// console.log(data);
//In the full array, we have myUser & myOrders information.
// [
//   { id: 1, name: 'narendra' },
//   [
//     { orderId: 101, item: 'Laptop' },
//     { orderId: 102, item: 'Keyboard' }
//   ]
// ]

//case2:
let myUser = await getUser();
let myOrders = await getOrders();
//myUser & myOrders are values. Because we are calling them with await.
//Time taken: 2sec+1.5sec = 3.5sec

let data = await Promise.all([myUser, myOrders]);
console.log(data);

//3. don't wait for anything, just proceed: don't use await while calling:

function sendEmailNotification(emailId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`email has been sent to ${emailId}`);
      resolve(true);
    }, 5000);
  });
}

//calling:
sendEmailNotification('aditya@yopmail.com');
console.log('checkout the order...DONE!!!');

// output:
// checkout the order...DONE!!!
// email has been sent to aditya@yopmail.com

// it's sending the email notification and without waiting whether email is actually sent or not, we are printing the checkout the order...DONE!!!
// may be email is taking sometime to send, without no wait, printing a final message. */

// function sendEmailNotification(emailId){
//     return new Promise(resolve =>{
//         setTimeout(() => {
//             console.log(`email has been sent to ${emailId}`);
//             resolve(true);
//         }, 5000);
//     })
// }

// //calling:
// let isEmailSent = sendEmailNotification('aditya@yopmail.com');//this is not value, it's a promise.
// console.log(isEmailSent);
// console.log('checkout the order...DONE!!!');

//output:
//**
// Promise { <pending> }
// checkout the order...DONE!!!
// email has been sent to aditya@yopmail.com
