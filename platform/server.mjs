import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {Readable} from 'node:stream';
import {createAIHandler} from './server/bailian-api.mjs';
import {localEnvironment,localStore} from './server/local-runtime.mjs';
import {localFetch} from './server/local-transport.mjs';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'dist');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.mp4':'video/mp4','.webm':'video/webm'};
const port=Number(process.env.PORT)||4173;
const api=createAIHandler({getEnvironment:localEnvironment,getStore:localStore,identity:async()=> 'local-owner',fetcher:localFetch,onFailure:details=>console.warn('AI request failed',JSON.stringify(details))});
http.createServer(async(req,res)=>{try{
 if(!['127.0.0.1:'+port,'localhost:'+port].includes(req.headers.host)){res.writeHead(403);res.end();return;}
 const base='http://'+req.headers.host;
 const pathname=decodeURIComponent(new URL(req.url,base).pathname);
 if(pathname.startsWith('/api/ai/')){const request=new Request(base+req.url,{method:req.method,headers:req.headers,...(!['GET','HEAD'].includes(req.method)?{body:Readable.toWeb(req),duplex:'half'}:{})});const response=await api(request);res.writeHead(response.status,Object.fromEntries(response.headers));if(response.body)for await(const chunk of response.body)res.write(chunk);res.end();return;}
 if(pathname.split('/').some(part=>part.startsWith('.'))){res.writeHead(404);res.end();return;}
 const file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));if(!file.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}const info=await stat(file);if(!info.isFile())throw new Error('not file');res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store',...(path.extname(file)==='.html'?{'Content-Security-Policy':"frame-src 'self' blob: data:; object-src 'none'"}:{})});res.end(await readFile(file));
 }catch{res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('没有找到页面');}}).listen(port,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:'+port));
