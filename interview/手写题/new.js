// function newFunc(construct, ...args) {
//   console.log(args);
//   if (typeof constructor !== 'function' || !construct.prototype) {
//     console.error('type error');
//     return;
//   }
//   let obj = Object.create(construct.prototype);
//   let result = construct.apply(obj, args);
//   if (typeof result === 'object' || typeof result === 'function') {
//     return result;
//   } else {
//     return obj;
//   }
// }

function newFunc(constructor, ...args) {
  const instance = Object.create(constructor.prototype);
  const result = constructor.apply(instance, args);
  console.log(result);

  const isObject = typeof result === 'object' && result !== null;
  const isFunction = typeof result === 'function';
  console.log(isFunction);
  return isObject || isFunction ? result : instance;
}

function Cat(name) {
  this.name = name;
  this.type = 'cat';
  return function () {
    console.log(this);
  };
}

const cat = newFunc(Cat, 'Max');
console.log(cat);

console.log(new Cat('hello')());
