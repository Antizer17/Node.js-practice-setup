import {createServer} from 'http'

const PORT = process.env.PORT;
const users=[
    {id:1, name:'Shamshed'},
    {id:2, name:'Sameer'},
    {id:3, name:'Nur'},
    {id:4, name:'Jane'},
    {id:5, name:'Jim'},
    {id:6, name:'Doe'}
]

const server=createServer(async(req,res)=>{
    try {
        if(req.method=="GET" && req.url=='/api/users'){
            res.setHeader('Content-Type','application/json')
            res.write(JSON.stringify(users))
            res.end()
        }else if(req.method=="GET" && req.url.match(/\/api\/users\/([1-9]+)/)){
            const id=req.url.split('/')[3];
            if(users.find(user=>user.id==Number(id))){
                    res.setHeader('Content-Type','application/json')
                    res.write(JSON.stringify(users.find(user=>user.id==Number(id))))

            }else{
                res.writeHead(404,{'Content-Type':'plain'})
                res.end('404 user not found :(')
                
            }

            res.end()

        }


}catch(error){
        console.error(error)
    }})

server.listen(PORT,()=>console.log(`Server 2 running on port ${PORT}!`))