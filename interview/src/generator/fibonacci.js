// function* fibonacci() {
//   let [prev, curr] = [0, 1];

//   for (;;) {
//     yield curr;
//     [prev, curr] = [curr, prev + curr];
//   }
// }

// for (let n of fibonacci()) {
//   if (n > 1000000000) break;
//   console.log(n);
// }

// fibonacci(5)=fibonacci(4)+fibonacci(3)
// [1, 1, 2];
// 动态规划
// function fibonacci(count) {
//   if (count === 1 || count === 2) {
//     return 1;
//   }
//   return fibonacci(count - 1) + fibonacci(count - 2);
// }

// console.log(fibonacci(3));

function fibonacci(n) {
  function fib(n, v1, v2) {
    if (n === 1) {
      return v1;
    }
    if (n === 2) {
      return v2;
    } else {
      return fib(n - 1, v2, v1 + v2);
    }
  }
  return fib(n, 1, 1);
}

console.log(fibonacci(10));

// fib(10, 1, 1);
// fib(9, 1, 2);
// fib(8, 2, 3);
// fib(7, 3, 5);
// fib(6, 5, 8);
// fib(5, 8, 13);
// fib(4, 13, 21);
// fib(3, 21, 34);
// fib(2, 34, 55);
