import { def } from './utils.js';

const arrayPrototype = Array.prototype;

export const arrayMethods = Object.create(arrayPrototype);

const methodsNeedChange = [
  'push',
  'pop',
  'shift',
  'unshift',
  'splice',
  'sort',
  'reverse',
];

methodsNeedChange.forEach((methodName) => {
  const original = arrayPrototype[methodName];
  def(
    arrayMethods,
    methodName,
    function () {
      console.log('啦啦啦');
      original.apply(this, arguments);
    },
    false
  );
});
