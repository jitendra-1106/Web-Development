import fs from "fs/promises"
// const fs = require("fs/promises")


// Top-Level Await: Allows us to use await directly at the top level of an ES module,
// without wrapping it inside an async function.
// It waits for a Promise to resolve before executing the next line.


// Reads the file asynchronously and returns its content as a Promise.
let a = await fs.readFile("jk2.txt")

// Appends new content at the end of the file asynchronously.
// Returns a Promise that resolves when the operation is completed.
let b = await fs.appendFile("jk2.txt", "\n\n\n\nthis is amazing promise")

// Converts the Buffer into readable text and prints the result.
console.log(a.toString(), b)