# Node.js – Introduction, npm & Packages

## 01. What is Node.js?

- Node.js is an open-source, cross-platform JavaScript runtime environment.
- It allows us to execute JavaScript code outside the browser.
- It uses Google's V8 JavaScript Engine to execute JavaScript code.

### How was Node.js created?

- Node.js was created by Ryan Dahl in 2009.
- It was built using Google's V8 JavaScript Engine.
- Its purpose was to execute JavaScript outside the browser and make it possible to build scalable network applications.

### Uses of Node.js

- Backend Development
- Creating HTTP Servers
- Building REST APIs
- Working with databases
- Real-time applications

---

## 02. What is npm?

**npm = Node Package Manager**

- npm is the default package manager that comes with Node.js installations.
- It helps us install, manage and use external JavaScript packages and their dependencies.

### What is a Package?

- A package is a collection of reusable code that provides specific functionality.
- Packages help developers reuse existing code instead of writing everything from scratch.

**Examples:**

- Express.js – Creating web servers and APIs.
- Mongoose – Working with MongoDB.
- Nodemon – Automatically restarting the server during development.

### Why do we use packages?

1. Code Reusability
2. Time Saving
3. Simplifies Complex Tasks

### npm Registry

- npm Registry is an online collection of JavaScript packages.
- npm downloads packages from the registry when we install them.

Website: [https://www.npmjs.com/](https://www.npmjs.com/)

---

## 03. What is package.json?

- `package.json` is a JSON file that contains project metadata, dependencies and scripts.
- It helps npm manage the Node.js project.

### Why do we create package.json?

1. To maintain project information.
2. To manage project dependencies.
3. To define custom scripts.
4. To make project setup easier on other computers.

### How to create package.json?

```bash
npm init
```

- It asks questions about the project and creates `package.json`.

```bash
npm init -y
```

- Creates `package.json` with default values without asking questions.

### Important Fields

| Field        | Purpose             |
| ------------ | ------------------- |
| name         | Project name        |
| version      | Project version     |
| description  | Project description |
| main         | Package entry point |
| scripts      | Custom commands     |
| keywords     | Related keywords    |
| author       | Developer name      |
| license      | Project license     |
| dependencies | Required packages   |

---

## 04. What is a Dependency?

- A dependency is an external package that our project needs to work properly.

Example:

```bash
npm install express
```

- Installs Express in the project.
- Adds Express to the dependencies in `package.json`.
- Creates `node_modules` and updates `package-lock.json`.

### Types of Dependencies

**1. dependencies**

- Packages required by the application to run.

**2. devDependencies**

- Packages required during development but not normally needed to run the production application.

Install a development dependency:

```bash
npm install nodemon --save-dev
```

---

## 05. What is node_modules?

- `node_modules` is a folder that stores installed packages and their dependencies.
- npm automatically creates and manages this folder.

Example:

```text
my-project/
│
├── node_modules/
│   ├── express/
│   └── slugify/
│
├── package.json
└── package-lock.json
```

**Important:** We should not push `node_modules` to GitHub because it can be regenerated using npm.

Add this to `.gitignore`:

```gitignore
node_modules/
```

---

## 06. What is package-lock.json?

- `package-lock.json` is automatically generated and managed by npm.
- It records the exact installed package versions and dependency tree.
- It helps maintain consistent dependency installations across different systems.

**Hinglish:** Ye record rakhta hai ki project mein kaunse packages ke exactly kaunse versions install hue hain.

**Important:** Always push `package-lock.json` to GitHub.

---

## 07. Important npm Commands

| Command                  | Purpose                                      |
| ------------------------ | -------------------------------------------- |
| `npm init`               | Initializes a project                        |
| `npm init -y`            | Creates package.json with default values     |
| `npm install express`    | Installs a package                           |
| `npm i express`          | Short form of npm install express            |
| `npm install` / `npm i`  | Installs dependencies listed in package.json |
| `npm uninstall express`  | Removes a package                            |
| `npm install nodemon -D` | Installs a development dependency            |
| `npm start`              | Runs the start script                        |
| `npm run`                | Lists available scripts                      |

### Important Concept: npm install

Suppose we have these dependencies in `package.json`:

```json
{
  "dependencies": {
    "express": "^5.3.0",
    "slugify": "^1.6.9"
  }
}
```

If we delete the entire `node_modules` folder and run:

```bash
npm install
```

npm reinstalls the required dependencies listed in `package.json`.

It also uses `package-lock.json` to reproduce the recorded dependency versions.

**Remember:**

- `package.json` = What packages the project needs.
- `package-lock.json` = Exact dependency versions and dependency tree.
- `node_modules` = Actual installed package code.

We don't need to manually install every package again.

---

## 08. Node.js vs npm

| Node.js                             | npm                           |
| ----------------------------------- | ----------------------------- |
| JavaScript runtime environment      | Package manager               |
| Executes JavaScript outside browser | Installs and manages packages |
| Uses V8 engine                      | Uses npm Registry             |
| Runs backend applications           | Manages project dependencies  |

**Conclusion:** Node.js executes JavaScript, whereas npm helps us manage the packages required by our project.
