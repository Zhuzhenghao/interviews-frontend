new Promise((resolve, reject) => {
  setImmediate(() => {
    try {
      console.log('errrrrrrrr', error);

      throw new Error('ssss');
    } catch (err) {
      console.log('in me', err);
    }
  });
})
  .then((res) => {
    console.log(res);
  })
  .catch((e) => {
    console.log('==========', e);
  });

try {
  setTimeout(() => {
    throw new Error('errror');
  });
  console.log('enddd')
} catch (error) {
  console.log(error);
}

window.onerror = (event) => {
  console.log(event);
};
