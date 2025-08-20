import Observer from './Observer.js';

export default function observe(value) {
  console.log('observe', value, typeof value);
  if (typeof value !== 'object') return;

  let ob;
  if (value.__ob__ !== undefined) {
    ob = value.__ob__;
  } else {
    ob = new Observer(value);
  }

  return ob;
}
