// 元编程：对编程语言进行编程

// var target = function () {
//   return 'I am the target';
// };

// var p = new Proxy(target, {
//   apply: function () {
//     return 'I am the proxy';
//   },
// });

// console.log(p());

// function sum(left, right) {
//   return left + right;
// }
// var sumProxy = new Proxy(sum, {
//   apply(target, ctx, args) {
//     console.log(target == sum, ctx, args);
//     return Reflect.apply(...arguments) * 2;
//   },
// });
// sumProxy(1, 2); // 6
// sumProxy.call(null, 5, 6); // 22
// sumProxy.apply(null, [7, 8]); // 30

function makeObservable(target) {
  let handlers = [];
  target.observe = function (handler) {
    handlers.push(handler);
  };

  /* your code */
  return new Proxy(target, {
    set(target, key, value) {
      let success = Reflect.set(...arguments);
      if (success) {
        handlers.forEach((fn) => {
          fn(key, value);
        });
      }
      return success;
    },
  });
}

let user = {};
user = makeObservable(user);

user.observe((key, value) => {
  console.log(`SET ${key}=${value}`);
});

user.name = 'John'; // alerts：设置 name 属性为 John
