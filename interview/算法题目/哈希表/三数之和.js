/**
给你一个包含 n 个整数的数组 nums，判断 nums 中是否存在三个元素 a，b，c ，使得 a + b + c = 0 ？请你找出所有满足条件且不重复的三元组。

注意： 答案中不可以包含重复的三元组。

示例：

给定数组 nums = [-1, 0, 1, 2, -1, -4]，

满足要求的三元组集合为： [ [-1, 0, 1], [-1, -1, 2] ]
 */

// 双指针法
function solution(numbers, sum) {
  if (numbers.length < 3) return [];

  let result = new Set();
  numbers.sort();
  for (let i = 0; i < numbers.length; i++) {
    let left = i + 1,
      right = numbers.length - 1;

    while (left < right) {
      let s = numbers[i] + numbers[left] + numbers[right];
      if (s > sum) {
        right--;
        continue;
      }

      if (s < sum) {
        left++;
        continue;
      }

      result.add([numbers[i], numbers[left], numbers[right]].join());
      left++;
      right--;
    }
  }

  return Array.from(result).map((i) => i.split(',').map(Number));
}

let numbers = [-1, 0, 1, 2, -1, -4],
  sum = 0;
console.log(solution(numbers, sum));

[-1, -1, -4, 0, 1, 2];
