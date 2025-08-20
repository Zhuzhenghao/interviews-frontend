const a = [1, [2, 3, [4, 5]], 6, [7, 8], [9]];

const flat = function* (a) {
  for (let index = 0; index < a.length; index++) {
    const item = a[index];
    if (typeof item !== 'number') {
      yield* flat(item);
    } else {
      yield item;
    }
  }
};

for (const f of flat(a)) {
  console.log(f);
}

console.log(new Set(flat(a)));
console.log(Array.from(flat(a)));

// function* demo() {
//   console.log('Hello1' + (yield)); // OK
//   console.log('Hello2' + (yield 123)); // OK
// }

// const d = demo();
// console.log(d.next());
// console.log(d.next());
// console.log(d.next());
// console.log(d.next());

function foo(a, b) {
  console.log('foo:a', a);
  console.log('foo:b', b);
}

function* demo() {
  foo(yield 'a', yield 'b'); // OK
  let input = yield; // OK
  console.log(input);
}

const d = demo();
console.log(d.next());
console.log(d.next());
console.log(d.next());
console.log(d.next());
