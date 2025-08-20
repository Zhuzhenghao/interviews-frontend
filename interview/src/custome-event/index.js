let obj = document.querySelector('#title');
// 添加一个适当的事件监听器
obj.addEventListener('cat', function (e) {
  console.log(e);
});

// 创建并分发事件
var event = new CustomEvent('cat', { detail: { hazcheeseburger: true } });
obj.dispatchEvent(event);
