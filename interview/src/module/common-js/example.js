var x = 5;
var addX = function (value) {
  x += 2;
  return value + x;
};

module.exports.x = x;
module.exports.addX = addX;
