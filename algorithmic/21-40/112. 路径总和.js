// 给你二叉树的根节点 root 和一个表示目标和的整数 targetSum 。判断该树中是否存在 根节点到叶子节点 的路径，这条路径上所有节点值相加等于目标和 targetSum 。如果存在，返回 true ；否则，返回 false 。

// 叶子节点 是指没有子节点的节点。
/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @param {number} targetSum
 * @return {boolean}
 */

function TreeNode(val, left, right) {
  this.val = val === undefined ? 0 : val;
  this.left = left === undefined ? null : left;
  this.right = right === undefined ? null : right;
}

function constructTree(arr) {
  if (!arr || arr.length === 0 || arr[0] === null) return null;

  // Create the root node
  const root = new TreeNode(arr[0]);
  const queue = [root]; // Queue for level-order processing
  let i = 1; // Index to track the array position

  while (queue.length > 0 && i < arr.length) {
    const current = queue.shift(); // Get the next node from the queue

    // Process left child
    if (i < arr.length && arr[i] !== null) {
      current.left = new TreeNode(arr[i]);
      queue.push(current.left);
    }
    i++;

    // Process right child
    if (i < arr.length && arr[i] !== null) {
      current.right = new TreeNode(arr[i]);
      queue.push(current.right);
      
    }
    i++;
  }

  return root;
}

// Construct the tree from the given array
const arr = [5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1];
const root = constructTree(arr);

// var hasPathSum = function (root, targetSum) {
//   if (!root) return false;

//   const checkNode = (node, targetSum) => {
//     console.log('-----');
//     let leftSum = targetSum - node.val;
//     console.log(node, 'targetSum:', targetSum, 'leftSum:', leftSum);

//     // 如果是叶子节点，检查剩余和是否为 0
//     if (!node.left && !node.right) {
//       return leftSum === 0;
//     }

//     // 递归检查左子树和右子树，任意一条路径满足条件即可
//     let leftResult = false;
//     let rightResult = false;
//     if (node.left) leftResult = checkNode(node.left, leftSum);
//     if (node.right) rightResult = checkNode(node.right, leftSum);

//     return leftResult || rightResult; // 返回左右子树结果的逻辑或
//   };

//   return checkNode(root, targetSum);
// };

// console.log(hasPathSum(root, 22));

// function hasP

function hasPathSum(root, targetSum) {
  // 空树直接返回 false
  if (!root) return false;

  if (!root.left && !root.right) {
    return targetSum === root.val;
  }

  return (
    hasPathSum(root.left, targetSum - root.val) ||
    hasPathSum(root.right, targetSum - root.val)
  );
}
