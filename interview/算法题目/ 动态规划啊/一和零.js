function solution(strs, m, n) {
  let dp = new Array(strs.length + 1)
    .fill()
    .map(() => new Array(m + 1).fill().map(() => new Array(n + 1).fill(0)));

  for (let i = 1; i <= strs.length; i++) {
    let zeros = 0,
      ones = 0;

    for (const s of strs[i - 1]) {
      if (s === '0') {
        zeros++;
      } else {
        ones++;
      }
    }

    for (let j = 0; j <= m; j++) {
      for (let k = 0; k <= n; k++) {
        if (j < zeros || k < ones) {
          dp[i][j][k] = dp[i - 1][j][k];
        } else {
          dp[i][j][k] = Math.max(
            dp[i - 1][j][k],
            1 + dp[i - 1][j - zeros][k - ones]
          );
        }
      }
    }
  }

  console.log(dp);

  return dp[strs.length - 1][m][n];
}
let strs = ['10', '0001', '111001', '1', '0'],
  m = 5,
  n = 3;
solution(strs, m, n);
