function binarySearch(arr, target) {
    let leftindex = 0;
    let rightindex = arr.length - 1;

    while (leftindex <= rightindex) {
        const mid = Math.floor((leftindex + rightindex) / 2);
        if (arr[mid] === target) {
            return mid; // Target found
        } else if (arr[mid] < target) {
            leftindex = mid + 1; // Search in the right half
        } else {
            rightindex = mid - 1; // Search in the left half
        }
    }
    return -1; // Target not found
}   

// Example usage:
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(binarySearch(arr, 5));  // Output: 4
console.log(binarySearch(arr, 1));  // Output: 0
console.log(binarySearch(arr, 10)); // Output: 9
console.log(binarySearch(arr, 11)); // Output: -1

// Big O notation: O(log n) time complexity and O(1) space complexity   