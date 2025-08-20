// 编写一个函数来查找字符串数组中的最长公共前缀。
// 如果不存在公共前缀，返回空字符串 ""。

// 示例 1：

// 输入：strs = ["flower","flow","flight"]
// 输出："fl"

// 示例 2：

// 输入：strs = ["dog","racecar","car"]
// 输出：""
// 解释：输入不存在公共前缀。

// 解法一：纵向扫描
function longestCommonPrefix1(strs) {
  if (!strs || strs.length === 0) return "";
  if (strs.length === 1) return strs[0];

  // 以第一个字符串为基准，逐个字符比较
  for (let i = 0; i < strs[0].length; i++) {
    const char = strs[0][i];
    // 比较其他所有字符串的相同位置
    for (let j = 1; j < strs.length; j++) {
      // 如果已经到达某个字符串的末尾 或 字符不相同
      if (i === strs[j].length || strs[j][i] !== char) {
        return strs[0].substring(0, i);
      }
    }
  }
  return strs[0];
}

// 解法二：横向扫描
function longestCommonPrefix2(strs) {
  if (!strs || strs.length === 0) return "";

  // 以第一个字符串为基准
  let prefix = strs[0];

  // 逐个比较字符串
  for (let i = 1; i < strs.length; i++) {
    // 不断缩短prefix，直到它是当前字符串的前缀
    while (strs[i].indexOf(prefix) !== 0) {
      prefix = prefix.substring(0, prefix.length - 1);
      if (prefix === "") return "";
    }
  }

  return prefix;
}

// 这两种解法的说明：
// 纵向扫描法（longestCommonPrefix1）：
// 以第一个字符串为基准，逐个字符进行比较
// 对于每个位置，比较所有字符串在该位置的字符是否相同
// 时间复杂度：O(S)，其中 S 是所有字符串中字符数量的总和
// 横向扫描法（longestCommonPrefix2）：
// 以第一个字符串作为初始前缀
// 依次将前缀与每个字符串进行比较
// 如果前缀不匹配，就缩短前缀直到匹配
// 时间复杂度：O(S)，其中 S 是所有字符串中字符数量的总和