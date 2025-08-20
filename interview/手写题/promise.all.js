Promise.all = function (promises) {
  let count = 0;
  let result = [];
  return new Promise((resolve, reject) => {
    for (let i = 0; i < promises.length; i++) {
      Promise.resolve(promises[i])
        .then(res => {
          result[i] = res;
          count++;
          if (count === promises.length) resolve(result);
        })
        .catch(err => {
          reject(err);
        });
    }
  });
};
