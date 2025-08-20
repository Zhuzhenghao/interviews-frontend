/*
| 下标 i | 0   | 1   | 2   | 3   | 4   | 5   | 6   | 7   | 8   | 9   | 10  |
| ------ | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dp[i]  | —   | —   | 1   | 2   | 4   | 6   |     |     |     |     |     |
*/

function solution(n) {
  //dp[0]、dp[1]是没有意义的
  let dp = new Array(n + 1).fill(0);
  dp[0] = dp[1] = null;
  dp[2] = 1;

  for (let i = 3; i <= n; i++) {
    for (let j = 1; j < i - 1; j++) {
      dp[i] = Math.max(dp[i], j * (i - j), j * dp[i - j]);
    }
  }

  console.log(dp);
}

solution(10);
