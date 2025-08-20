// 在一段时间内，只有最后一次调用生效，前面的调用会被忽略。

function debounce(func, wait) {
  let timeout = null;

  return function (...args) {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      func.apply(this, args);
    }, wait);
  };
}
