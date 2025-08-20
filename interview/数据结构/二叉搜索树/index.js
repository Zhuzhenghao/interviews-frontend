// 二叉搜索树，是二叉树的一种，比父节点小的节点插在左侧，比父节点大的，插在右侧

class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinarySearchTree {
  constructor(value) {
    if (value) {
      this.root = new Node(value);
    }
  }

  insert(value) {
    if (!this.root) {
      this.root = new Node(value);
      return;
    }

    let current = this.root;
    while (current) {
      let parent = current;
      if (current.value > value) {
        current = current.left;
        if (!current) {
          parent.left = new Node(value, null, null);
        }
      } else {
        current = current.right;
        if (!current) {
          parent.right = new Node(value, null, null);
        }
      }
    }
  }

  preOrderTraverse(node = this.root) {
    // 递归实现;
    // if (node) {
    //   console.log(node.value);
    //   this.preOrderTraverse(node.left);
    //   this.preOrderTraverse(node.right);
    // }
    // 非递归实现;
    // 使用栈
  }

  inOrderTraverse(node = this.root) {
    // if (node) {
    //   this.inOrderTraverse(node.left);
    //   console.log(node.value);
    //   this.inOrderTraverse(node.right);
    // }
  }

  postOrderTraverse(node = this.root) {
    // if (node) {
    //   this.postOrderTraverse(node.left);
    //   this.postOrderTraverse(node.right);
    //   console.log(node.value);
    // }

    var stack = [];
    stack.push(node);
    var tmp = null;
    while (stack.length !== 0) {
      tmp = stack[stack.length - 1];
      if (tmp.left && node !== tmp.left && node !== tmp.right) {
        stack.push(tmp.left);
      } else if (tmp.right && node !== tmp.right) {
        stack.push(tmp.right);
      } else {
        console.log(stack.pop().value);
        node = tmp;
      }
    }
  }

  getMin() {}

  getMax() {}

  // 一颗二叉树的最大深度等于左子树深度和右子树深度的最大值 + 1
  getMaxDeep(pRoot) {
    return pRoot
      ? 0
      : Math.max(this.getMaxDeep(pRoot.left), this.getMaxDeep(pRoot.right)) + 1;
  }

  // 当前节点为空时，返回 0
  // 当前节点的左右子节点为空时，返回 1
  // 当前节点的左右子节点有且仅有一者不为空时，返回 不为空的子树深度 + 1
  // 否则返回 min(左子树深度, 右子树深度) + 1
  getMinDepth(root) {
    if (!root) {
      return 0;
    }
    if (!root.left) {
      return 1 + minDepth(root.right);
    }
    if (!root.right) {
      return 1 + minDepth(root.left);
    }
    return Math.min(minDepth(root.left), minDepth(root.right)) + 1;
  }

  // 广度优先
  breadSearch(node = this.root) {
    let queue = [];
    queue.push(node);

    while (queue.length) {
      node = queue.shift();
      console.log(node.value);
      if (node.left) {
        queue.push(node.left);
      }
      if (node.right) {
        queue.push(node.right);
      }
    }
  }

  invert(root = this.root) {
    if (!root) return null;
    // let tmp = root.left;
    // root.left = root.right;
    // root.right = tmp;
    // this.invert(root.left);
    // this.invert(root.right);
    // return root;

    let left = this.invert(root.left);
    root.left = this.invert(root.right);
    root.right = left;

    return root;
  }
}

let nodes = [8, 3, 6, 4, 9, 11, 2, 5, 7];
const tree = new BinarySearchTree();

nodes.forEach((value) => tree.insert(value));
// tree.breadSearch();
// tree.preOrderTraverse();
// tree.inOrderTraverse();
// tree.postOrderTraverse();
tree.invert();
console.log(tree.breadSearch());

const ret = {
  root: {
    value: 8,
    left: {
      value: 3,
      left: {
        value: 2,
        left: null,
        right: null,
      },
      right: {
        value: 6,
        left: {
          value: 4,
          left: null,
          right: {
            value: 5,
            left: null,
            right: null,
          },
        },
        right: {
          value: 7,
          left: null,
          right: null,
        },
      },
    },
    right: {
      value: 9,
      left: null,
      right: {
        value: 11,
        left: null,
        right: null,
      },
    },
  },
};
