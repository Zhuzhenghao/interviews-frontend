function solution(weights, values, size) {
  let dp = new Array(weights.length + 1)
    .fill()
    .map(() => new Array(size + 1).fill(0));

  for (let i = 1; i <= weights.length; i++) {
    for (let j = 1; j <= size; j++) {
      dp[i][j] = dp[i - 1][j];
      let k = 1;
      while (k * weights[i - 1] <= j) {
        dp[i][j] = Math.max(
          dp[i][j],
          k * values[i - 1] + dp[i][j - k * weights[i - 1]]
        );
        k++;
      }
    }
  }

  console.log(dp);
}

let weights = [1, 3, 4];
let values = [2, 5, 10];
let size = 6;

solution(weights, values, size);

function test_completePack1() {
  let weight = [1, 3, 4];
  let value = [2, 5, 10];
  let bagWeight = 6;
  let dp = new Array(bagWeight + 1).fill(0);
  for (let i = 0; i <= weight.length; i++) {
    for (let j = weight[i]; j <= bagWeight; j++) {
      dp[j] = Math.max(dp[j], dp[j - weight[i]] + value[i]);
    }
  }
  console.log(dp);
}

test_completePack1();
