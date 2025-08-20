// 归并思想？

function merge(left, right) {
  let result = [];
  while (left.length && right.length) {
    if (left[0] > right[0]) {
      result.push(right.shift());
    } else {
      result.push(left.shift());
    }
  }
  return [...result, ...left, ...right];
}

function mergeSort(arr) {
  while (arr.length > 1) {
    let top1 = arr.shift();
    let top2 = arr.shift();
    arr.push(merge(top1, top2));
  }
  return arr[0];
}

let arr = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
  [1, 5, 10],
  [4, 10, 20, 100],
];
console.log(mergeSort(arr));
