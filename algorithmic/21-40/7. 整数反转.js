// 给你一个 32 位的有符号整数 x ，返回将 x 中的数字部分反转后的结果。

// 如果反转后整数超过 32 位的有符号整数的范围 [−231,  231 − 1] ，就返回 0。

// 假设环境不允许存储 64 位整数（有符号或无符号）。

/**
 * @param {number} x
 * @return {number}
 */
/**
 * @param {number} x
 * @return {number}
 */
var reverse = function(x) {
    let result = 0;
    const MAX_INT = 2 ** 31 - 1; // 2147483647
    const MIN_INT = -(2 ** 31);  // -2147483648
    
    while (x !== 0) {
        // 获取最后一位
        let digit = x % 10;
        // 更新 x，去掉最后一位
        x = Math.trunc(x / 10);
        
        // 检查溢出：在添加新数字前，确保 result * 10 + digit 在范围内
        if (result > MAX_INT / 10 || (result === MAX_INT / 10 && digit > 7)) {
            return 0;
        }
        if (result < MIN_INT / 10 || (result === MIN_INT / 10 && digit < -8)) {
            return 0;
        }
        
        // 将当前结果 * 10 并加上新数字
        result = result * 10 + digit;
    }
    
    return result;
};