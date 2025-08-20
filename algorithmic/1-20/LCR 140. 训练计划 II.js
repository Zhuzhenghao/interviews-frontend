// 给定一个头节点为 head 的链表用于记录一系列核心肌群训练项目编号，请查找并返回倒数第 cnt 个训练项目编号。

// 示例 1：

// 输入：head = [2,4,7,8], cnt = 1
// 输出：8

// 剑指 Offer 22. 链表中倒数第k个节点

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} cnt
 * @return {ListNode}
 */
var trainingPlan = function (head, cnt) {
  let fast = head;
  let slow = head;
  while (cnt > 0) {
    if (!fast) return null; // 如果链表长度不足 cnt，返回 null
    fast = fast.next;
    cnt--;
  }
  while (fast != null) {
    fast = fast.next;
    slow = slow.next;
  }

  return slow;
};
