function isPowerOfTwoLog2(n) {
    if (n <= 0) return false; 
    return Number.isInteger(Math.log2(n));
}

console.log(isPowerOfTwoLog2(1));  // Output: true (2^0)
console.log(isPowerOfTwoLog2(2));  // Output: true (2^1)
console.log(isPowerOfTwoLog2(3));  // Output: false
console.log(isPowerOfTwoLog2(4));  // Output: true (2^2)
console.log(isPowerOfTwoLog2(5));  // Output: false
console.log(isPowerOfTwoLog2(16)); // Output: true (2^4)
console.log(isPowerOfTwoLog2(18)); // Output: false

// Big O notation: O(1) time complexity and O(1) space complexity