class ListNode {
  constructor(value, next, random) {
    this.value = value;
    this.next = next;
    this.random = random;
  }
}

class RandomLinkedList {
  constructor(head) {
    this.head = head;
  }

  append(node) {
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

  clone() {
    let current = this.head;
    while (current) {
      let cloneNode = new ListNode(current.value);
      cloneNode.next = current.next;
      current.next = cloneNode;
      current = cloneNode.next;
    }

    current = this.head;
    while (current) {
      if (current.random) {
        current.next.random = current.random.next;
      }
      current = current.next.next;
    }

    current = this.head;
    const result = current.next;
    let clonedNode;
    while (current && current.next) {
      clonedNode = current.next;
      current.next = clonedNode.next;
      current = clonedNode;
    }

    return result;
  }
}

const list = new RandomLinkedList(new ListNode(0, null, null));

const node5 = new ListNode(5, null, null);
const node3 = new ListNode(3, null, null);
const node1 = new ListNode(1, null, node3);
const node2 = new ListNode(2, null, node5);
const node4 = new ListNode(4, null, node1);

list.append(node1);
list.append(node2);
list.append(node3);
list.append(node4);
list.append(node5);

console.log(list.clone());
