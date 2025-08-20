// 实现add(1)(2)(3,4)=10

function add() {
  const args = [...arguments]; // closure
  function fn() {
    if (!arguments.length) {
      return args.reduce((sum, cur) => sum + cur);
    }
    args.push(...arguments);
    console.log(args);
    return fn;
  }

  return fn;
}

console.log(add(1)(2)(4)(5, 6)());
