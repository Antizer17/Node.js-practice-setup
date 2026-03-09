
import { writeFile } from 'fs';
import fs from 'fs/promises';
// //callback version
// fs.readFile('./text.txt','utf-8',(err,data)=>{
// if(err){
//     throw err
// }
// console.log(data)
// })

// //Async/Await version
// async function readFile(){
//     try{
//         const data = await fs.readFile('./text.txt','utf8')
//         console.log(data)
//     }catch(error){
//         console.error(error)
//     } 
// }
// readFile()

// //Promise version
// fs.readFile('./text.txt','utf-8')
// .then((data)=>console.log(data))
// .catch((err)=>console.error(err))

// //sync version
// const data=fs.readFile('./text.txt','utf8');
// console.log(data);

//write file
const writefile=async ()=>{
await fs.writeFile('./text.txt','Kire pola :D')
const data=await fs.readFile('./text.txt','utf8')

};
const appendfile=async()=>{
await fs.appendFile('./text.txt','\nki koros?')
}

async function readUpdatedFile(){
    const data = await fs.readFile('./text.txt','utf-8')
    console.log(data)
}

async function runInOrder(){
await writefile()
await appendfile()
await readUpdatedFile()
}
runInOrder()
