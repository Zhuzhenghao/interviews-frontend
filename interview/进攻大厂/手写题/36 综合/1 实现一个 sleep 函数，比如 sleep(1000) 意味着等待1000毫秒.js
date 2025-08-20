// 实现一个 sleep 函数，比如 sleep(1000) 意味着等待1000毫秒


// 方法1：使用Promise
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


sleep(1000).then(() => {
  console.log('等待1秒后执行');
});


// 方法2：使用async/await包装
const sleep2 = async (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function demo() {
  console.log('开始');
  await sleep(1000);
  console.log('等待1秒后执行');
}