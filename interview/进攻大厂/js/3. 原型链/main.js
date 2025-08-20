/**
prototype 属性：每个构造函数都有一个 prototype 属性，指向一个对象。
__proto__ 属性：每个对象都有一个隐式属性 __proto__，指向创建该对象的构造函数的 prototype。
原型链：当访问对象属性时，如果对象自身没有找到，就会沿着其 __proto__ 链向上查找，直到 null（即原型链的终点）。
 */
const a = {};

/**
 * |x|a|__proto__|  -->  |prototype|Object|__proto__| -->  |prototype|Function|__proto__|
 */

a.__proto__ === Object.prototype; // true
Object.__proto__ === Function.prototype;
Function.__proto__ === Function.prototype; // true

Object.prototype.__proto__ === null; // true

function Cat() {
  this.name = 'cat';
}

const cat = new Cat();

/**
 *                       |x|prototype|__proto__|  -->  |prototype|Object|__proto__| -->  |prototype|Function|__proto__|
 *
 * |x|cat|__proto__|  -->  |prototype|Cat|__proto__|  -->  |prototype|Function|__proto__|
 */

cat.__proto__ === Cat.prototype;
Cat.prototype.__proto__ === Object.prototype;

/**
 *                         ||prototype|__proto__|  --> |prototype|Parent|__proto__|  --> |prototype|Object|__proto__|
 *
 *  |x|child|__proto__| --> |prototype|Child|__proto__|
 */

function Parent() {
  this.name = 'Parent';
  this.colors = ['red', 'blue'];
}

function Child() {}

Child.prototype = new Parent();
Child.prototype.constructor = Child;

const child = new Child();

console.log(child.name);

console.log(child.constructor === Child); // true
console.log(child.constructor === Parent); // false
console.log(child.name);
