const student = {
  name: 'max',
  school: {
    address: 'a',
    number: '123123',
    name: {
      alias: '交大',
      fullName: '上海交大',
    },
  },
};

const get = (obj, path) => {
  if (JSON.stringify(obj) !== '{}') {
    return;
  }

  return path;
};

console.log(get(student, 'school.name.alias') === '交大');
