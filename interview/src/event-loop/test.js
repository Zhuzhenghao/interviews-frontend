// 输入一个字符串，其中包含 [](){} 六种括号，请你判断这个字符串组成的括号是否合法。
// 栈;
const demo1 = '[saf(((asdf))]';
const demo2 = '[(asdf])';
const demo3 = '[(asdf)]';

function test(str) {
  let array = [];
  for (let i = 0; i < str.length; i++) {
    const temp = str[i];
    switch (temp) {
      case '[': {
        array.push(temp);
        break;
      }
      case '(': {
        array.push(temp);
        break;
      }
      case ')': {
        if (array.pop() !== '(') {
          return false;
        }
        break;
      }
      case ']': {
        if (array.pop() !== '[') {
          return false;
        }
        break;
      }
    }
  }
  return !array.length;
}

console.log(test(demo1));
console.log(test(demo2));
console.log(test(demo3));
