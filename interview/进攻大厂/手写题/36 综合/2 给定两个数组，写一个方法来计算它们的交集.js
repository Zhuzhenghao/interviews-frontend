// 2 给定两个数组，写一个方法来计算它们的交集
// 例如：给定 nums1 = [1, 2, 2, 1]，nums2 = [2, 2]，返回 [2, 2]。

const union = (arr1, arr2) => {
  return arr1.filter(item => {
    return arr2.indexOf(item) !== -1
  })
}


nums1 = [1, 2, 2, 1]
nums2 = [2, 2]

console.log(union(nums1, nums2))