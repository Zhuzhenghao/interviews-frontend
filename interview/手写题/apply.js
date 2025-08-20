Function.prototype.call = function (context = window, ...args) {
  if (typeof this !== 'function') {
    throw new TypeError('Type Error');
  }
  const fn = Symbol('fn');
  context[fn] = this;
  const res = context[fn](...args);
  delete context[fn];
  return res;
};

Function.prototype.apply = function () {};

Function.prototype.bind = function (context, ...args) {
  if (typeof this !== 'function') {
    throw new Error('Type Error');
  }
  const self = this;
  return function F() {
    if (this instanceof F) {
      return new self(...args, ...arguments);
    }
    return self.apply(context, ...args, ...arguments);
  };
};
