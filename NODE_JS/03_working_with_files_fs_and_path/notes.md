# Node.js – File System (fs), Promises and Path Module

## 1. Built-in Modules

Node.js provides built-in modules like `fs`, `http`, and `path`.

- They provide ready-made functions for performing different tasks.
- We do not need to install them using npm.

```js
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
```

## 2. Exploring a Module

When we import or require a module and print it using `console.log()`, we can see the functions and properties provided by that module.

```js
import fs from "node:fs";

console.log(fs);
```

- The output shows the available functions and properties of the module.
- We can use these functions to perform different operations.

For example:
- `fs.readFile()` – Reads a file.
- `fs.writeFile()` – Writes data into a file.
- `fs.appendFile()` – Adds data at the end of a file.
- `fs.unlink()` – Deletes a file.

**Remember:** A module provides reusable functions that we can use in our programs.

## 3. File System (fs) Module

`fs` stands for **File System**.

It is a built-in Node.js module used to work with files and folders.

### Important fs Methods

| Method | Purpose |
|---|---|
| `readFile()` | Reads file content asynchronously. |
| `readFileSync()` | Reads file content synchronously. |
| `writeFile()` | Creates or overwrites a file. |
| `writeFileSync()` | Creates or overwrites a file synchronously. |
| `appendFile()` | Adds new content at the end of a file. |
| `appendFileSync()` | Appends content synchronously. |
| `unlink()` | Deletes a file. |
| `mkdir()` | Creates a directory. |

### writeFile() vs appendFile()

- `writeFile()` overwrites existing content.
- `appendFile()` preserves existing content and adds new data at the end.
- Both create the file if it does not exist.

## 4. Synchronous vs Asynchronous

**Synchronous:**
- Executes one operation at a time.
- The next line waits until the current operation finishes.
- Blocks further execution on the main thread.

Example:
```js
fs.writeFileSync("jk.txt", "Hello");
console.log("Done");
```

**Asynchronous:**
- Starts an operation without blocking further code execution.
- The next line can execute while the operation is in progress.
- Uses callbacks or Promises to handle the result.

Example:
```js
fs.writeFile("jk.txt", "Hello", () => {
    console.log("Done");
});

console.log("Ending");
```

## 5. fs/promises Module

Node.js provides `fs/promises` to perform file operations using Promises instead of callbacks.

```js
import fs from "node:fs/promises";
```

Important methods:
- `fs.readFile()` – Reads file content.
- `fs.writeFile()` – Writes file content.
- `fs.appendFile()` – Appends file content.

These methods return Promises.

## 6. async and await

- `async` makes a function return a Promise.
- `await` waits for a Promise to resolve before moving to the next line.
- It makes asynchronous code easier to read and write.

Example:
```js
import fs from "node:fs/promises";

let data = await fs.readFile("jk.txt");

console.log(data.toString());
```

### Top-Level Await

Top-Level Await allows us to use `await` directly outside an async function in an ES module.

- We do not need to wrap the code inside an async function.
- It is supported in ES Modules.

```js
let data = await fs.readFile("jk.txt");
```

## 7. Buffer and toString()

- When `readFile()` is used without an encoding, it returns data in Buffer format.
- Buffer represents binary data.
- `toString()` converts the Buffer into readable text.

```js
let data = await fs.readFile("jk.txt");

console.log(data.toString());
```

We can also provide UTF-8 encoding directly:

```js
let data = await fs.readFile("jk.txt", "utf8");

console.log(data);
```

## 8. Path Module

`path` is a built-in Node.js module used to work with file and directory paths.

```js
import path from "node:path";
```

### Important Path Methods

| Method | Purpose |
|---|---|
| `path.extname()` | Returns the file extension. |
| `path.dirname()` | Returns the directory path. |
| `path.basename()` | Returns the file name. |
| `path.join()` | Joins multiple path segments into one path. |

Example:
```js
let myPath = "C:\\Users\\dell\\Desktop\\jk.txt";

console.log(path.extname(myPath)); // .txt
console.log(path.dirname(myPath)); // Directory path
console.log(path.basename(myPath)); // jk.txt
```

### path.join()

Combines multiple path segments into a single normalized path.

```js
console.log(path.join("c:/", "programs\\jk2.txt"));
```

## 9. Current Working Directory vs File Directory

**process.cwd():**
- Returns the current working directory.
- It depends on where the Node.js process was started.

**import.meta.dirname:**
- Returns the directory path of the current ES module file.
- Useful for creating or reading files relative to the current JavaScript file.

```js
console.log(process.cwd());
console.log(import.meta.dirname);
```

## 10. Important Points

- Built-in modules do not need npm installation.
- `fs` is used to work with files and folders.
- `fs/promises` provides Promise-based file operations.
- `await` waits for a Promise to resolve.
- Top-Level Await works directly in ES Modules.
- `writeFile()` overwrites; `appendFile()` adds content.
- `readFile()` returns a Buffer by default.
- `path` helps manage file and directory paths.
- `process.cwd()` and `import.meta.dirname` can return different directories.