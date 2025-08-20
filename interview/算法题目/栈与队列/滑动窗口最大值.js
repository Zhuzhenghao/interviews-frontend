/**
  给定一个数组 nums，有一个大小为 k 的滑动窗口从数组的最左侧移动到数组的最右侧。你只可以看到在滑动窗口内的 k 个数字。滑动窗口每次只向右移动一位。

  返回滑动窗口中的最大值。

  进阶：

  你能在线性时间复杂度内解决此题吗？
 */
function maxSlidingWindow(nums, k) {
  let q = [];
  const ans = [];
  for (let i = 0; i < nums.length; i++) {
    while (q.length && nums[i] >= nums[q[q.length - 1]]) {
      q.pop();
    }
    q.push(i);
    if (q[0] <= i - k) {
      q.shift();
    }
    if (i >= k - 1) {
      ans.push(nums[q[0]]);
    }
  }
  return ans;
}

console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3));
