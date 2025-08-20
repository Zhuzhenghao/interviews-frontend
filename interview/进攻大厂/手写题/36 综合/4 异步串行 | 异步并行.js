// 字节面试题，实现一个异步加法

// 实现一个异步加法
function asyncAdd(a, b) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(a + b)
    }, 1000)
  })
}


// 通常面试官会继续追问：如果要计算多个数字的和，比如 asyncAdd(1, 2, 3, 4, 5)，要求：
// 所有数字都要通过 asyncAdd 进行运算
// 考虑性能，尽可能并行执行
// 考虑数字可能很多的情况
// 这时就需要考虑两种实现方案：

// 串行方案

async function serialSum(...args) {
  let result = 0
  for (let i = 0; i < args.length; i++) {
    result = await asyncAdd(args[result, args[i]])
  }

  return result
}

// 并行方案（二分法）
async function parallelSum(...args) {
  if (args.length === 0) return 0;
  if (args.length === 1) return args[0];
  if (args.length === 2) return asyncAdd(args[0], args[1]);

  const mid = Math.floor(args.length / 2)
  const [left, right] = await Promise.all([
    parallelSum(...args.slice(0, mid)),
    parallelSum(...args.slice(mid))
  ])

  return asyncAdd(left, right)
}