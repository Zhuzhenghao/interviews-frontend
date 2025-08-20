// 详解 JS 柯里化，实现 add(1, 2)(3)(4, ...)(5, ...)... 无限累加函数
// const curry_add = (...a) => {
//   let num = a.reduce((sum = 0, cur) => (sum += cur));
//   const child_curry_add = (...b) => {
//     if (b.length === 0) {
//       return num;
//     }
//     num += b.reduce((sum = 0, cur) => (sum += cur));
//     return child_curry_add;
//   };

//   return child_curry_add;
// };

// console.log(curry_add(1, 5, 6)(2, 3)(3)(4)());

// console.log(
//   curry_add(1)(2)(3)() === 6,
//   curry_add(1, 2, 3)(4)() === 10,
//   curry_add(1)(2)(3)(4)(5)() === 15
// );

// function curry(fn, ...args) {
//   // 获取函数需要的参数长度
//   let length = fn.length;

//   args = args || [];

//   return function () {
//     let subArgs = args.slice(0);
//     subArgs = subArgs.concat(...arguments);

//     // 判断参数的长度是否已经满足函数所需参数的长度
//     if (subArgs.length >= length) {
//       // 如果满足，执行函数
//       return fn.apply(this, subArgs);
//     } else {
//       // 如果不满足，递归返回科里化的函数，等待参数的传入
//       return curry.call(this, fn, ...subArgs);
//     }
//   };
// }

// es6 实现
function curry(fn, ...args) {
  console.log(args);
  return fn.length <= args.length ? fn(...args) : curry.bind(null, fn, ...args);
}

var curry = fn =>
  (judge = (...args) =>
    args.length === fn.length ? fn(...args) : arg => judge(...args, arg));

const add = (a, b, c) => a + b + c;
const curry_add = curry(add, 1);
console.log(curry_add(2)(3));
