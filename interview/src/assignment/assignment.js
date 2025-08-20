/**
 * https://juejin.cn/post/6921690852888690696?share_token=297ae19d-3395-427b-a4fa-1fd467402151
 * 赋值
 */

// 声明语句，返回undefined
// let a = 1;

// 赋值语句，返回赋的值
// b = 1;

// 赋值运算的优先级低于成员访问 .
let a = { n: 1 };
let b = a;
a.x = a = { n: 2 };
console.log(a.x);
console.log(b);

let a = { n: 1 };
let b = a;
a = a.x = { n: 2 };
console.log(a.x);
console.log(b);
