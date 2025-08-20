function solution(amount, coins) {
  let dp = Array.from(new Array(coins.length + 1), () =>
    new Array(amount + 1).fill(0)
  );

  for (let i = 0; i <= coins.length; i++) {
    dp[i][0] = 1;
  }

  for (let i = 1; i <= coins.length; i++) {
    for (let j = 1; j <= amount; j++) {
      if (coins[i - 1] > j) {
        dp[i][j] = dp[i - 1][j];
      } else {
        dp[i][j] = dp[i - 1][j] + dp[i][j - coins[i - 1]];
      }
    }
  }

  console.log(dp);
}

// 使用一维数组来解决呢？
// 因为以前的数据，其实不需要了，而且dp[i][j]最少是等于dp[i-1][j]
function solution2(amount, coins) {
  let dp = new Array(amount + 1).fill(0);

  dp[0] = 1;

  for (let i = 0; i < coins.length; i++) {
    for (let j = coins[i]; j <= amount; j++) {
      dp[j] = dp[j] + dp[j - coins[i]];
    }
  }

  console.log(dp);
}

let amount = 5,
  coins = [1, 2, 5];

solution2(amount, coins);
