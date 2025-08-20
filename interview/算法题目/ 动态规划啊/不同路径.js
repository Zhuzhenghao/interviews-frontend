// 动态规划
function solution(m, n) {
  let dp = new Array(m).fill(0).map(() => new Array(n).fill(0));

  for (let i = 0; i < m; i++) {
    dp[i][0] = 1;
  }

  for (let j = 0; j < n; j++) {
    dp[0][j] = 1;
  }

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
    }
  }

  return dp[m - 1][n - 1];
}
// console.log(solution(3, 3));

// 抽象成一颗二叉树
function dfs(i, j, m, n) {
  if (i > m || j > n) return 0;
  if (i === m && j === n) return 1;
  return dfs(i + 1, j, m, n) + dfs(i, j + 1, m, n);
}

// console.log(dfs(1, 1, 3, 3));

// 数论方法 排列组合的方法，暂时不想

// 有障碍的话，其实就是标记对应的dp table（dp数组）保持初始值(0)就可以了。
// 动态规划
function uniquePathsWithObstacles(obstacleGrid) {
  let m = obstacleGrid.length;
  let n = obstacleGrid[0].length;
  let dp = new Array(m).fill().map(() => new Array(n).fill(0));

  for (let i = 0; i < m && obstacleGrid[i][0] !== 0; i++) {
    dp[i][0] = 1;
  }

  for (let j = 0; j < n && obstacleGrid[0][j] !== 0; j++) {
    dp[0][j] = 1;
  }

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      if (obstacleGrid[i][j] === 0) continue;
      dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
    }
  }

  console.log(JSON.stringify(dp));

  return dp[m - 1][n - 1];
}

let obstacleGrid = [
  [1, 1, 1],
  [1, 0, 1],
  [1, 1, 1],
];
uniquePathsWithObstacles(obstacleGrid);
