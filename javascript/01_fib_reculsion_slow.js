function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}
 

// Example usage:
console.writeLine(fibonacci(3)); // Output: 2
console.writeLine(fibonacci(5)); // Output: 5
console.writeLine(fibonacci(10)); // Output: 55

// Big O notation: O(2^n) time complexity and O(n) space complexity
