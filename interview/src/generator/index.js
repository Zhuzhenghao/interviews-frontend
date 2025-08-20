function* helloWorldGenerator() {
  yield 'hello';
  yield 'world';
  return 'ending';
}

const hw = helloWorldGenerator();

console.log(hw.next());
console.log(hw.next());
console.log(hw.next());
