function parse(template) {
  let index = 0;
  let currentChar = template[index];

  let root = {
    type: 1,
    tag: 'root',
    children: [],
  };

  function advance(n) {
    index += n;
    currentChar = template[index];
  }

  function parseText(text) {
    const textStart = index;
    while (currentChar && currentChar !== '<' && currentChar != '{') {
      advance(1);
    }

    const text = template.slice(textStart, index);
    return {
      type: 3,
      content: text,
    };
  }

  function parseInterpolation() {
    advance(2);
    const start = index;
    while (currentChar && currentChar !== '}') {
      advance(1);
    }

    const content = template.slice(start, index);
    advance(2);
    return { type: 2, content: content };
  }

  function parseElement() {
    const tagStart = index;
    while (
      currentChar &&
      currentChar !== '>' &&
      currentChar !== ' ' &&
      currentChar !== '/'
    ) {
      advance(1);
    }
    const tagName = template.slice(tagStart, index);
    const elementNode = {
      type: 1,
      tag: tagName,
      children: [],
    };

    advance(1);

    while (currentChar && currentChar !== '<') {
      if (currentChar === '{') {
        elementNode.children.push(parseInterpolation());
      } else {
        elementNode.children.push(parseText);
      }
    }

    return elementNode;
  }

  while (index < template.length) {
    if (currentChar === '<') {
      root.children.push(parseElement());
    } else if (currentChar === '{') {
      root.children.push(parseInterpolation());
    } else {
      root.children.push(parseText());
    }
  }

  return root;
}
