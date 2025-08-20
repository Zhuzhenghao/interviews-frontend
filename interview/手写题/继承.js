function Parent(name) {
  this.name = name;
}

function Child(name, age) {
  Parent.apply(this, arguments);
  this.age = age;
}

Child.prototype = Object.create(Parent.prototype);
Child.prototype.constructor = Child;
