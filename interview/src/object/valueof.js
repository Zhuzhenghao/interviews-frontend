var a = Object.create({
  count: 1,
  valueOf() {
    // console.log(this.__proto__);
    if (this.count == 1) {
      this.count += 1;
      return 10;
    } else {
      return 12;
    }
  },
});
// if (a == 1 && a == 12) {
//   console.log(a);
// }

console.log(a == 10);
console.log(a == 12);
