(function () {
  console.log(new Date());
  var count = 0;
  for (let index = 0; index < 5e9; index++) {
    count++;
  }
  console.log(new Date());
})();
