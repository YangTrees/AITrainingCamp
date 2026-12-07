// Local QA only; this helper is not included in the static website archive.
import http from 'node:http';
import path from 'node:path';
import {stat,realpath} from 'node:fs/promises';
import {createReadStream} from 'node:fs';
import {pipeline} from 'node:stream/promises';
import {byteRange} from '../server/http-server.mjs';
if(!process.argv[2])throw Error('请提供静态网站文件夹');
const root=await realpath(process.argv[2]),port=Number(process.argv[3]||4188),prefix='/AITrainingCamp';
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.mp4':'video/mp4','.webm':'video/webm','.wav':'audio/wav','.mp3':'audio/mpeg','.woff2':'font/woff2'};
http.createServer(async(req,res)=>{try{
 if(req.headers.host!=='127.0.0.1:'+port||!['GET','HEAD'].includes(req.method)){res.writeHead(403);res.end();return;}
 const url=new URL(req.url,'http://127.0.0.1:'+port);
 if(url.pathname==='/'||url.pathname===prefix){res.writeHead(308,{Location:prefix+'/'+url.search});res.end();return;}
 if(!url.pathname.startsWith(prefix+'/'))throw Error('not found');
 const suffix=decodeURIComponent(url.pathname.slice(prefix.length)),file=await realpath(path.resolve(root,'.'+(suffix==='/'?'/index.html':suffix)));
 if(!file.startsWith(root+path.sep))throw Error('not found');
 const info=await stat(file);if(!info.isFile())throw Error('not found');
 const range=byteRange(req.headers.range,info.size);if(range===false){res.writeHead(416,{'Content-Range':'bytes */'+info.size});res.end();return;}
 const headers={'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store','Content-Length':range?range.end-range.start+1:info.size,'Accept-Ranges':'bytes'};
 if(range)headers['Content-Range']='bytes '+range.start+'-'+range.end+'/'+info.size;
 res.writeHead(range?206:200,headers);if(req.method==='HEAD')res.end();else await pipeline(createReadStream(file,range||{}),res);
 }catch{if(!res.headersSent){res.writeHead(404);res.end('Not found');}else res.destroy();}}).listen(port,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:'+port+prefix+'/'));
