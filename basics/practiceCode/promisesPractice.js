let myPromise = new Promise((resolve, reject) => {
  let success = true;
  if (success) {
    resolve('cake is ready');
  } else {
    reject('cake is not ready');
  }
});

myPromise
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log('anyway, lets start a party');
  });
