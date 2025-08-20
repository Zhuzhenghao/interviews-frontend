/**
斐波那契数，通常用 F(n) 表示，形成的序列称为 斐波那契数列 。该数列由 0 和 1 开始，后面的每一项数字都是前面两项数字的和。
也就是： F(0) = 0，F(1) = 1 F(n) = F(n - 1) + F(n - 2)，其中 n > 1 给你n ，请计算 F(n) 。

示例 1： 输入：2 输出：1 解释：F(2) = F(1) + F(0) = 1 + 0 = 1

示例 2： 输入：3 输出：2 解释：F(3) = F(2) + F(1) = 1 + 1 = 2

示例 3： 输入：4 输出：3 解释：F(4) = F(3) + F(2) = 2 + 1 = 3

提示：

0 <= n <= 30
 */

// dp[i] 代表第i个数字的值
// dp[i] = dp[i-1] + dp[i-2]
// 初始化 dp[0] = 0; dp[1] = 1
// 递归解法
function fib(i) {
  if (i === 0) {
    return 0;
  }

  if (i === 1) {
    return 1;
  }

  return fib(i - 1) + fib(i - 2);
}

// 迭代的方式
function fib2(target) {
  let dp = [];
  dp[0] = 0;
  dp[1] = 1;

  for (let i = 2; i <= target; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }

  return dp[dp.length - 1];
}

// 迭代的方式
function fib3(target) {
  let dp = [];
  dp[0] = 0;
  dp[1] = 1;

  for (let i = 2; i <= target; i++) {
    [dp[0], dp[1]] = [dp[1], dp[0] + dp[1]];
  }

  return dp[1];
}

console.log(fib2(10), fib3(10));

// 由于递归有大量的重复计算，缓存计算出来的值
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
