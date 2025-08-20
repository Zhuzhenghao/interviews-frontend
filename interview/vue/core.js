/*
  vue数据双向绑定是通过数据劫持结合发布者 - 订阅者模式的方式来实现的;
  1.实现一个监听器Observer，用来劫持并监听所有属性，如果有变动的，就通知订阅者。
  2.实现一个订阅者Watcher，可以收到属性的变化通知并执行相应的函数，从而更新视图。
  3.实现一个解析器Compile，可以扫描和解析每个节点的相关指令，并根据初始化模板数据以及初始化相应的订阅器。
  https://github.com/canfoo/self-vue/blob/master/v3/js/compile.js
*/
// 1、实现一个Observer 监听器
class Observer {
  constructor(data) {
    this.data = data;
    this.walk(data);
  }

  walk(data) {
    Object.keys(data).forEach(key => {
      this.defineReactive(data, key, data[key]);
    });
  }

  defineReactive(data, key, val) {
    observe(val); // 递归遍历所有的子属性
    let dep = new Dep();
    Object.defineProperty(data, key, {
      enumerable: true,
      configurable: true,
      get: function () {
        console.log('然后触发这里的get', key);
        console.log(Dep.target);

        if (Dep.target) {
          dep.addSubs(Dep.target);
        }
        return val;
      },
      set: function (newVal) {
        if (val === newVal) return;
        val = newVal;
        console.log(
          '属性' + key + '已经被监听了，现在值为：“' + newVal.toString() + '”'
        );
        dep.notify();
      },
    });
  }
}

function observe(value) {
  if (!value || typeof value !== 'object') {
    return;
  }
  return new Observer(value);
}

class Dep {
  static target = null;

  constructor() {
    this.subs = [];
  }

  addSubs(sub) {
    this.subs.push(sub);
  }

  notify() {
    this.subs.forEach(sub => {
      sub.update();
    });
  }
}

// 订阅者
class Watcher {
  constructor(vm, exp, cb) {
    this.vm = vm;
    this.exp = exp;
    this.cb = cb;
    this.value = this.get(); // 将自己添加到订阅器的操作
  }

  get() {
    Dep.target = this;
    const value = this.vm[this.exp]; // 强制执行监听器里的get函数
    Dep.target = null;
    return value;
  }

  run() {
    const value = this.vm[this.exp];
    const oldVal = this.value;
    if (value !== oldVal) {
      this.value = value;
      this.cb.call(this.vm, value, oldVal);
    }
  }

  update() {
    this.run();
  }
}

// 3、实现Compile
class Compile {
  constructor(el, vm) {
    this.vm = vm;
    this.el = document.querySelector(el);
    this.fragment = null;
    this.init();
  }

  init() {
    if (this.el) {
      this.fragment = this.nodeToFragment(this.el);
      this.compileElement(this.fragment);
      this.el.appendChild(this.fragment);
    } else {
      console.log('DOM 元素不存在');
    }
  }

  nodeToFragment(el) {
    let fragment = document.createDocumentFragment();
    let child = el.firstChild;
    while (child) {
      fragment.appendChild(child);
      child = el.firstChild;
    }
    return fragment;
  }

  compileElement(el) {
    let childNodes = el.childNodes;
    [].slice.call(childNodes).forEach(node => {
      let reg = /\{\{(.*)\}\}/;
      let text = node.textContent;

      console.log(text);
      if (this.isTextNode(node) && reg.test(text)) {
        this.compileText(node, reg.exec(text)[1]);
      }

      if (node.childNodes && node.childNodes.length) {
        this.compileElement(node);
      }
    });
  }

  compileText(node, exp) {
    let initText = this.vm[exp];
    this.updateText(node, initText);
    new Watcher(this.vm, exp, value => {
      this.updateText(node, value);
    });
  }

  updateText(node, value) {
    node.textContent = typeof value === void 0 ? '' : value;
  }

  isTextNode(node) {
    return node.nodeType === 3;
  }
}

export default class Vue {
  constructor(options) {
    this.vm = this;
    this.data = options.data;

    Object.keys(this.data).forEach(key => {
      this.proxyKeys(key);
    });

    observe(this.data);
    new Compile(options.el, this.vm);
  }

  proxyKeys(key) {
    Object.defineProperty(this, key, {
      enumerable: false,
      configurable: true,
      get: function () {
        console.log('先触发这里的get', key);
        return this.data[key];
      },
      set: function (newVal) {
        this.data[key] = newVal;
      },
    });
  }
}
