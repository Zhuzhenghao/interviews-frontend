/**
  字符串的左旋转操作是把字符串前面的若干个字符转移到字符串的尾部。
  请定义一个函数实现字符串左旋转操作的功能。
  比如，输入字符串"abcdefg"和数字2，该函数将返回左旋转两位得到的结果"cdefgab"。

  示例 1：
  输入: s = "abcdefg", k = 2
  输出: "cdefgab"

  示例 2：
  输入: s = "lrloseumgh", k = 6
  输出: "umghlrlose"

  限制：
  1 <= k < s.length <= 10000
 */

function reverse(word) {
  let chars = word.split('');
  let left = 0,
    right = chars.length - 1;

  while (left < right) {
    [chars[right--], chars[left++]] = [chars[left], chars[right]];
  }

  return chars.join('');
}

function solution(str, n) {
  const left = reverse(str.substring(0, n));
  const right = reverse(str.substring(n, str.length));
  return reverse(left + right);
}

let s = 'abcdefg',
  k = 3;

// console.log(solution(s, k));

var reverseLeftWords = function (s, n) {
  const length = s.length;
  let i = 0;
  while (i < length - n) {
    s = s[length - 1] + s;
    i++;
  }
  return s.slice(0, length);
};

console.log(reverseLeftWords(s, k));
