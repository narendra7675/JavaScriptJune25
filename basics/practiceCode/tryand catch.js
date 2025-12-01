// function userInfo() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       let success = false;
//       if (success) {
//         resolve('narendra');
//       } else {
//         reject('details not found');
//       }
//     }, 5000);
//   });
// }

// async function userDetails() {
//   try {
//     let user = await userInfo();
//     console.log(user);
//   } catch (error) {
//     console.log(error);
//   } finally {
//     console.log('close connection');
//   }
// }

// userDetails();

async function getUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('get user');
      resolve([
        { id: 123, name: 'narendra' },
        { id: 345, name: 'patala' },
      ]);
    }, 2000);
  });
}

let user = await getUser();
console.log(user);
