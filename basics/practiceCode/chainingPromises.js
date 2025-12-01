function doubleAmount2seconds(x) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(x * 2);
    }, 2000);
  });
}

doubleAmount2seconds(5)
  .then((result) => {
    console.log(result);
    return doubleAmount2seconds(result);
  })
  .then((result1) => {
    console.log(result1);
  })
  .catch((error) => {
    console.log(error);
  });
