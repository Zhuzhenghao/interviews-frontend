let K = 9;
let values = [1, 4, 4, 5, 7];
let weights = [1, 2, 3, 4, 5];

let dp = new Array(values.length).fill(0).map(() => new Array(K + 1).fill(0));

// 填充第一列
for (let i = 0; i < values.length; i++) {
  dp[i][0] = 0;
}

// 填充第一层
for (let j = 1; j <= K; j++) {
  if (weights[0] <= j) {
    dp[0][j] = weights[0];
  } else {
    dp[0][j] = dp[0][j - 1];
  }
}

for (let i = 1; i < values.length; i++) {
  for (let j = 1; j <= K; j++) {
    // 放不进去
    if (weights[i] > j) {
      dp[i][j] = dp[i - 1][j];
    } else {
      dp[i][j] = Math.max(dp[i - 1][j], values[i] + dp[i - 1][j - weights[i]]);
    }
  }
}

// 开始疯狂计算

console.log(JSON.stringify(dp));

[
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [0, 1, 4, 5, 5, 5, 5, 5, 5, 5],
  [0, 1, 4, 5, 5, 8, 9, 9, 9, 9],
  [0, 1, 4, 5, 5, 8, 9, 10, 10, 13],
  [0, 1, 4, 5, 5, 8, 9, 11, 12, 13],
];
