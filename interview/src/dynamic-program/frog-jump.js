/**
 * 问题描述：一只青蛙一次可以跳上1级台阶，也可以跳上2级。求该青蛙跳上一个n级的台阶总共有多少种跳法。
 * dp[n] = dp[n - 1] + dp[n - 2];
 * dp[0] = 0;
 * dp[1] = 1;
 **/
function f(n) {
  if (n <= 2) {
    return n;
  }
  // 先创建一个数组来保存历史数据
  let dp = [];
  // 给出初始值
  // dp[0] = 0;
  dp[1] = 1;
  dp[2] = 2;
  // 通过关系式计算dp[n]
  for (let i = 3; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }

  return dp[n];
}
console.log(f(3));

/**
 * 递归求解
 *  很多重复求职，效率非常低
 */
function f2(n) {
  if (n <= 1) {
    return n;
  }
  return f2(n - 1) + f2(n - 2);
}

// console.log(f2(30));
