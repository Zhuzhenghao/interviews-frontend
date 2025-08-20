/*
[0,4]
[1,3]
[2,2]
[3,1]
[4,0]
*/
function solution(n) {
  let dp = new Array(n + 1).fill(0);
  dp[0] = 1;

  for (let i = 1; i <= n; i++) {
    for (let j = 0; j < i; j++) {
      dp[i] += dp[j] * dp[i - j - 1];
    }
  }

  console.log(JSON.stringify(dp));
}

solution(10);
