function EventEmiter() {
  const eventMap = new Map()

  this.on = (event, fn) => {
    let fns = eventMap.get(event)
    if (!fns) {
      eventMap.set(event, [])
      fns = eventMap.get(event)
    }
    fns.push(fn)
  }

  this.emit = (event, ...args) => {
    let fns = eventMap.get(event)
    fns.forEach(fn => {
      fn(...args)
    })
  }

  this.off = (event, fn) => {
    let fns = eventMap.get(event)
    if (fns) {
      if (fn) {
        const index = fns.indexOf(fn)
        if (index !== -1) {
          fns.splice(index, 1)
        }
      } else {
        eventMap.delete(event)
      }
    }
  }

  this.once = (event, fn) => {
    const onceFn = (...args) => {
      fn(...args)
      this.off(event, onceFn)
    }
    this.on(event, onceFn)
  }

  this.clear = () => {
    eventMap.clear()
  }
}

const eventEmiter = new EventEmiter()
