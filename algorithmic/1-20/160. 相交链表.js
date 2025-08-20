// 给你两个单链表的头节点 headA 和 headB ，请你找出并返回两个单链表相交的起始节点。如果两个链表不存在相交节点，返回 null 。

// 图示两个链表在节点 c1 开始相交：

// 题目数据 保证 整个链式结构中不存在环。

// 注意，函数返回结果后，链表必须 保持其原始结构 。

// 自定义评测：

// 评测系统 的输入如下（你设计的程序 不适用 此输入）：

// intersectVal - 相交的起始节点的值。如果不存在相交节点，这一值为 0
// listA - 第一个链表
// listB - 第二个链表
// skipA - 在 listA 中（从头节点开始）跳到交叉节点的节点数
// skipB - 在 listB 中（从头节点开始）跳到交叉节点的节点数
// 评测系统将根据这些输入创建链式数据结构，并将两个头节点 headA 和 headB 传递给你的程序。如果程序能够正确返回相交节点，那么你的解决方案将被 视作正确答案 。

/**
 * Definition for singly-linked list.
 * function ListNode(val) {
 *     this.val = val;
 *     this.next = null;
 * }
 */

// 假设：
// 链表 A：长度为 a + c，其中 a 是独有部分，c 是相交部分。
// 链表 B：长度为 b + c，其中 b 是独有部分，c 是相交部分。
// 指针 A 遍历路径：a + c（A 链表） + b + c（B 链表）= a + b + 2c。
// 指针 B 遍历路径：b + c（B 链表） + a + c（A 链表）= b + a + 2c。
// 两路径长度相等，且在遍历 c（相交部分）时，指针会同时到达相交节点。
// 如果无相交（c = 0），两指针会在遍历 a + b 后同时到达 null。

/**
 * @param {ListNode} headA
 * @param {ListNode} headB
 * @return {ListNode}
 */
// var getIntersectionNode = function (headA, headB) {
//   let A = headA;
//   let B = headB;

//   while (A !== null && B !== null) {
//     A = A.next;
//     B = B.next;
//   }

//   let left = A == null ? headB : headA;
//   let right = A === null ? B : A;
//   let short = A == null ? headA : headB;

//   while (right !== null) {
//     right = right.next;
//     left = left.next;
//   }

//   while (left !== null) {
//     if (left === short) {
//       return left;
//     }
//     left = left.next;
//     short = short.next;
//   }

//   return null;
// };
var getIntersectionNode = function (headA, headB) {
  if (headA === null || headB === null) {
    return null;
  }

  let pointerA = headA;
  let pointerB = headB;

  while (pointerA !== pointerB) {
    pointerA = pointerA ? pointerA.next : headB;
    pointerB = pointerB ? pointerB.next : headA;
  }

  return pointerA;
};
