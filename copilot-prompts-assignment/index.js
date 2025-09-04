// Function 1: Text Formatter
// Brief, ambiguous comment: Format a string to capitalize the first letter of each word.
function formatText(input) {
    return input.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

// Refined comment: Format a string to capitalize the first letter of each word, ensuring proper handling of extra spaces and non-alphabetic characters.
function formatText(input) {
    return input
        .trim()
        .split(/\s+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
}

// Explanation: The refined prompt improved the output by addressing edge cases such as extra spaces, mixed casing, and non-alphabetic characters. It ensures consistent formatting and robustness.

// Function 2: Number Validator
// Brief, ambiguous comment: Check if a number is positive and an integer.
function isValidNumber(num) {
    return Number.isInteger(num) && num > 0;
}

// Refined comment: Validate if the input is a positive integer, ensuring the input is of type "number" and not a string or other type.
function isValidNumber(num) {
    return typeof num === 'number' && Number.isInteger(num) && num > 0;
}

// Explanation: The refined prompt improved the output by adding a type check to ensure the input is a number, avoiding false positives for numeric strings or other types.

// Function 3: Array Filter
// Brief, ambiguous comment: Filter an array of objects based on a condition.
function filterArray(data, key, value) {
    return data.filter(item => item[key] === value);
}

// Example dataset and refined comment: Filter an array of objects to find entries matching a specific key-value pair. Ensure the function handles missing keys gracefully.
const sampleData = [
    { id: 1, name: 'Alice', age: 25 },
    { id: 2, name: 'Bob', age: 30 },
    { id: 3, name: 'Charlie', age: 25 },
    { id: 4, name: 'Diana', age: 35 }
];

function filterArray(data, key, value) {
    return data.filter(item => item.hasOwnProperty(key) && item[key] === value);
}

// Explanation: The refined prompt improved the output by ensuring the function checks for the existence of the key before attempting to access its value, preventing runtime errors.

// Function 4: Date Formatter
// Brief, ambiguous comment: Format a date into a readable string.
function formatDate(date) {
    return date.toLocaleDateString();
}

// Refined comment: Format a JavaScript Date object into a readable string in the format "YYYY-MM-DD". Ensure the input is a valid Date object.
function formatDate(date) {
    if (!(date instanceof Date) || isNaN(date)) {
        throw new Error('Invalid Date');
    }
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Explanation: The refined prompt improved the output by specifying the desired format ("YYYY-MM-DD") and adding validation to ensure the input is a valid Date object.

// Summary Comment:
// The refined prompts consistently improved the output by addressing edge cases, specifying desired formats, and ensuring robustness. The most effective refinement technique was adding detailed requirements and edge case handling, which made the functions more reliable and versatile.

// Test Cases
console.log(formatText("hello world")); // Output: "Hello World"
console.log(formatText("  multiple   spaces here  ")); // Output: "Multiple Spaces Here"

console.log(isValidNumber(10)); // Output: true
console.log(isValidNumber("10")); // Output: false

console.log(filterArray(sampleData, 'age', 25)); // Output: [{ id: 1, name: 'Alice', age: 25 }, { id: 3, name: 'Charlie', age: 25 }]
console.log(filterArray(sampleData, 'name', 'Bob')); // Output: [{ id: 2, name: 'Bob', age: 30 }]

console.log(formatDate(new Date(2025, 8, 4))); // Output: "2025-09-04"

// Invalid date test (should not crash the program)
try {
    console.log(formatDate(new Date("invalid date")));
  } catch (e) {
    console.log("Error handled:", e.message);
  }
  