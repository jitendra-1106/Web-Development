// function getdata(){
       // Simulate getting data from a server
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             resolve(455)
//         }, 3500);
//     })
// }

// console.log("Loading Modules..")
// console.log("Do something else")
// console.log("Load data")

// let data = getdata()

// data.then((v)=>{
//     console.log(data)
//     console.log("Process data")
//     console.log("task 2")
// })



// ASYNC AND AWAIT:
// async makes a function always return a Promise.
// await can be used inside an async function.
// It pauses the current async function until the Promise settles.

// async function main() allows us to use await inside main().
async function getdata() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(455)
        }, 3500);
    })
}



// Creating an async function to use await inside it.
async function main() {
    
    console.log("Loading Modules..")
    console.log("Do something else")
    console.log("Load data")
    
    // Without await, the function returns a Promise immediately.
    // The remaining code does not wait for that Promise to complete.
    // Waits for the Promise to fulfill and stores its resolved value in data.
    let data = await getdata()

    console.log(data)
    console.log("Process data")
    console.log("task 2")
}

// Calls main() without blocking the rest of JavaScript execution.
main()


// IMPORTANT POINTS:

// await pauses only the current async function, not the entire JavaScript execution.

// Other synchronous code and asynchronous tasks can continue while await is waiting.

// async/await provides a cleaner way to handle Promises instead of using .then() and .catch().

// If a Promise is rejected, await throws an error that can be handled using try...catch.

// Async/await makes asynchronous code easier to read and manage.
