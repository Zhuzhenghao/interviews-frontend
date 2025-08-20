Function.prototype.myCall = function (thisRef = window, ...args) {
  if (typeof thisRef !== 'object') {
    thisRef = new Object(thisRef)
  }

  const fnSymbol = Symbol()

  thisRef[fnSymbol] = this

  let result = thisRef[fnSymbol](...args)

  delete thisRef[fnSymbol]

  return result
}


function f(a, b) {
  console.log(a + b)
  console.log(this.name)
}
let obj = {
  name: 'echo'
}

f.myCall(obj, 1, 2) // 不传obj，this指向window

