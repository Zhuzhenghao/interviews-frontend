/**
 * 给你一个整数 x ，如果 x 是一个回文整数，返回 true ；否则，返回 false 。
 * 回文数是指正序（从左向右）和倒序（从右向左）读都是一样的整数。例如，121 是回文，而 123 不是。
 */

function isPalindrome(x) {
  x = x.toString();
  return x.split('').reverse().join('') === x;
}

// 双指针
function isPalindrome(x) {
  x = x.toString();
  let left = 0;
  let right = x.length - 1;

  while (left < right) {
    if (x[left++] !== x[right--]) return false;
  }
  return true;
}

test('-121', () => {
  expect(isPalindrome('-121')).toBe(false);
});

test('', () => {
  expect(isPalindrome('ada')).toBe(true);
});
