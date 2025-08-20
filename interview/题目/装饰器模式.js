function delay(fn, delay) {
  return function () {
    setTimeout(() => {
      fn.apply(this, arguments);
    }, delay);
  };
}

console.log(delay.length, delay.name);

const user = {
  name: 'Max',
  showBug() {
    console.log('show me the bug', this.name);
  },
};

const delayShowBug = delay(user.showBug, 2000);
delayShowBug.apply(user);
