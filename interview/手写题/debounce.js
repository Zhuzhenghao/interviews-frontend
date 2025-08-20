function debounce(callback, delay) {
  let timer = null;
  return function () {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      callback.call(this, arguments);
    }, delay);
  };
}

function throttle(callback, time) {
  let flag = true;
  return function () {
    if (!flag) return;
    flag = false;

    setTimeout(() => {
      callback.call(this, arguments);
      flag = true;
    }, time);
  };
}
