const regex1 = RegExp('foo*', 'g');
const str1 = 'table football, foosball';
let array1;

while ((array1 = regex1.exec(str1)) !== null) {
  console.log(array1);
  console.log(`Found ${array1[0]}. Next starts at ${regex1.lastIndex}.`);
}

var re = /quick\s(brown).+?(jumps)/gi;
var result = re.exec('The Quick Brown Fox Jumps Over The Lazy Dog');
console.log(result);
console.log(re.source);
console.log(re.global);

let myRe = /ab*/gi;
let str = 'abbcdefabbBBBh';
let myArray;
while ((myArray = myRe.exec(str)) != null) {
  let msg = `Found ${myArray[0]}.`;
  msg += `Next match starts at ${myRe.lastIndex}`;
  console.log(myArray);
  console.log(msg);
}
