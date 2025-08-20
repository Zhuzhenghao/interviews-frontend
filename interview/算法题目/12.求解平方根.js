// 二分查找

function sqrt(x) {
  let left = 0;
  let right = x;
  let ans;
  let mid;

  while (right - left >= 0.01) {
    mid = left + (right - left) / 2;
    console.log([left, mid, right]);

    if (mid * mid <= x) {
      ans = mid;
      left = mid;
    } else {
      right = mid;
    }
  }

  return ans;
}

// function sqrt(x) {
//   if (x === 0) {
//     return 0;
//   }
//   return Math.exp((1 / 2) * Math.log(x));
// }
console.log(sqrt(20));
