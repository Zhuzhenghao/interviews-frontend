setTimeout(() => {
  console.log('setTimeout1');
  Promise.resolve().then((data) => {
    console.log(222);
  });
}, 2000);
setTimeout(() => {
  console.log('setTimeout2');
});
Promise.resolve().then((data) => {
  console.log(111);
});


// 111 setTimeout2  setTimeout1 222
