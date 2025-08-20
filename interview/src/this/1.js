var a = 2;

function foo() {
  console.log(this.a);
  console.log(this === window)
}

foo(); // 2

///////////////////////////////

function foo() {
  "use strict";
  console.log("this in foo", this) // this in foo undefined
  console.log(this.a);
}

var a = 2;
console.log(this) // window
console.log(this.a) // window

foo(); // TypeError: this is undefined

///////////////////////////////


function foo() {
  console.log(this.a);
}

var a = 2;

(function () {
  "use strict";

  console.log(this) // undefined
  foo(); // 2
})();

///////////////////////////////


function foo() {
  console.log(this.a);
}

var obj = {
  a: 2,
  foo: foo
};

obj.foo(); // 2


////////////////////////

function foo() {
  console.log(this.a);
}

var obj2 = {
  a: 42,
  foo: foo
};

var obj1 = {
  a: 2,
  obj2: obj2
};

obj1.obj2.foo(); // 42

/////

const animals = [
  {species: 'Lion', name: 'King'},
  {species: 'Whale', name: 'Fail'}
];

for (let i = 0; i < animals.length; i++) {
  (function (i) {
    this.print = function () {
      console.log('#' + i + ' ' + this.species
        + ': ' + this.name);
    }
    this.print();
  }).call(animals[i], i);
}

///////////

const animals = [
  {species: 'Lion', name: 'King'},
  {species: 'Whale', name: 'Fail'}
];

function print(i) {
  console.log('#' + i + ' ' + this.species
    + ': ' + this.name);
}

for (let i = 0; i < animals.length; i++) {
  print.call(animals[i], i)
}

///////////////
function foo() {
  return () => {
    console.log(this.a);
  };
}

var obj1 = {
  a: 2
};

var obj2 = {
  a: 3
};

var bar = foo.call(obj1);
bar.call(obj2);

//////
var obj1 = {
  namea: "Oops"
}

const foo = (i) => {
  console.log(this)
  console.log(this.namea)
  console.log(i)
}

[1, 2, 3].forEach(foo, obj1)


//////////////
function foo() {
  console.log(this.a);
}

var a = 2;
var o = {a: 3, foo: foo};
var p = {a: 4};

o.foo();
(p.foo = o.foo)();

var a = 2
var b = a

