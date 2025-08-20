function unique(arr) {
  return new Set([...arr]);
}

function unique(arr) {
  return arr.filter((ele, index) => {
    return arr.indexOf(ele) === index;
  });
}

function unique(array) {
  let result = [];
  for (let index = 0; index < array.length; index++) {
    const element = array[index];
    if (!result.includes(element)) result.push(element);
  }
  return result;
}

function unique(array) {
  let map = new Map();
  let result = [];
  for (let index = 0; index < array.length; index++) {
    const element = array[index];
    if (!map.has(element)) {
      map.set(element);
      result.push(element);
    }
  }
  return result;
}

console.log(unique([1, 2, 3, 4, 4, 4]));
