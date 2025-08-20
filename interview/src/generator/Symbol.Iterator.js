const myIterable = {};
myIterable[Symbol.iterator] = function* () {
  yield 1;
  yield 2;
  yield 3;
};

for (const iterator of myIterable) {
  console.log(iterator);
}

console.log([...myIterable]);

function* gen() {
  // some code
}

var g = gen();

g[Symbol.iterator]() === g;

function* foo() {
  yield 1;
  yield 2;
  yield 3;
  yield 4;
  yield 5;
  return 6;
}

for (let v of foo()) {
  console.log(v);
}
