/**
  给定一个字符串，逐个翻转字符串中的每个单词。

  示例 1：
  输入: "the sky is blue"
  输出: "blue is sky the"

  示例 2：
  输入: "  hello world!  "
  输出: "world! hello"
  解释: 输入字符串可以在前面或者后面包含多余的空格，但是反转后的字符不能包括。

  示例 3：
  输入: "a good   example"
  输出: "example good a"
  解释: 如果两个单词间有多余的空格，将反转后单词间的空格减少到只含一个。
 */

function removeExtraSpaces(str) {
  let chars = str.split('');

  let left = (right = 0);

  while (right < str.length) {
    if (chars[right] === ' ' && (chars[right - 1] === ' ' || right === 0)) {
      right++;
    } else {
      chars[left++] = chars[right++];
    }
  }

  chars.length = left;

  return chars;
}

function reverseWords(chars) {
  let left = 0;
  let right = chars.length - 1;
  while (left < right) {
    [chars[right--], chars[left++]] = [chars[left], chars[right]];
  }

  left = 0;
  right = 0;
  let tmp = 0;
  while (right < chars.length) {
    if (chars[right + 1] !== ' ' && right !== chars.length - 1) {
      right++;
    } else {
      tmp = right + 2;
      while (left < right) {
        [chars[right--], chars[left++]] = [chars[left], chars[right]];
      }
      left = tmp;
      right = tmp;
    }
  }

  return chars.join('');
}

let s = 'a good   example@';
console.log(reverseWords(removeExtraSpaces(s)));
