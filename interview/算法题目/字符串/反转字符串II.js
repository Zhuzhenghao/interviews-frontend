/**
给定一个字符串 s 和一个整数 k，你需要对从字符串开头算起的每隔 2k 个字符的前 k 个字符进行反转。

如果剩余字符少于 k 个，则将剩余字符全部反转。

如果剩余字符小于 2k 但大于或等于 k 个，则反转前 k 个字符，其余字符保持原样。

示例:

输入: s = "abcdefg", k = 2
输出: "bacdfeg"
 */

function reverse(words, k) {
  words = words.split('');
  for (let i = 0; i < words.length; i += 2 * k) {
    let left = i;
    let right = words.length - left < k ? words.length - 1 : k + i - 1;
    while (left < right) {
      [words[right--], words[left++]] = [words[left], words[right]];
    }
  }

  return words.join('');
}

let s = 'abcdefg',
  k = 2;

console.log(reverse(s, k));
