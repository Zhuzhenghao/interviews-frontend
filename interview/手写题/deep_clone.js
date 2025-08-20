function cloneDeep(target, hash = new WeakMap()) {
  if (typeof target !== 'object' && target !== null) return target;

  if (hash.has(target)) return hash.get(target);

  let cloneTarget = Array.isArray(target) ? [] : {};
  hash.set(target, cloneTarget);

  const symbols = Object.getOwnPropertySymbols(target);
  if (symbols.length) {
    symbols.forEach(symbol => {
      if (target[symbol] === 'object' && target[symbol] !== null) {
        cloneTarget[symbol] = cloneDeep(target[symbol]);
      } else {
        cloneTarget[symbol] = target[symbol];
      }
    });
  }

  for (const key in target) {
    if (Object.hasOwnProperty.call(target, key)) {
      const element = target[key];
      cloneTarget[key] =
        typeof element === 'object' && element !== null
          ? cloneDeep(element)
          : element;
    }
  }

  return cloneTarget;
}

console.log(
  cloneDeep({
    name: 'max',
    hobbies: [1, 2],
    school: { name: 'shanghai', address: ['Wiegandview'] },
    [Symbol()]: { name: 'Tesa' },
  })
);
