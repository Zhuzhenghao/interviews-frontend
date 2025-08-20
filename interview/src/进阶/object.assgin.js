const target = { a: 1 };

const source = { b: 2 };

Object.assign(target, source);

console.log(target);

source.c = 1;

console.log(target);
