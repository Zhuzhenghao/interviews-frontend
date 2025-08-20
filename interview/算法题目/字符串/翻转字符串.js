function reverse(word) {
  let left = 0,
    right = word.length - 1;

  while (left < right) {
    [word[left], word[right]] = [word[right], word[left]];
    left++;
    right--;
  }

  return word;
}

const str = ['h', 'e', 'l', 'l', 'o'];

console.log(reverse(str));
