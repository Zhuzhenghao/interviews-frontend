function myInstanceof(instance, constructor) {
  let proto = instance;
  while (proto) {
    if (proto === constructor.prototype) {
      return true;
    }
    proto = Object.getPrototypeOf(instance);
    console.log(proto);
  }
  return false;
}

const array = [12];

console.log(Object.getPrototypeOf(array));
console.log(array instanceof Array);
console.log(myInstanceof(array, Array));
