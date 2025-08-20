
const _instanceof = (object, fn) => {

  if (typeof object !== 'object' || object === null) return false

  // let proto = object.__proto__
  let proto = Object.getPrototypeOf(object)

  while (proto) {
    if (proto === fn.prototype) {
      return true
    }
    proto = Object.getPrototypeOf(proto)
  }

}

console.log('test', _instanceof(null, Array)) // false
console.log('test', _instanceof([], Array)) // true
console.log('test', _instanceof('', Array)) // false
console.log('test', _instanceof({}, Object)) // true

function getType(obj) {
  const str = Object.prototype.toString.call(obj)
  const reg = /\[object (\w+)\]/
  const result = str.match(reg)
  console.log(result)

  return result[1].toLowerCase()
}

console.log(getType(null))
console.log(getType({}))
console.log(getType([]))
console.log(getType(1))
console.log(getType(true))
console.log(getType(() => { }))
console.log(getType(new Date()))
console.log(getType(new RegExp('')))
console.log(getType(new Error()))
console.log(getType(Symbol()))
console.log(getType(new Map()))
console.log(getType(new Set()))
console.log(getType(new WeakMap()))
console.log(getType(new WeakSet()))
