const throttle = (fn, timeout) => {

  let timer = null

  return (...args) => {

    if (!timer) {
      timer = setTimeout(() => {
        fn.apply(this, args)
        timer = null
      }, timeout)
    }

  }
}

