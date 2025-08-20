/**
  给定一个非空的字符串，判断它是否可以由它的一个子串重复多次构成。给定的字符串只含有小写英文字母，并且长度不超过10000。

  示例 1:
  输入: "abab"
  输出: True
  解释: 可由子字符串 "ab" 重复两次构成。

  示例 2:
  输入: "aba"
  输出: False

  示例 3:
  输入: "abcabcabcabc"
  输出: True
  解释: 可由子字符串 "abc" 重复四次构成。 (或者子字符串 "abcabc" 重复两次构成。)
 */

function solution(s) {
  for (let i = 1; i <= s.length / 2; i++) {
    let flag = true;
    if (s.length % i === 0) {
      for (let j = i; j < s.length; j++) {
        if (s[j] !== s[j - i]) {
          flag = false;
          break;
        }
      }
      if (flag) {
        return true;
      }
    }
  }
  return false;
}

let str = 'abab';
console.log(solution(str));

function repeatedSubstringPattern(s) {
  return (s + s).slice(1, 2 * s.length - 1).indexOf(s) > -1;
}

console.log(repeatedSubstringPattern(str));

function kmp(s) {
  let next = [0];
  let j = 0;
  for (let i = 1; i < s.length; i++) {
    while (s[i] !== s[j] && j > 0) {
      j = next[j - 1];
    }

    if (s[i] == s[j]) j++;

    next.push(j);
  }

  return (
    next[next.length - 1] !== 0 &&
    s.length % (s.length - next[next.length - 1]) === 0
  );
}

console.log(kmp(str));
