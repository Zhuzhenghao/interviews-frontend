function mySetInterVal(fn, a, b) {
  let timer = {};
  function loop(fn, a, b) {
    timer.id = setTimeout(() => {
      console.log(a);
      fn.call(this);
      loop(fn, a + b, b);
    }, a);
  }

  loop(fn, a, b);

  return timer;
}

function myClear(timer) {
  clearTimeout(timer.id);
}

//test
const timer = mySetInterVal(
  () => {
    console.log('run');
  },
  100,
  200
);
setTimeout(() => myClear(timer), 2000);
