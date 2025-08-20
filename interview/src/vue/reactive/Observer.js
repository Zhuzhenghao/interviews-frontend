import defineReactive from './defineReactive.js';
import { def } from './utils.js';
import { arrayMethods } from './array.js';

export default class Observer {
  constructor(value) {
    def(value, '__ob__', this, false);
    // console.log('Observer', value);
    if (Array.isArray(value)) {
      Object.setPrototypeOf(value, arrayMethods);
    } else {
      this.walk(value);
    }
  }

  walk(value) {
    for (const key in value) {
      defineReactive(value, key);
    }
  }
}
