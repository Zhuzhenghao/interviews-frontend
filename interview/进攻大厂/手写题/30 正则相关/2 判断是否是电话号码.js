function isPhoneNumber(phone) {
  return /^1[34578]\d{9}$/.test(phone)
}


console.log(isPhoneNumber('13800138000')) // true
console.log(isPhoneNumber('138001380001')) // false
console.log(isPhoneNumber('1380013800')) // false
