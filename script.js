let num1 = prompt("First number:");
let num2 = prompt("Second number:");

if(!num1 || !num2 || isNaN(num1) || isNaN(num2)) {
	alert("Invalid input. Please enter a valid number.");
} else {
	let sum = Number(num1) + Number(num2);

	alert(`The sum of ${num1} and ${num2} is ${sum}.`)
}