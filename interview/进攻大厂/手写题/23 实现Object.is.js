// console.log(Object.is(NaN, NaN))
// console.log(Object.is(+0, -0))
// console.log(Object.is({}, {}))
// const a = b = {}
// console.log(Object.is(a, b))
// console.log(+0 === -0)


function is(a, b) {
  if (a === b) {
    if (a !== 0) return true
    else if (1 / a === 1 / b) {
      return true
    }
  }

  return a !== a && b !== b
}

console.log(is(NaN, NaN))
console.log(is(+0, -0))
console.log(is({}, {}))
const a = b = {}
console.log(is(a, b))
console.log(+0 === -0)