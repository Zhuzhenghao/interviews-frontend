function myFreeze(obj) {

  if (obj instanceof Object) {
    Object.seal(obj)

    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        Object.defineProperty(obj, key, {
          writable: false
        })
        myFreeze(obj[key]);
      }
    }
  }

}

const a = {
  age: 2
}
myFreeze(a)
a.name = 1

console.log(a)