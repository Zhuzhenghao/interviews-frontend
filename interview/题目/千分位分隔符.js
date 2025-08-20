// var str = '1asdf231 231231';
// var reg = /(?!^)(?=(\d{3})+$)/g;
// console.log(
//   str.replace(reg, function (v) {
//     console.log(v);
//     return ',';
//   })
// );

// function format(number) {
//   number = number.toString();
//   let len = number.length;
//   if (len < 3) {
//     return number;
//   }

//   let reminder = len % 3;
//   if (reminder > 0) {
//     return (
//       number.slice(0, reminder) +
//       ',' +
//       number.slice(reminder, len).match(/\d{3}/g).join(',')
//     );
//   } else {
//     return number.slice(0, len).match(/\d{3}/g).join(',');
//   }
// }

// console.log(format(12345678));

let format = n => {
  let num = n.toString(); // 转成字符串
  let decimals = '';
  // 判断是否有小数
  const pointIndex = num.indexOf('.');

  pointIndex > -1 ? (decimals = num.split('.')[1]) : decimals;
  num = num.slice(0, pointIndex);

  let len = num.length;
  if (len <= 3) {
    return num;
  } else {
    let temp = '';
    let remainder = len % 3;
    decimals ? (temp = '.' + decimals) : temp;
    if (remainder > 0) {
      // 不是3的整数倍
      return (
        num.slice(0, remainder) +
        ',' +
        num.slice(remainder, len).match(/\d{3}/g).join(',') +
        temp
      );
    } else {
      // 是3的整数倍
      return num.slice(0, len).match(/\d{3}/g).join(',') + temp;
    }
  }
};
console.log(format(12323.122)); // '12,323.33'
