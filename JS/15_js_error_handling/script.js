
// We can manually generate an error using throw when a condition is not met.
// JavaScript-generated errors can be handled using try-catch.
// try contains risky code, and catch handles errors that occur inside try.

let a = prompt("Enter first number");
let b = prompt("Enter second number");

// prompt() always returns the entered value as a string.

// Using + directly concatenates strings instead of adding numbers.
// Example: "10" + "20" gives "1020".

// let sum = a + b;

// parseInt() converts a string into an integer before addition.
// Example: parseInt("10") + parseInt("20") gives 30.

// let sum = parseInt(a) + parseInt(b);

// isNaN() checks whether a value is not a valid number.
// If the user enters non-numeric text, isNaN() returns true.
// An empty string ("") and null are converted to 0 by isNaN(),
// so they are not rejected by this condition.

// If either value is invalid, throw manually generates an error.
if (isNaN(a) || isNaN(b)) {
    throw SyntaxError("Sorry this is not allowed");
}

let sum = parseInt(a) + parseInt(b);

console.log("The sum is", sum);

// Other arithmetic operators like -, * and / automatically
// convert numeric strings into numbers.

// x is not defined, so JavaScript generates a ReferenceError.
// try-catch handles errors that occur inside the try block.

// let x = 1;

try {
    console.log("The next sum is:", sum * x);
} 
catch (error) {
    // Executes when an error occurs inside the try block.
    // error contains information about the actual error.
    console.log("Error aa gya bhai");
}
finally {
    // Always executes whether an error occurs or not.
    // Used for cleanup tasks like closing files or database connections.
    console.log("Files are being closed and DB connection is being closed");
}

// Without finally, cleanup code can be written separately.
// However, this code is not guaranteed to execute in every situation.

console.log("Files are being closed and DB connection is being closed");


function main() {
    let x = 1;

    try {
        // x is defined here, so multiplication executes successfully.
        console.log("The next sum is:", sum * x);
        return true;
    } 
    catch (error) {
        // Handles errors if something goes wrong inside the try block.
        console.log("Error aa gya bhai");
        return false;
    }
    finally {
        // Executes even when try or catch contains a return statement.
        // Cleanup code runs before the function actually returns.
        console.log("Files are being closed and DB connection is being closed");
    }
}

// Calling main() executes the function.
main();
