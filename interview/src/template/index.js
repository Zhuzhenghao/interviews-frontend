// 实现一个简易模板引擎输入 <p>{{user.name}}</p>, {name: "Max"},输出 <p>Max</p>

function render(template, data) {
  let queue = [];
  let keys = [];
  let i = (j = 0);
  while (i < template.length) {
    if (template[i] === '{' && template[i - 1] === '{') {
      j = i;
      keys.push(template[i]);
      continue;
    }
    queue[]
    if (template[i] === '}') {
    }
  }

  return template;
}

const template = `<p>{{thing}}</p>{{mode}}`;

const data = {
  user: {
    name: 'Max',
  },
};

console.log(render(template, data));
