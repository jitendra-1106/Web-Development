import path from "path"

// Stores the complete path of a file.
let myPath = "C:\\Users\\dell\\Desktop\\Web-Development\\NODE_JS\\03_working_with_files_fs_and_path\\jk2.txt"

// Returns the extension of the file.
console.log(path.extname(myPath))

// Returns the directory path of the file.
console.log(path.dirname(myPath))

// Returns the file name with its extension
console.log(path.basename(myPath))

// Joins multiple path segments into a single normalized path.
console.log(path.join("c:/", "programs\\jk2.txt"))