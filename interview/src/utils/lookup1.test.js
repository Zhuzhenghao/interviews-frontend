import lookup from './lookup1.js';

let user = {
  name: 'Max',
  school: {
    name: '上海',
  },
  hobbies: ['fish'],
};

test(`look up school.name from user ${user}`, () => {
  expect(lookup(user, 'school.name')).toBe('上海');
});

test(`look up hobbies.0 from user ${user}`, () => {
  expect(lookup(user, 'hobbies.0')).toBe('fish');
});
