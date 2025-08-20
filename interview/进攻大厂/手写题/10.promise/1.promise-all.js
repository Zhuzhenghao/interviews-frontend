// 手写 Promise.all

Promise.all = function (promises) {
  return new Promise((resolve, reject) => {
    const result = []
    let count = promises.length

    promises.forEach((p, index) => {
      Promise.resolve(p).then(val => {
        result[index] = val

        count--

        if (count === 0) {
          resolve(result)
        }

      }).catch(reject)
    })
  })
}

// 测试
const p1 = new Promise((resolve) => {
  setTimeout(() => {
    resolve('p1')
  }, 2000)
})

const p2 = new Promise((resolve) => {
  setTimeout(() => {
    resolve('p2')
  }, 1000)
})

Promise.all([p1, p2]).then(console.log).catch(console.error)
