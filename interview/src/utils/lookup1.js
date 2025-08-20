export default function lookup(obj, key) {
  const keys = key.split('.');

  let temp = obj;

  keys.forEach((key) => {
    temp = temp[key];
  });

  return temp;
}
