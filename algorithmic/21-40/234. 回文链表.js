// 给你一个单链表的头节点 head ，请你判断该链表是否为回文链表。如果是，返回 true ；否则，返回 false 。

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */

// 解决方案
// 最优解法是使用快慢指针找到链表中点，反转后半部分链表，然后比较前后半部分是否相同，最后恢复链表结构以保持原结构。
/**
 * @param {ListNode} head
 * @return {boolean}
 */
var isPalindrome = function (head) {
  if (!head || !head.next) return true;

  // 步骤 1：用快慢指针找到中点
  let slow = head,
    fast = head;
  while (fast.next && fast.next.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  // 步骤 2：反转后半部分链表
  let secondHalf = reverseList(slow.next);

  // 步骤 3：比较前半部分和反转后的后半部分
  let p1 = head,
    p2 = secondHalf;
  while (p2) {
    if (p1.val !== p2.val) return false;
    p1 = p1.next;
    p2 = p2.next;
  }

  // 步骤 4：（可选）恢复链表
  slow.next = reverseList(secondHalf);

  return true;
};

// 辅助函数：反转链表
function reverseList(head) {
  let prev = null,
    curr = head;
  while (curr) {
    let next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}
