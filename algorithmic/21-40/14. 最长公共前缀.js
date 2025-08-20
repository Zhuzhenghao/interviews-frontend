// 编写一个函数来查找字符串数组中的最长公共前缀。

// 如果不存在公共前缀，返回空字符串 ""。

// 示例 1：

// 输入：strs = ["flower","flow","flight"]
// 输出："fl"
// 示例 2：

// 输入：strs = ["dog","racecar","car"]
// 输出：""
// 解释：输入不存在公共前缀。

/**
 * @param {string[]} strs
 * @return {string}
 */
// var longestCommonPrefix = function (strs) {
//   if (!strs.length) return '';

//   let prefix = strs[0];

//   for (let i = 0; i < strs.length; i++) {
//     prefix = getPrefix(prefix, strs[i]);
//   }

//   return prefix;
// };

// const getPrefix = (left, right) => {
//   let prefix = '';

//   for (let i = 0; i < left.length; i++) {
//     if (left[i] === right[i]) {
//       prefix += left[i];
//     } else {
//       break;
//     }
//   }

//   return prefix;
// };

var longestCommonPrefix = function (strs) {
  // 边界情况：空数组返回空字符串
  if (!strs || strs.length === 0) return '';
  // 只有一个字符串，返回该字符串
  if (strs.length === 1) return strs[0];

  // 找到最短字符串长度
  let minLen = Math.min(...strs.map(s => s.length));

  // 纵向比较每个字符
  for (let i = 0; i < minLen; i++) {
    let char = strs[0][i]; // 以第一个字符串的字符为基准
    for (let j = 1; j < strs.length; j++) {
      if (strs[j][i] !== char) {
        // 发现不同字符，返回前缀
        return strs[0].substring(0, i);
        
      }
    }
  }

  // 如果循环结束，返回最短长度的前缀
  return strs[0].substring(0, minLen);
};
