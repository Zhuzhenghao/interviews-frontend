// 全排列

function permute(nums) {
  let result = [];
  let path = [];
  let used = new Array(nums.length).fill(false);

  function backtrace() {
    if (path.length === nums.length) {
      console.log('path value', path);
      result.push([...path]);
      return;
    }

    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      console.log(nums[i]);
      path.push(nums[i]);
      used[i] = true;

      backtrace();

      path.pop();
      used[i] = false;
    }
  }

  backtrace();
  return result;
}

const results = permute([1, 2, 3]);
console.log(results);

function generateParenthesis(n) {
  let res = [];

  function backtrace(path, left, right) {
    if (n === left && n === right) {
      res.push(path);
      return;
    }

    if (left < n) backtrace(path + '(', left + 1, right);
    if (left > right) backtrace(path + ')', left, right + 1);
  }

  backtrace('', 0, 0);

  return res;
}

console.log(generateParenthesis(3));
