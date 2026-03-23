// let num1 = prompt("Enter the first number:");
// let num2 = prompt("Enter the second number:");


let num1 = prompt("First number:");
let num2 = prompt("Second number:");

// Strictly check if input is empty, null, or text
if (!num1 || !num2 || isNaN(num1) || isNaN(num2)) {
    
    // Show the error message in a pop-up
    alert("Invalid input. Please enter a valid number.");
    
} else {
    
    // Convert to numbers and calculate the sum
    let sum = Number(num1) + Number(num2);
    
    // Show the final calculation in a pop-up
    alert(`The sum of ${num1} and ${num2} is ${sum}.`);
}