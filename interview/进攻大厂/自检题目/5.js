const bird = {
  size: 'small'
}

const mouse = {
  name: 'Mickey',
  small: true
}

// A: mouse.bird.size
// B: mouse[bird.size]
// C: mouse[bird["size"]]
// D: All of them are valid