// console.log('script start');

// setTimeout(function () {
//   console.log('setTimeout---0');
// }, 0);

// setTimeout(function () {
//   console.log('setTimeout---200');
//   setTimeout(function () {
//     console.log('inner-setTimeout---0');
//   });
//   Promise.resolve().then(function () {
//     console.log('promise5');
//   });
// }, 200);

Promise.resolve()
  .then(function () {
    console.log('resolved 1');
    setTimeout(() => {
      console.log('promise1');
    }, 0);
  })
  .then(function () {
    console.log('resolved 2');
    console.log('promise2');
  });
Promise.resolve().then(function () {
  console.log('promise3');
});
console.log('script end');

// start  end promise1 promise3 promise2 setTImeout-0 settimeout-200 promise5 innersettime-0

// end  3 2 1
