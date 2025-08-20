function* f() {
  for (let i = 0; true; i++) {
    var reset = yield i;
    console.log('reset', reset);
    if (reset) {
      i = -2;
    }
  }
}

var g = f();

// yield表达式本身没有返回值，或者说总是返回undefined。
// next方法可以带一个参数，该参数就会被当作`上一个yield`表达式的返回值。
// console.log(g.next()); // { value: 0, done: false }
// console.log(g.next(true)); // { value: 1, done: false }

// console.log(g.next()); // { value: 1, done: false }
// console.log(g.next(true)); // { value: 0, done: false }
// console.log(g.next());

function* foo(x) {
  var y = 2 * (yield x + 1); // {value:6, done: false}
  var z = yield y / 3;
  return x + y + z;
}

var a = foo(5);
a.next();
a.next();
a.next();

var b = foo(5);
b.next();
b.next(12);
b.next(13);

function* dataConsumer() {
  console.log('Started');
  console.log(`1. ${yield}`);
  console.log(`2. ${yield}`);
  return 'result';
}

let genObj = dataConsumer();
console.log(genObj.next());
// Started {value: undefined, done: false}
console.log(genObj.next('a'));
// 1. a {value: undefined, done: false}
console.log(genObj.next('b'));
// 2. b {value: 'resule, done: true}
