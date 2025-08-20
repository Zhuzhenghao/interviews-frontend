// 给定一个二叉树，判断它是否是 平衡二叉树

// 平衡二叉树 是指该树所有节点的左右子树的高度相差不超过 1。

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
 * @return {boolean}
 */
var isBalanced = function (root) {
  function checkHeight(node) {
    if (!node) return 0; // 空节点高度为 0

    const leftHeight = checkHeight(node.left);
    if (leftHeight === -1) return -1;

    const rightHeight = checkHeight(node.right);
    if (rightHeight === -1) return -1;

    if (Math.abs(leftHeight - rightHeight) > 1) return -1;

    // 返回当前子树高度
    return Math.max(leftHeight, rightHeight) + 1;
  }

  return checkHeight(root) !== -1;
};
