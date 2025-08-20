/**
  给出由小写字母组成的字符串 S，重复项删除操作会选择两个相邻且相同的字母，并删除它们。

  在 S 上反复执行重复项删除操作，直到无法继续删除。

  在完成所有重复项删除操作后返回最终的字符串。答案保证唯一。

  示例：

  输入："abbaca"
  输出："ca"
  解释：例如，在 "abbaca" 中，我们可以删除 "bb" 由于两字母相邻且相同，这是此时唯一可以执行删除操作的重复项。之后我们得到字符串 "aaca"，其中又只有 "aa" 可以执行重复项删除操作，所以最后的字符串为 "ca"。
  提示：

  1 <= S.length <= 20000
  S 仅由小写英文字母组成。
 */

function solution(str) {
  let stack = [];
  for (let i = 0; i < str.length; i++) {
    let top = stack.pop();
    if (top !== str[i]) {
      stack.push(top);
      stack.push(str[i]);
    }
  }

  return stack.join('');
}

let s = 'abbacc';

function display(str) {
  const chars = str.split('');

  while (1) {
    let fast = 0;
    let slow = 0;
    while (fast < chars.length) {
      chars[slow] = chars[fast];

      if (slow > 0 && chars[fast] === chars[fast - 1]) {
        slow--;
      } else {
        slow++;
      }
      fast++;
    }

    chars.length = slow;
    console.log(chars);
    if (slow === fast) break;
  }

  return chars.join('');
}

console.log(display(s));
