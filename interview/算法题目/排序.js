/**
 * 冒泡排序
 */

function bubbleSort(arr) {
  const len = arr.length;
  for (let i = 0; i < len; i++) {
    for (let j = 0; j < len - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }

  return arr;
}

var arr = [3, 44, 38, 5, 47, 15, 36, 26, 27, 2, 46, 4, 19, 50, 48];
console.log(bubbleSort(arr));
/**
 * 快速排序
 */
function quickSort(array, left, right) {
  quickSort(left);
  quickSort(right);
}

/**
 * 归并排序
 */
function mergeSort() {}

/**
 * 选择排序
 */
function selectionSort(arr) {
  let minIndex,
    len = arr.length;
  for (let i = 0; i < len - 1; i++) {
    minIndex = i;
    for (let j = i + 1; j < len; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
  }

  return arr;
}
console.log(selectionSort(arr));
/**
 * 插入排序
 */
function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let current = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > current) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = current;
  }
  return arr;
}

console.log(insertionSort(arr));

// 堆排序

// 排序：
// 冒泡排序 O(n^2)

// 快速排序

// 插入排序

// 归并排序

// 桶排序

// LRU

// TODO:访问器模式？？

// 深度优先遍历、广度优先遍历
