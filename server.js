import http from 'http'
import fs from 'fs/promises'
import path from 'path'
import url from 'url'
import { readFile } from 'fs';

const PORT = process.env.PORT;
const __filename = url.fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)


const server = http.createServer(async (req,res)=>{
    //res.setHeader('Content-Type', 'text/html')
    //res.statusCode = 200;
    try {
        if(req.method=='GET'){
            let filePath;
            console.log(req.url);
            if(req.url == '/'){
                res.writeHead(200, {'Content-Type':'text/html'})
                filePath=path.join(__dirname,"public",'home.html')
            }else if(req.url == '/about'){
            
            res.writeHead(200, {'Content-Type':'text/html'})
            filePath=path.join(__dirname,"public","about.html")
            console.log(filePath)
            }else {
                throw new error('404 page not found :(')
        }
        const data= await fs.readFile(filePath);
       
        res.write(data)
        res.end()

        }else{    
            throw new Error('Method not allowed');
        }

        
    }catch(error){ 
        console.error(error)  
        res.end('Server Error')
    }

    
})
server.listen(PORT,()=>console.log(`Server running on port ${PORT}!`))