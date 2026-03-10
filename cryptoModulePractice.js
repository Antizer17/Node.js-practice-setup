import crypto from 'crypto';

// //create hash
// const hash = crypto.createHash('sha256')
// hash.update('pasakhor1177')
// console.log(hash.digest('hex'))

// crypto.randomBytes(16,(err,buf)=>{
//     if(err){
//         throw err
//     }
//     console.log(buf.toString('hex'))
// })

const algorithm = 'aes-256-cbc';
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16)

//create cipher
const cipher = crypto.createCipheriv(algorithm,key,iv)
let encrypted = cipher.update('secret text','utf-8','hex')
encrypted+=cipher.final('hex')
console.log(encrypted)

//decipher
const decipher = crypto.createDecipheriv(algorithm,key,iv)
let decrypted= decipher.update(encrypted,'hex','utf-8')
decrypted+=decipher.final('utf-8')
console.log(decrypted)