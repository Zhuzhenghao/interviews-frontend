function parseToMoney(num) {
  num = parseFloat(num.toFixed(3));
  let [integer, decimal] = String.prototype.split.call(num, '.');

  // 1. \d - 匹配任意一个数字
  // 2.(?=...) - 这是一个正向前瞻（positive lookahead），表示匹配某个位置，这个位置后面要满足括号内的条件，但不会消耗这些字符
  // 3.(\d{3})+ - 匹配一个或多个三位数字组合
  // 4.$ - 匹配字符串结尾
  // 5.g - 全局匹配标志
  // 6.$& - 表示匹配到的内容
  integer = integer.replace(/\d(?=(\d{3})+$)/g, '$&,');

  return `${integer}.${decimal ? decimal : ''}`
}


// 保留三位小数
console.log(parseToMoney(1234.56)); // return '1,234.56'
console.log(parseToMoney(123456789)); // return '123,456,789'
console.log(parseToMoney(1087654.321)); // return '1,087,654.321'