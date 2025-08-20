var name = 'window';
var student = {
  name: '若川',
  doSth: function () {
    var arrowDoSth = () => {
      console.log(this.name);
    };
    arrowDoSth();
  },
  arrowDoSth: () => {
    console.log(this.name);
  },
};
student.doSth();
student.arrowDoSth();
