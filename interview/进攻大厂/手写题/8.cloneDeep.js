
// function cloneDeep(obj) {
//   return JSON.parse(JSON.stringify(obj));
// }

// console.log(cloneDeep(oldObj));



// function cloneDeep(target) {

//   if (typeof target !== 'object' || target === null) return target;

//   let copy = {}

//   if (target instanceof Array) {
//     copy = []
//   }

//   for (const key in target) {
//     if (target.hasOwnProperty(key)) {
//       copy[key] = cloneDeep(target[key]);
//     }
//   }

//   return copy
// }

// const a = {
//   name: 'max',
//   age: [1, 2, 3],
//   school: {
//     name: 'sdju'
//   }
// }

// const b = cloneDeep(a)
// console.log(b)
// console.log(b === a)


const isObject = (target) => (typeof target === 'object' || typeof target === 'function') && target !== null;

const cloneDeep = (target, map = new WeakMap()) => {

  if (map.get(target)) return target

  if (isObject(target)) {
    map.set(target, true);

    const cloneTarget = Array.isArray(target) ? [] : {};

    for (let prop in target) {
      if (target.hasOwnProperty(prop)) {
        cloneTarget[prop] = cloneDeep(target[prop], map);
      }
    }
    return cloneTarget;

  } else {
    return target
  }
}

const a = { val: 2 };
a.target = a;
let newA = cloneDeep(a);
console.log(newA.target)