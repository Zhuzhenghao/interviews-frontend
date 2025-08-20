// 给你二叉树的根节点 root ，返回它节点值的 前序 遍历。

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
// 访问根节点。
// 递归遍历左子树。
// 递归遍历右子树。
/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var preorderTraversal = function (root) {
  const result = [];

  const preorder = node => {
    if (!node) return;
    result.push(node.val);
    preorder(node.left);
    preorder(node.right);
  };

  preorder(root)

  return result
};
