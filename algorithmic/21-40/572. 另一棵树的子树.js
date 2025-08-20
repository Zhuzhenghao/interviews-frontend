// 给你两棵二叉树 root 和 subRoot 。检验 root 中是否包含和 subRoot
// 具有相同结构和节点值的子树。如果存在，返回 true ；否则，返回 false 。

// 二叉树 tree 的一棵子树包括 tree 的某个节点和这个节点的所有后代节点。tree
// 也可以看做它自身的一棵子树。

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
 * @param {TreeNode} subRoot
 * @return {boolean}
 */
// var isSubtree = function (root, subRoot) {
//   if (!root) return false;
//   if (!subRoot) return true;

//   if (isSame(root, subRoot)) return true;
//   return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);

//   function isSame(node, subNode) {
//     if (!node && !subNode) return true;
//     if (node && subNode && node.val === subNode.val) {
//       return (
//         isSame(node.left, subNode.left) && isSame(node.right, subNode.right)
//       );
//     }
//     return false;
//   }
// };


function isSubtree(root, subRoot) {
    if (!root) return false;
    if (isSameTree(root, subRoot)) return true;
    // 递归检查左右子树
    return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
}

function isSameTree(s, t) {
    if (!s && !t) return true;
    if (!s || !t) return false;
    if (s.val !== t.val) return false;
    return isSameTree(s.left, t.left) && isSameTree(s.right, t.right);
}