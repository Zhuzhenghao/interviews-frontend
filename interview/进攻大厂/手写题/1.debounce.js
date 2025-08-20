const debounce = (fn, timeout) => {
  let timer = null

  return (...args) => {
    // 如果有计时器，就清除之前的定时器
    if (timer) {
      clearTimeout(timer)
      timer = null
    }

    // 重新开始一个计时器
    timer = setTimeout(() => {
      // fn.apply(this, args)
      fn.call(this, ...args)
      timer = null
    }, timeout)
  }
}

const calling = debounce((text, a) => { console.log(text, a) }, 2000)

calling('hi', 'a')
calling('hi', 'a')
calling('hi', 'a')