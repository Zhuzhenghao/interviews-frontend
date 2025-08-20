const flat = arr => {
  return arr.reduce((pre, cur) => {
    return pre.concat(Array.isArray(cur) ? flat(cur) : cur);
  }, []);
};

console.log(flat([1, [2, 3, [4, 5]]]));

function flatten(array, result = []) {
  for (let index = 0; index < array.length; index++) {
    const element = array[index];
    if (!Array.isArray(element)) {
      result.push(element);
    } else {
      flatten(element, result);
    }
  }
  return result;
}

console.log(flatten([1, 2, 3, [4, 5], [6, [7]]]));
