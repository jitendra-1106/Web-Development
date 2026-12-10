// In CommonJS, use require() to import built-in modules.
// const http = require("node:http");
// const fs = require("node:fs");

// These require() statements do not work directly in an ES module (.js with "type": "module").
// Use import instead.

import http from "http"// Import the built-in HTTP module using ES module syntax.

const hostname = '127.0.0.1';
const port = 3000;

// Create an HTTP server and handle incoming requests.
const server = http.createServer((req, res) => {
  res.statusCode = 200; // Set the response status code.
  res.setHeader('Content-Type', 'text/html'); // Tell the browser that the response contains HTML.
  res.end('<h1>Hello World</h1>\n');// Send the response and end it.
});

// Start the server and listen for incoming requests.
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});