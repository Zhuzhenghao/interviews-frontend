/**
 * JSON.stringify和JSON.patse的弊端
 * 1.他无法实现对函数 、RegExp等特殊对象的克隆
 * 2.会抛弃对象的constructor,所有的构造函数会指向Object
 * 3.对象有循环引用,会报错
 */

const isType = (obj, type) => {
  if (typeof obj !== 'object') return false;
  const typeString = Object.prototype.toString.call(obj);
  let flag;
  switch (type) {
    case 'Array':
      flag = typeString === '[object Array]';
      break;
    case 'Date':
      flag = typeString === '[object Date]';
      break;
    case 'RegExp':
      flag = typeString === '[object RegExp]';
      break;
    default:
      flag = false;
  }
  return flag;
};

const getRegExp = (re) => {
  var flags = '';
  if (re.global) flags += 'g';
  if (re.ignoreCase) flags += 'i';
  if (re.multiline) flags += 'm';
  return flags;
};

const clone = function (parent) {
  // 维护两个储存循环引用的数组
  const parents = [];
  const children = [];

  // 维护两个储存循环引用的数组
  function _clone(parent) {
    if (parent === null) return null;
    if (typeof parent !== 'object') return parent;

    let child;
    if (isType(parent, Array)) {
      child = [];
    } else if (isType(parent, Date)) {
      child = new Date(parent.getTime());
    } else if (isType(parent, RegExp)) {
      child = new RegExp(parent.source, getRegExp(parent));
      if (parent.lastIndex) child.lastIndex = parent.lastIndex;
    } else {
      child = Object.create(Reflect.getPrototypeOf(parent));
    }

    const index = parents.indexOf(parent);

    if (index > -1) {
      return children[index];
    }

    parents.push(parent);
    children.push(child);

    for (let key in parent) {
      child[key] = _clone(parent[key]);
    }

    return child;
  }
  return _clone(parent);
};

let user = clone({
  name: 'max',
  date: Date.now(),
});

console.log(user);
