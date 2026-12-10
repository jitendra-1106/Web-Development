
// Module: A reusable unit of code (file or functionality) that can be used in other files.

// Package: A collection of one or more modules distributed for reuse, usually installed through npm.

// fs: Stands for File System. A built-in Node.js module used to work with files and folders.

// ESM (when "type": "module" is set in package.json):
// import fs from "node:fs";
// console.log(fs)

// CommonJS:
// const fs = require("node:fs");
const fs = require("fs");

console.log(fs);

console.log("starting");

// Synchronous: Blocks further code execution until the file operation is completed.
// fs.writeFileSync("jk.txt", "Jitendra is the best");

// Asynchronous: Does not block further code execution.
// The callback runs when the file operation is completed.
fs.writeFile("jk2.txt", "I am the best", (error) => {
    if (error) {
        console.log(error);
        return;
    }
    console.log("done");

    // Reads the file asynchronously after the write operation is completed.
    fs.readFile("jk2.txt", (error, data) => {
        if (error) {
            console.log(error);// Check whether file reading failed
            return;
        }

        // readFile returns a Buffer by default; toString() converts it into readable text.
        console.log(data.toString());
    });
});

// Appends data to the end of a file without removing existing content.
// Creates the file if it does not exist.
fs.appendFile("jk2.txt", "jkrobo", (error) => {
    if (error) {
        console.log(error);
        return;
    }

    console.log("Append completed");
});

console.log("ending");
