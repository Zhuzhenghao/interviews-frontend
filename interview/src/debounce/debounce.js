function debounce(func, await) {
  let timeout = null;
  return function () {
    let context = this;
    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(() => {
      func.apply(context, [...arguments]);
    }, await);
  };
}

function throttle(fn, delay) {
  return (args) => {
    if (fn.id) return;

    fn.id = setTimeout(() => {
      fn.call(this, args);
      clearTimeout(fn.id);
      fn.id = null;
    }, delay);
  };
}

function throttle(fn, delay) {
  let last = 0;

  return (args) => {
    let now = Date.now();

    if (now > last + delay) {
      fn.call(fn, args);
      last = now;
    }
  };
}

function throttle(fn, delay) {
  let last;
  return (args) => {
    let now = Date.now();

    if (last && now < last + delay) {
      clearTimeout(fn.id);
      fn.id = setTimeout(() => {
        fn.call(this, args);
        last = now;
      }, delay);
    } else {
      fn.call(this, args);
      last = now;
    }
  };
}
