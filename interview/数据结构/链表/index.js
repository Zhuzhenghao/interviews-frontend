class ListNode {
  constructor(value, next) {
    this.value = value;
    this.next = next;
  }
}

class LinkedList {
  length = 0;
  head = null;

  append(node) {
    this.length++;
    if (!this.head) {
      this.head = node;
      return;
    }
    let tail = this.head;
    while (tail.next) {
      tail = tail.next;
    }
    tail.next = node;
  }

  insert() {}

  printListFromTailToHead() {
    let array = [];
    let current = this.head;
    while (current) {
      array.unshift(current);
      current = current.next;
    }
    return array;
  }

  reverse() {
    let headNode = this.head;
    let currentNode = null;
    while (this.head && this.head.next) {
      currentNode = this.head.next;
      this.head.next = currentNode.next;
      currentNode.next = headNode;
      headNode = currentNode;
    }
    return headNode;
  }
}
