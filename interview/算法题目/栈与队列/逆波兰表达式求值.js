/**
  根据 逆波兰表示法，求表达式的值。

  有效的运算符包括 + ,  - ,  * ,  / 。每个运算对象可以是整数，也可以是另一个逆波兰表达式。

  说明：

  整数除法只保留整数部分。 给定逆波兰表达式总是有效的。换句话说，表达式总会得出有效数值且不存在除数为 0 的情况。

  示例 1：

  输入: ["2", "1", "+", "3", " * "]
  输出: 9
  解释: 该算式转化为常见的中缀算术表达式为：((2 + 1) * 3) = 9
  示例 2：

  输入: ["4", "13", "5", "/", "+"]
  输出: 6
  解释: 该算式转化为常见的中缀算术表达式为：(4 + (13 / 5)) = 6
  示例 3：

  输入: ["10", "6", "9", "3", "+", "-11", " * ", "/", " * ", "17", "+", "5", "+"]

  输出: 22

  解释:该算式转化为常见的中缀算术表达式为：((10 * (6 / ((9 + 3) * -11))) + 17) + 5  
 */

function isOperator(op) {
  return ['+', '-', '*', '/'].indexOf(op.trim()) > -1;
}

function calculate(tokens) {
  let stack = [];
  while (tokens.length) {
    const ele = tokens.shift();
    if (!isOperator(ele)) {
      stack.push(ele);
    } else {
      const r = stack.pop();
      const l = stack.pop();
      const result = eval(`${l}${ele}(${r})`);
      stack.push(result | 0);
    }
  }

  return stack.pop();
}

function evalRPN(tokens) {
  const s = new Map([
    ['+', (a, b) => b * 1 + a * 1],
    ['-', (a, b) => b - a],
    ['*', (a, b) => b * a],
    ['/', (a, b) => (b / a) | 0],
  ]);

  const stack = [];

  for (const i of tokens) {
    if (!s.has(i)) {
      stack.push(i);
      continue;
    }
    stack.push(s.get(i)(stack.pop(), stack.pop()));
  }

  return stack.pop();
}

let expr = ['4', '-2', '/', '2', '-3', '-', '-'];
console.log(evalRPN(expr));
