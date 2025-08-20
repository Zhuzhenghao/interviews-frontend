/**
 * 560. 和为 K 的子数组
 * 给你一个整数数组 nums 和一个整数 k ，请你统计并返回 该数组中和为 k 的子数组的个数 。
 * 子数组是数组中元素的连续非空序列。
 *
 * 输入：nums = [1,1,1], k = 2
 * 输出：2
 *
 * 输入：nums = [1,2,3], k = 3
 * 输出：2
 */

function subarraySum(nums, k) {
  // 先求前缀和
  let preSum = [0];

  for (let i = 1; i <= nums.length; i++) {
    preSum.push(preSum[i - 1] + nums[i - 1]);
  }

  console.log(preSum);

  let count = 0;
  let map = new Map();

  for (let i = 0; i < preSum.length; i++) {
    let target = preSum[i] - k;
    if (map.get(target)) {
      count += map.get(target);
    }

    map.set(preSum[i], (map.get(preSum[i]) || 0) + 1);
  }

  return count;
}

let nums = [1, 3, 1, 2];
let k = 3;
console.log(countSubArraysSum(nums, k)); // 2
