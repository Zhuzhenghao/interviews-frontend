/**
  49. 字母异位词分组
  给你一个字符串数组，请你将 字母异位词 组合在一起。可以按任意顺序返回结果列表。
  字母异位词 是由重新排列源单词的所有字母得到的一个新单词。

  示例 1:
  输入: strs = ["eat", "tea", "tan", "ate", "nat", "bat"]
  输出: [["bat"],["nat","tan"],["ate","eat","tea"]]
  
  示例 2:
  输入: strs = [""]
  输出: [[""]]

  示例 3:
  输入: strs = ["a"]
  输出: [["a"]]

思路：先排序，再 map 找一找
 */

// const strs = ['a'];
// const strs = [''];

const groupAnagrams = strs => {
  const map = new Map();

  strs.forEach(str => {
    const key = Array.from(str).sort().toString();

    const target = map.get(key);
    if (!target) {
      map.set(key, [str]);
    } else {
      target.push(str);
    }
  });

  return Array.from(map.values());
};

const strs = ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'];
console.log(groupAnagrams(strs));
