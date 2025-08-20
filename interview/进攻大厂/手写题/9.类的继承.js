function Parent() {
  this.name = 'parent5';
  this.play = [1, 2, 3];
}

// 这个方法子类无法继承到
Parent.prototype.getName = function () {
  return this.name;
}


function Child() {
  Parent.call(this);
  this.type = 'child';
}

Child.prototype = Object.create(Parent.prototype)
Child.prototype.constructor = Child

const child = new Child()

console.log(child)
console.log(child.getName())

