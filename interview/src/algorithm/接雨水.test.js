/**
 https://zhuanlan.zhihu.com/p/79811305
 给定 n 个非负整数表示每个宽度为 1 的柱子的高度图，计算按此排列的柱子，下雨之后能接多少雨水。
 上面是由数组 [0,1,0,2,1,0,1,3,2,1,2,1] 表示的高度图，在这种情况下，可以接 6 个单位的雨水（蓝色部分表示雨水）
 示例:
 输入: [0,1,0,2,1,0,1,3,2,1,2,1]
 输出: 6
 */

const target = [0, 1, 0, 4, 5, 6, 2, 1, 0, 1, 3, 2, 1, 2, 1];

function calc(target) {
  const max_left = [];
  const max_right = [];
  /**
   * 计算每根柱子上面可以放的水珠的高度
   */
  const len = target.length;
  let area = 0;
  if (!Array.isArray(target)) return 0;
  for (let i = 0; i < len; i++) {
    max_left[i] = Math.max(...target.slice(0, i));
    max_right[i] = Math.max(...target.slice(i, len - 1));
  }

  for (let i = 0; i < len; i++) {
    if (max_left[i] > target[i] && max_right[i] > target[i]) {
      area += Math.min(max_left[i], max_right[i]) - target[i];
    }
  }

  return area;
}

function trap(target) {
  let left = 0;
  let right = target.length - 1;
  let leftMax = 0;
  let rightMax = 0;
  let storage = 0;

  while (left < right) {
    leftMax = Math.max(leftMax, target[left]);
    rightMax = Math.max(rightMax, target[right]);

    if (leftMax < rightMax) {
      storage += leftMax - target[left];
      left++;
    } else {
      storage += rightMax - target[right];
      right--;
    }
  }

  return storage;
}

test('接雨水2', () => {
  expect(calc(target)).toBe(10);
});
test('接雨水2', () => {
  expect(trap(target)).toBe(10);
});
