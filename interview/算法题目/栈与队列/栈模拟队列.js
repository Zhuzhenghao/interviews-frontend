class Queue {
  inStack = [];
  outStack = [];

  push(ele) {
    this.inStack.push(ele);
  }

  pop() {
    if (this.outStack.length) return this.outStack.pop();
    while (this.inStack.length) {
      this.outStack.push(this.inStack.pop());
    }
    return this.outStack.pop();
  }
}

let queue = new Queue();

queue.push(2);
queue.push(3);
queue.push(4);
console.log(queue.pop());
console.log(queue.pop());

queue.push(6);
queue.push(7);
console.log(queue.pop());
console.log(queue.pop());
