/**
283. 移动零

给定一个数组 nums，编写一个函数将所有 0 移动到数组的末尾，同时保持非零元素的相对顺序。

请注意 ，必须在不复制数组的情况下原地对数组进行操作。

示例 1:

输入: nums = [0,1,0,3,12]
输出: [1,3,12,0,0]
示例 2:

输入: nums = [0]
输出: [0]
 

提示:

1 <= nums.length <= 104
-231 <= nums[i] <= 231 - 1
 */

// i 向后找到 第一个 0，j 向后找到非 0，交换位置
function moveZeroes(nums) {
  let i = 0;
  let j = 0;
  while (j < nums.length) {
    if (nums[j] === 0) j++;

    if (nums[j] !== undefined && nums[j] !== 0) {
      [nums[i], nums[j]] = [nums[j], nums[i]];
      i++;
      j++;
    }
  }

  return nums;
}

const nums = [1, 0, 1, 0, 3, 12];
moveZeroes(nums);
console.log(nums);
