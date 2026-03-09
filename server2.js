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
function logger(req,res,next){
    next()
}
function jsonMiddleware(req,res,next){
    res.setHeader('Content-Type','application/json')
    next()
}
const handleUsers = (req,res)=>{
    res.write(JSON.stringify(users))
    res.end()
}
function handleCreateUser(req,res){
    let body='';
    req.on('data',(chunk)=>{
        body+=chunk.toString();
    })
    req.on('end',()=>{
        const newUser=JSON.parse(body);
        users.push(newUser)
        res.statusCode = 201;
        res.write(JSON.stringify(newUser))
        res.end()
    })
}
function handleUserById(req,res){
    const id=req.url.split('/')[3];
    if(users.find(user=>user.id==Number(id))){
        res.setHeader('Content-Type','application/json')
        res.write(JSON.stringify(users.find(user=>user.id==Number(id))))
        res.end()

    }else{
        res.writeHead(404,{'Content-Type':'plain'})
        res.end('404 user not found :(')            
         }
}
const server=createServer(async(req,res)=>{
    logger(req,res,()=>{
        jsonMiddleware(req,res,()=>{
        if(req.method=="GET" && req.url=='/api/users'){
            handleUsers(req,res);
        }else if(req.method=="GET" && req.url.match(/\/api\/users\/([1-9]+)/)){
            handleUserById(req,res);
        }else if(req.method=='POST' && req.url=='/api/users'){
            handleCreateUser(req,res)
        }
    
    })
    }) 
        
})

server.listen(PORT,()=>console.log(`Server 2 running on port ${PORT}!`))