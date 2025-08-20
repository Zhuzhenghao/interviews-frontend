class Cat {
  constructor(params) {
    this.type = 'cat';
  }
}

function wrap(component) {
  return class {
    constructor() {
      this.name = 'Max';
    }
  };
}

const m = wrap(Cat);

console.log(new m());
