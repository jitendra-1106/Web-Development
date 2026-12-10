# Node.js – Modules (CommonJS vs ES Modules)

## 01. What are Modules?

- A module is a separate file containing reusable code.
- Modules help divide a large program into smaller, manageable files.
- Each JavaScript file can work as an independent module.

**Why use modules?**
- Code Reusability
- Better Code Organization
- Easy Maintenance

---

## 02. Types of Modules in Node.js

Node.js supports two module systems:

1. **CommonJS (CJS)**
2. **ECMAScript Modules (ESM)**

### CommonJS (CJS)

- CommonJS is the traditional module system used by Node.js.
- It uses `require()` to import and `module.exports` to export code.

### ECMAScript Modules (ESM)

- ECMAScript Modules is the standard JavaScript module system.
- It uses `import` to import and `export` to export code.
- It is supported in both browsers and Node.js.

---

## 03. What is Export?

- Export makes variables, functions or objects available outside their module.
- It allows other files to use the exported code.

### Types of Exports in ESM

**1. Named Export**
- Exports values using their declared names.
- Multiple named exports are allowed.
- Imported names must match the exported names.

```javascript
// Export multiple values by name.
export const a = 10;
export const b = 20;
```

Import:

```javascript
import { a, b } from "./mymodule.js";
```

**2. Default Export**
- Exports one main value from a module.
- It can be imported using any chosen name.
- A module can have only one default export.

```javascript
const obj = { x: 5, y: 7 };
export default obj;
```

Import:

```javascript
import data from "./mymodule.js";
```

---

## 04. What is Import?

- Import brings exported code from another module into the current file.
- It allows us to use variables, functions and objects defined in other files.

**Named Import:**

```javascript
import { a, b } from "./mymodule.js";
```

**Default Import:**

```javascript
import data from "./mymodule.js";
```

**Important:** The file path identifies the module from which the code is imported.

---

## 05. What is require()?

- `require()` is used in CommonJS to load another module.
- It returns the value exported by that module.
- It can load local files and built-in Node.js modules.

Example:

```javascript
const http = require("node:http"); // Import a built-in module.
const data = require("./mymodule.cjs"); // Import a local module.
```

---

## 06. How to Export in CommonJS?

CommonJS uses `module.exports` to share code with other files.

**Export a single value:**

```javascript
let a = 10;
module.exports = a;
```

**Export multiple values:**

```javascript
module.exports = {
    a: 10,
    b: 20
};
```

Import:

```javascript
const data = require("./mymodule.cjs");

console.log(data.a);
console.log(data.b);
```

---

## 07. CommonJS vs ES Modules

| CommonJS | ES Modules |
|---|---|
| Traditional Node.js module system | Standard JavaScript module system |
| `require()` | `import` |
| `module.exports` | `export` |
| `__dirname` available | Not directly available |
| `.cjs` extension | `.mjs` extension |

---

## 08. How to Configure Modules in Node.js?

The `"type"` field in `package.json` controls how Node.js interprets `.js` files.

**1. `"type": "module"`**
- `.js` files are treated as ES modules.
- Use `import` and `export`.

**2. `"type": "commonjs"`**
- `.js` files are treated as CommonJS modules.
- Use `require()` and `module.exports`.

**3. No `"type"` field**
- `.js` files are treated as CommonJS by default.

### File Extensions

| Extension | Module System |
|---|---|
| `.js` | Depends on package.json |
| `.mjs` | ES Modules |
| `.cjs` | CommonJS |

---

## 09. Important CommonJS Variables

Node.js provides some special variables in CommonJS modules:

| Variable | Purpose |
|---|---|
| `require` | Loads another module |
| `module` | Represents the current module |
| `exports` | Shortcut reference to `module.exports` |
| `__filename` | Absolute path of the current file |
| `__dirname` | Absolute path of the current directory |

**Module Wrapper Function:**

Node.js wraps CommonJS module code inside a function:

```javascript
(function(exports, require, module, __filename, __dirname) {
    // Module code runs here.
});
```

This is why CommonJS modules can access these variables automatically.

**Note:** These variables are not directly available in ES modules.

---

## 10. Important Points

- Modules help organize and reuse code.
- Export shares code; import brings that code into another file.
- CommonJS uses `require()` and `module.exports`.
- ES Modules use `import` and `export`.
- Node.js supports both module systems.
- Browser JavaScript supports ES Modules using `type="module"` in script tags.
- CommonJS-specific features like `require()` and `__dirname` are not directly available in browser modules.