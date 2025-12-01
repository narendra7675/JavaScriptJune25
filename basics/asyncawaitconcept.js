function getUser() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let success = false;
      if (success) {
        resolve('naveen');
      } else {
        reject('404 not found');
      }
    }, 3000);
  });
}

//calling the function -- return promise
// getUser()
//   .then((user) => {
//     console.log(user);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

async function showUserDetails() {
  try {
    console.log('getting user info'); //getting user info
    let user = await getUser(); //user will be updated only when promise is resolved:
    console.log('User name: ' + user);
  } catch (error) {
    console.log(error); //404 not found
  }
}
showUserDetails();
