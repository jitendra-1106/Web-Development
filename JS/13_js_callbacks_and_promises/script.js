
// JavaScript executes synchronous code in order.

// Displaying messages in the console
console.log("Jitendra is a hacker.");
console.log("Mohit is a hacker");
// console.log('Mohit is a hacker'); // Single quotes are also valid.

// setTimeout() is an asynchronous function.
// Its callback runs after the current synchronous code finishes.
// Even with 0ms delay, it does not execute immediately.
setTimeout(() => {
    console.log("I am inside settimeout");
}, 0);

// Passing another callback function to setTimeout().
setTimeout(() => {
    console.log("I am inside settimeout 2");
}, 0);

// This synchronous code runs before the setTimeout callbacks.
console.log("The End");

//ex - 01-------------------------------------------------------------->
// A normal function
const greet = () => {
    console.log("Hello Jitendra");
}

// Another function that accepts a callback
const process = (callback) => {
    console.log("Processing...");
    callback(); // Calling the received function
}

process(greet);

// Passing a function reference as an argument.
// The function is not executed immediately; it can be called later using callback().
// process(greet);

// Calling the function immediately and passing its return value as an argument.
// If greet() has no return statement, undefined is passed to process().
// process(greet());


//ex -02------------------------------------------------------------>
const college = (callback) => {
    console.log("Reached college");

    callback(); // Execute the callback after reaching college.
};

const callMe = () => {
    console.log("Calling Jitendra...");
};

college(callMe);


//ex-03--------------------------------------------------->
// A normal function
const fn = () => {
    console.log("Nothing");
};

// This function receives another function's argument.
const callback = (arg) => {
    console.log(arg);
    fn(); // Calling another function from inside the callback.
};

// This function loads an external JavaScript file.
const loadscript = (src, callback) => {

    // Creating a new script element.
    let sc = document.createElement("script");

    // Setting the external JavaScript file URL.
    sc.src = src;

    // Calls the callback immediately and assigns its return value to onload.
    // This is incorrect when we want the callback to execute after the script loads.
    sc.onload = callback("Jitendra", fn); 

    // Assigning a callback to execute after the script loads.
    // The arrow function prevents the callback from running immediately.
    sc.onload = () => callback("Jitendra");

    // Adding the script element to the HTML document.
    document.head.append(sc);
};

// Passing the callback function as an argument.
loadscript(
    "https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.1/prism.min.js",
    callback
);

// Passing an arrow function directly as a callback.
// loadscript(
//     "https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.1/prism.min.js",
//     (arg) => {
//         console.log(arg);
//     }
// );


//notes--------------------------------->>
// Callback is a function passed as an argument to another function.
// It can be executed inside the receiving function whenever needed.
// A callback can be synchronous or asynchronous.

// setTimeout() is a built-in JavaScript function that schedules a callback.
// It executes the callback after the specified delay.
// Even with 0ms delay, the callback runs after the current synchronous code.

// Callback is a programming concept, whereas setTimeout() is a built-in function.
// setTimeout() uses a callback function to perform an action after a delay.