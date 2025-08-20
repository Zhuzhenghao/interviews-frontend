import observe from './observe.js';

export default function defineReactive(data, key, val) {
  console.log('defineReactive', key);
  if (arguments.length == 2) {
    val = data[key];
  }
  let childOb = observe(val);

  Object.defineProperty(data, key, {
    configurable: true,
    enumerable: true,
    get() {
      console.log('你试图访问' + key + '属性');
      return val;
    },
    set(newValue) {
      console.log('你试图设置' + key + '属性');
      console.log('newValue', newValue);
      val = newValue;
      childOb = observe(newValue);
    },
  });
}
