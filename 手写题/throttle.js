function throttle(fn, wait) {
  let timer = null;

  return function (...args) {
    let context = this;

    if (!timer) {
      timer = setTimeout(() => {
        fn.apply(context, args);
        timer = null;
      }, wait);
    }
  };
}

function throttle(fn, wait) {
  let lastTime = 0;

  return function (...args) {
    let now = Date.now();
    let context = this;

    if (now - lastTime >= wait) {
      fn.apply(context, args);
      lastTime = now;
    }
  };
}
