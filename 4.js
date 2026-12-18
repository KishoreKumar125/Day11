
// Import Named Exports and Default Export
import greet, { add, multiply } from "./utils.js";

// Call Functions
const message = greet("Kishore");

const sum = add(10, 20);

const product = multiply(5, 4);

// Display in Browser
document.getElementById("greeting").textContent =
    message;

document.getElementById("addition").textContent =
    "Addition: " + sum;

document.getElementById("multiplication").textContent =
    "Multiplication: " + product;

// Console Output
console.log(message);
console.log("Addition:", sum);
console.log("Multiplication:", product);

console.log("ES Modules Working Successfully!");
