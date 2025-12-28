const path = require("path")
// console.log(path.sep)

const filePath = patoh.join('/content', 'subcontent', 'test.txt')
// console.log(filePath)

// console.log(path.basename(filePath))

const absolute = path.resolve(__dirname, '/content', 'subcontent', 'test.txt')
console.log(absolute)