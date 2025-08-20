function tryCatch() {
  let a = 12;
  let b = 2;
  let result;
  try {
    result = a / c;
  } finally {
    // catch (e) {
    //   console.log('error:', e);
    // }
    console.log('finally');
  }
  return result;
}

console.log(tryCatch());
