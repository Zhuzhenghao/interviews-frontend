function proxy(func) {
  let instance;
  let handler = {
    construct(target, args) {
      if (!instance) {
        instance = Reflect.construct(target, args)
      }
      return instance;
    }
  }
  return new Proxy(func, handler);
}

function Parent(name, age) {
  this.name = name
  this.age = age
}


const SingleTon = proxy(Parent)

const a = new SingleTon('a', 1)
const b = new SingleTon('b', 2)

console.log(a === b)
console.log(a.name)   // 'a'
console.log(b.name)   // 'a'