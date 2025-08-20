// 给定两个字符串形式的非负整数 num1 和num2
// ，计算它们的和并同样以字符串形式返回。

// 你不能使用任何內建的用于处理大整数的库（比如 BigInteger），
// 也不能直接将输入的字符串转换为整数形式。

// 示例 1：

// 输入：num1 = "11", num2 = "123"
// 输出："134"
// 示例 2：

// 输入：num1 = "456", num2 = "77"
// 输出："533"
// 示例 3：

// 输入：num1 = "0", num2 = "0"
// 输出："0"
/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
// var addStrings = function (num1, num2) {
//   const max = Math.max(num1.length, num2.length);
//   num1 = num1.padStart(max, '0');
//   num2 = num2.padStart(max, '0');

//   const num1Arr = num1.split('');
//   const num2Arr = num2.split('');
//   let forward = 0;
//   let result = '';

//   for (let index = num1.length - 1; index >= 0; index--) {
//     const element1 = +num1Arr[index];
//     const element2 = +num2Arr[index];
//     const temp = element1 + element2 + forward;

//     result = (temp % 10) + result;
//     forward = Math.floor(temp / 10);
//   }

//   if (forward > 0) result = forward + result;
//   return result;
// };

const addStrings = (num1, num2) => {
  let i = num1.length - 1;
  let j = num2.length - 1;
  let carry = 0;
  let result = '';

  while (i >= 0 || j >= 0 || carry) {
    let digit1 = i < 0 ? 0 : parseInt(num1[i]);
    let digit2 = j < 0 ? 0 : parseInt(num2[j]);
    const sum = digit1 + digit2 + carry;
    result = (sum % 10) + result;
    carry = Math.floor(sum / 10);

    i--;
    j--;
  }

  return result;
};

let num1 = '1';
let num2 = '9';

console.log(addStrings(num1, num2));
