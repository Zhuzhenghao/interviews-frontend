let numbers = [1, 4, 3, 2, 2];

let sum = 4;

function print(numbers, sum) {
  let map = new Map();
  for (let i = 0; i < numbers.length; i++) {
    const rest = sum - numbers[i];
    if (map.get(rest)) {
      console.log([numbers[i], rest]);
      continue;
    }
    map.set(numbers[i], true);
  }
}

print(numbers, sum);
