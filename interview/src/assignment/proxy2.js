let data = {};
data.a = { n: 1 };
data.b = data.a;

const pdata = new Proxy(data, {
  get: function (obj, prop) {
    return obj[prop];
  },
  set: function (obj, prop, value) {
    console.log('set data', JSON.stringify(obj), prop, value);
    obj[prop] = value;
    console.log('set data end', JSON.stringify(data));
  },
});

const pa = new Proxy(data.a, {
  get: function (obj, prop) {
    return obj[prop];
  },
  set: function (obj, prop, value) {
    console.log('set', JSON.stringify(obj), prop, value);
    obj[prop] = value;
    console.log('set end', JSON.stringify(data));
  },
});

pdata.a = pa.x = { n: 2 };

// set {"n":1} x { n: 2 }
// set end {"a":{"n":1,"x":{"n":2}},"b":{"n":1,"x":{"n":2}}}
// set data {"a":{"n":1,"x":{"n":2}},"b":{"n":1,"x":{"n":2}}} a { n: 2 }
// set data end {"a":{"n":2},"b":{"n":1,"x":{"n":2}}}
