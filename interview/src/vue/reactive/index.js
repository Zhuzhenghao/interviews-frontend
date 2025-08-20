import observe from './observe.js';

var obj = {
  a: {
    m: {
      n: 3,
    },
  },
  b: 10,
  f: [1, 2, 3],
};

observe(obj);
obj.f.push(2);
console.log(obj.f);
