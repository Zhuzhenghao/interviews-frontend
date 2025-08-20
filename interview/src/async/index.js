function run(gen) {
  var g = gen();

  function next(data) {
    var result = g.next(data);
    if (result.done) return result.value;
    result.value.then(function (data) {
      next(data);
    });
  }

  next();
}

function* foo() {
  let response1 = yield fetch('https://juejin.cn/post/6844903988584775693'); //返回promise对象
  console.log('response1');
  console.log(response1);
  let response2 = yield fetch('https://juejin.cn/post/6844903988584775693'); //返回promise对象
  console.log('response2');
  console.log(response2);
}
run(foo);
