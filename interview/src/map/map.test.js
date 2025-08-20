// Object 结构提供了“字符串—值”的对应，Map 结构提供了“值—值”的对应，是一种更完善的 Hash 结构实现。如果你需要“键值对”的数据结构，Map 比 Object 更合适。

test('map', () => {
  const a = {};
  const b = {};
  const c = {};
  a[b] = true;
  a[c] = false;

  let amap = new Map();
  amap.set(b, 1);
  amap.set(c, 2);

  expect(amap.get(b)).toBe(1);
  expect(amap.get(c)).toBe(2);

  const map = new Map([
    ['name', 'Max'],
    ['age', 21],
  ]);

  console.log(map.get('name'));

  let map = new Map();

  /**
   * 如果 Map 的键是一个简单类型的值（数字、字符串、布尔值），
   * 则只要两个值严格相等，Map 将其视为一个键，比如0和-0就是一个键，
   * 布尔值true和字符串true则是两个不同的键。另外，undefined和null也是两个不同的键。
   * 虽然NaN不严格相等于自身，但 Map 将其视为同一个键。
   */
  map.set(-0, 123);
  map.get(+0); // 123

  map.set(true, 1);
  map.set('true', 2);
  map.get(true); // 1

  map.set(undefined, 3);
  map.set(null, 4);
  map.get(undefined); // 3

  map.set(NaN, 123);
  map.get(NaN); // 123
});
