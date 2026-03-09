import path from 'path'
import url from 'url'

//methods from path
const filePath = 'api/users/text.txt';
console.log(path.basename(filePath))
console.log(path.extname(filePath))
console.log(path.dirname(filePath))

//__filename and __dirname
const __fileName = url.fileURLToPath(import.meta.url)
const __dirName = path.dirname(__fileName)
console.log(__dirName,__fileName)

//path.parse
console.log(path.parse(filePath))

//path.join
path.join(__dirName,'components','src','Greeting.jsx')