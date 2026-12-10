// These import/export statements work when the project uses "type": "module"
// or when the file has the .mjs extension.


// import {a, b, c, d, e} from "./mymodule.js"
// Import named exports from mymodule.js using ES module syntax.
// console.log(a, b, c, d, e)

// import obj from "./mymodule.js"
// console.log(obj)
//or
// Default import: The imported variable name can be anything.
// import jk from "./mymodule.js"
// console.log(jk)  //because default export


// If the "type" field is missing from package.json,
// Node.js treats .js files as CommonJS by default.
const a = require("./mymodule2.js") // Import a CommonJS module.
console.log(a)// Print the value exported by mymodule2.cjs.

console.log(a, __dirname, __filename) // Print the exported value, current directory and current file path.

/*
  CommonJS wraps each module inside a function like this:

  (function(exports, require, module, __filename, __dirname) {
      // Module code runs inside this function.
  });

  Node.js provides these variables automatically in CommonJS.
*/

