const student = {
  name: 'max',
  school: {
    addr: 'shanghai',
    number: '15000768777',
  },
  a: {
    b: {
      c: [],
    },
  },
};

get(student, 'a.b.c');

function get(obj, path) {
  return obj;
}

lodash.get;
