Promise.resolve(
  new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('ok');
    }, 2000);
  })
).then((res) => {
  console.log(res);
});

Promise.resolve(2).then((res) => {
  console.log(res);
});

console.log(Promise.resolve(2));
