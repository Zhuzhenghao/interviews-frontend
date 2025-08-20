const stringObj = new String('foo');

String.prototype.valueOf = () => {
  console.log(this);
  return this;
};

console.log(stringObj == 'foo');
