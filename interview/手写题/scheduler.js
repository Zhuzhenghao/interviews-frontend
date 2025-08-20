class Scheduler {
  constructor(max = 2) {
    this.maxCount = max;
    this.runningCount = 0;
    this.queue = [];
  }

  add(task) {
    this.queue.push(task);
  }

  start() {
    for (let i = 0; i < this.maxCount; i++) {
      this.request();
    }
  }

  request() {
    if (!this.queue || !this.queue.length || this.runningCount >= this.maxCount)
      return;

    this.runningCount++;
    this.queue
      .shift()()
      .then(() => {
        this.runningCount--;
        this.request();
      });
  }
}

const timeout = time =>
  new Promise(resolve => {
    setTimeout(resolve, time);
  });

const scheduler = new Scheduler();

const addTask = (time, order) => {
  scheduler.add(() => timeout(time).then(() => console.log(order)));
};

addTask(1000, '1');
addTask(500, '2');
addTask(300, '3');
addTask(400, '4');
scheduler.start();
