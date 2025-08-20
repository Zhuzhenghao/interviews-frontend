const user = {
  hobbies: [
    {
      ho1: 1,
      ho2: 2,
    },
    'fish',
  ],
  birth: new Date(),
  addr: null,
  email: undefined,
  bool: true,
  map: new Map([['name', 1]]),
  s: Symbol(1),
  obj: {
    key1: 1,
    key3: 3,
  },
};

const result = JSON.stringify(user, null, 2);

const o = JSON.parse(result, (key, value) => {
  console.log(key, value);
  return value + 1;
});

console.log(o);
