/**
  请实现一个函数，把字符串 s 中的每个空格替换成"%20"。

  示例 1： 输入：s = "We are happy."
  输出："We%20are%20happy."
 */

// 依然是双指正的应用，妙啊

function encode(s) {
  const blank = '%20';
  let count = 0;
  let chars = s.split('');

  for (let i = 0; i < chars.length; i++) {
    if (chars[i] === ' ') {
      count++;
    }
  }

  let oldTail = s.length - 1;
  let newTail = s.length + count * 2 - 1;

  while (oldTail > 0) {
    if (chars[oldTail] !== ' ') {
      chars[newTail--] = chars[oldTail--];
    } else {
      chars[newTail--] = '0';
      chars[newTail--] = '2';
      chars[newTail--] = '%';
      oldTail--;
    }
  }

  return chars.join('');
}

let s = 'We are happy.';
console.log(encode(s));
