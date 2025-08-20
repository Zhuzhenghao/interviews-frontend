function get(obj, path) {
  const paths = path.split('.');
  if (!paths.length) {
    return obj[path];
  }
  let temp = obj;
  paths.forEach((path) => {
    temp = temp[path];
  });
  return temp;
}

const user = {
  name: 'Max',
  address: {
    province: 'Solomon Islands',
    city: 'South Nelshaven',
  },
  hobbies: ['fish', 'ball'],
};

console.log(get(user, 'address.city'));
