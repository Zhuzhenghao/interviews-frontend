// MyPromise实现
class MyPromise {
  constructor(executor) {
    this.callbacks = [];
    this.state = 'pending';
    this.value = undefined;

    // resolve函数
    const resolve = (value) => {
      if (this.state !== 'pending') return;
      this.state = 'fulfilled';
      this.value = value;
      // 执行存储的回调
      this.callbacks.forEach(callback => {
        callback(value);
      });
    };

    // 执行executor函数，传入resolve
    executor(resolve);
  }

  then(onFulfilled) {
    return new MyPromise(resolve => {
      if (this.state === 'fulfilled') {
        // 如果当前是fulfilled状态，立即执行回调
        const result = onFulfilled(this.value);
        resolve(result);
      } else {
        // 如果还未完成，保存回调函数
        this.callbacks.push(() => {
          const result = onFulfilled(this.value);
          resolve(result);
        });
      }
    });
  }
}

// 测试demo
const demo = () => {
  console.log('Promise start');

  // 创建一个新的 Promise
  new MyPromise((resolve) => {
    setTimeout(() => {
      console.log('Async task done');
      resolve('Hello from Promise');
    }, 1000);  // 模拟异步操作
  })
  .then((value) => {
    console.log(value); // 输出 'Hello from Promise'
    return 'Next task';
  })
  .then((result) => {
    console.log(result); // 输出 'Next task'
  });

  console.log('Promise end');
};

// 执行demo
demo();
