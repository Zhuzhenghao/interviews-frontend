const p = function () {
  return new Promise((resolve, reject) => {
    const p1 = new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(1);
      }, 0);
      resolve(2);
    });
    p1.then((res) => {
      console.log(res);
    });
    console.log(3);
    resolve(4);
  });
};

p().then((res) => {
  console.log(res);
});

console.log('end');

//css 选择器"nth-of-type()" and "nth-child()" 的区别？

Vue;
// 模板编译

// []    => true
// [()]()  => true
// [([])]   => false
// [asdf(asd[]]asdff)asd]f] => false

// 双指针
//
