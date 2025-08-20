const handler = {
  get: function (target, prop, receiver) {
    // target 是原始对象
    // prop 是访问的属性
    // receiver 是proxy对象
    console.log(`访问属性：${prop}`);

    return prop in target ? target[prop] : 37; // 返回默认值 37
  },
  set: function (target, prop, value, receiver) {
    console.log(`设置属性 ${prop} 为 ${value}`);

    target[prop] = value;
    return true; // 表示设置成功
  },
};

const proxy = new Proxy({}, handler);
proxy.a = 1;
console.log(proxy.a);
console.log(proxy.b);

// 1. 响应式对象的创建
function reactive(target) {
  return new Proxy(target, {
    get(target, key, receiver) {
      // 依赖收集
      track(target, key);
      return Reflect.get(target, key, receiver);
    },
    set(target, key, value, receiver) {
      const result = Reflect.set(target, key, value, receiver);
      trigger(target, key);
      return result;
    },
  });
}

// 2. 依赖收集（track）

// 当前的活动的effect
let activeEffect = null;

// 存储依赖的容器
const targetMap = new WeakMap();

function track(target, key) {
  if (!activeEffect) return;

  // 获取 target 的依赖映射
  let depsMap = targetMap.get(target);
  if (!depsMap) {
    depsMap = new Map();
    targetMap.set(target, depsMap);
  }

  // 获取 key 对应的依赖
  let dep = depsMap.get(key);
  if (!dep) {
    dep = new Set();
    depsMap.set(key, dep);
  }

  // 将当前的 effect 加入依赖集合
  dep.add(activeEffect);
}

// 3. 注册依赖 （effect 函数）
function effect(fn) {
  const effectFn = () => {
    activeEffect = effectFn;
    fn();
    activeEffect = null;
  };

  effectFn();
}

function trigger(target, key) {
  const depsMap = targetMap.get(target);
  if (!depsMap) return;

  const dep = depsMap.get(key);
  if (dep) {
    dep.forEach(effectFn => effectFn());
  }
}

const state = reactive({ count: 0 });

effect(() => {
  console.log(`Count: ${state.count}`);
});

state.count++; // 修改 state.count
// 输出:
// Count: 0 （初始化）
// Count: 1 （响应式更新）
