const http=require('node:http')
const fs=require('node:fs')
const path=require('node:path')
const root=path.resolve(__dirname,'..')
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.txt':'text/plain; charset=utf-8'}
const port=Number(process.env.PORT)||4173
http.createServer((request,response)=>{
 if(!['GET','HEAD'].includes(request.method)){response.writeHead(405).end();return}
 let pathname
 try{pathname=decodeURIComponent(new URL(request.url,'http://localhost').pathname)}catch{response.writeHead(400).end();return}
 if(pathname==='/')pathname='/index.html'
 const file=path.resolve(root,`.${pathname}`)
 if(file!==root&&!file.startsWith(`${root}${path.sep}`)){response.writeHead(403).end();return}
 fs.stat(file,(error,stat)=>{
  if(error||!stat.isFile()){response.writeHead(404).end('Not found');return}
  response.writeHead(200,{'content-type':types[path.extname(file)]||'application/octet-stream','content-length':stat.size,'cache-control':'no-store'})
  if(request.method==='HEAD')response.end();else fs.createReadStream(file).pipe(response)
 })
}).listen(port,'127.0.0.1',()=>console.log(`NCKU campus preview: http://127.0.0.1:${port}`))
