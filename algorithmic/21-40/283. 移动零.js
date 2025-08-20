// 给定一个数组 nums，编写一个函数将所有 0 移动到数组的末尾，同时保持非零元素的相对顺序。

// 请注意 ，必须在不复制数组的情况下原地对数组进行操作。
/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
// var moveZeroes = function (nums) {
//   for (let i = 0; i < nums.length; i++) {
//     let j = i + 1;
//     if (nums[i] === 0) {
//       while (nums[j] === 0) {
//         j++;
//       }
//       if (j > nums.length - 1) {
//         break;
//       } else {
//         nums[i] = nums[j];
//         nums[j] = 0;
//       }
//     }
//   }
// };

const moveZeroes = function (nums) {
  let nonZeroPosition = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      nums[nonZeroPosition] = nums[i];
      nonZeroPosition++;
    }
  }

  while (nonZeroPosition < nums.length) {
    nums[nonZeroPosition] = 0;
    nonZeroPosition++;
  }
};

const arr = [0, 1, 0, 3, 12];

moveZeroes(arr);
console.log(arr);
