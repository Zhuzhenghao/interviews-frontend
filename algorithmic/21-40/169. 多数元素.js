// 给定一个大小为 n 的数组 nums ，返回其中的多数元素。多数元素是指在数组中出现次数 大于 ⌊ n/2 ⌋ 的元素。

// 你可以假设数组是非空的，并且给定的数组总是存在多数元素。

/**
 * @param {number[]} nums
 * @return {number}
 */
// var majorityElement = function (nums) {
//   const map = new Map();
//   const majority = nums.length / 2;

//   for (let i = 0; i < nums.length; i++) {
//     if (!map.has(nums[i])) map.set(nums[i], 0);
//     const count = map.get(nums[i]);

//     map.set(nums[i], count + 1);
//     if (map.get(nums[i]) > majority) {
//       return nums[i]
//     }
//   }
// };


const majorityElement = nums => {
  let count = 1;
  let candidate = nums[0];

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] === candidate) {
      count++;
    } else {
      count--;
    }
    if (count === 0) {
      candidate = nums[i];
      count++;
    }
  }

  return candidate;
};

console.log(majorityElement([2,2,1,1,1,2,2]))

