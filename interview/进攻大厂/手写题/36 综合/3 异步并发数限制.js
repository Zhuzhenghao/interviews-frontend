// 3 异步并发数限制

// 这个实现主要包含以下几个关键点：
// 1. asyncPool 函数接收三个参数：
// limit: 同时执行的最大任务数
// tasks: 要执行的任务数组
// asyncFn: 异步执行函数
// 2. 使用 Set 来存储正在执行的任务，便于管理和删除
// 3. 核心逻辑：
// 遍历任务数组，创建异步任务
// 当正在执行的任务数达到限制时，使用 Promise.race 等待其中一个任务完成
// 使用 Promise.all 确保所有任务都执行完成

async function asyncPool(limit, tasks, asyncFn) {
  const executing = new Set()
  const results = []

  for (const task of tasks) {
    const promise = Promise.resolve().then(() => asyncFn(task))

    results.push(promise)
    executing.add(promise)

    promise.then(() => executing.delete(promise))

    if (executing.size >= limit) {
      await Promise.race(executing)
    }
  }

  return Promise.all(results)
}

// 使用示例
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// 测试代码
async function test() {
  const tasks = [1000, 1000, 1000, 2000, 3000, 4000, 5000];
  const asyncFn = async (time) => {
    await delay(time);
    console.log(`完成任务，耗时${time}ms`);
    return time;
  };

  console.log('开始执行');
  const results = await asyncPool(2, tasks, asyncFn);
  console.log('所有任务执行完成', results);
}

test();