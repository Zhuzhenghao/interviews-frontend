const arrayLike = {
  0: 1,
  1: 2,
  length: 2,
};

console.log(Array.from(arrayLike));

console.log(Array.prototype.slice.call(arrayLike, 0));

console.log([...arrayLike]);
