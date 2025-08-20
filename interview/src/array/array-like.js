/**
 * 类数组的条件：
 * 1、使用数字作为属性名
 * 2、需要具备length属性
 */

var obj = {
  2: 3,
  3: 4,
  length: 2,
  splice: Array.prototype.splice,
  push: Array.prototype.push,
};
obj.push(1);
obj.push(2);
console.log(obj);

// Array.prototype.push = function (value) {
//   this[this.length] = value;
//   this.length++;
// };

// obj[2] = 1;
// obj.length++;
// obj[3] = 2;
// obj.length++;

let fruits = ['Apple', 'Banana'];

fruits.length = 10;

console.log(fruits);

const myRe = /d(b+)(d)/i;
const myArray = myRe.exec('cdbBdbsbz');

console.log(myArray);
