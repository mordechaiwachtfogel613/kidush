const http=require('http'),fs=require('fs'),path=require('path');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'};
http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u==='/'?'index.html':u.slice(1);
if(!['index.html','dist/main.js','dist/main.css'].includes(f)){r.writeHead(404);return r.end()}
fs.readFile(path.join(__dirname,f),(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)],'cache-control':'no-store'});r.end(d)})
}).listen(11463,'127.0.0.1',()=>console.log('http://localhost:11463'));
