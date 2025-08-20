const shape = {
  radius: 10,
  diameter() {
    return this.radius * 2
  },
  perimeter: () => 2 * Math.PI * this.radius
}

console.log(shape.diameter()) //20
console.log(shape.perimeter()) //NaN

// 在对象中，方法由关键字 function 定义。箭头函数将整个对象作为它的上下文，并且 this 将是全局对象。
// 在全局上下中没有 radius 变量，因此返回 undefined。

// 使用函数表达式来定义方法，以便 this 可以正确地指向对象。
