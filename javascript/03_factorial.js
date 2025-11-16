function fib_iteration(n) {
    let result = 1
    for (let i = 2; i <= n; i++) {
        result = result*i; 
    }
    return result
}

// Example usage:
console.log(fib_iteration(0)); // Output: 1
console.log(fib_iteration(1)); // Output: 1
console.log(fib_iteration(5)); // Output: 120
console.log(fib_iteration(10)); // Output: 3628800

// Big O notation: O(n) time complexity and O(1) space complexity