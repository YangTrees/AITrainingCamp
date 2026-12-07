import http from 'node:http';
import {stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {Readable} from 'node:stream';
import {createReadStream} from 'node:fs';
import {createAIHandler} from './server/bailian-api.mjs';
import {localEnvironment,localStore} from './server/local-runtime.mjs';
import {localFetch} from './server/local-transport.mjs';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'dist');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.mp4':'video/mp4','.webm':'video/webm','.mp3':'audio/mpeg','.wav':'audio/wav','.m4a':'audio/mp4','.aac':'audio/aac','.ogg':'audio/ogg','.opus':'audio/ogg','.flac':'audio/flac','.pdf':'application/pdf'};
const port=Number(process.env.PORT)||4173;
const api=createAIHandler({getEnvironment:localEnvironment,getStore:localStore,identity:async()=> 'local-owner',fetcher:localFetch,onFailure:details=>console.warn('AI request failed',JSON.stringify(details))});
http.createServer(async(req,res)=>{try{
 if(!['127.0.0.1:'+port,'localhost:'+port].includes(req.headers.host)){res.writeHead(403);res.end();return;}
 const base='http://'+req.headers.host;
 const pathname=decodeURIComponent(new URL(req.url,base).pathname);
 if(pathname.startsWith('/api/ai/')){const request=new Request(base+req.url,{method:req.method,headers:req.headers,...(!['GET','HEAD'].includes(req.method)?{body:Readable.toWeb(req),duplex:'half'}:{})});const response=await api(request);res.writeHead(response.status,Object.fromEntries(response.headers));if(response.body)for await(const chunk of response.body)res.write(chunk);res.end();return;}
 if(pathname.split('/').some(part=>part.startsWith('.'))){res.writeHead(404);res.end();return;}
 const file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));if(!file.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}const info=await stat(file);if(!info.isFile())throw new Error('not file');
 const ext=path.extname(file).toLowerCase(),total=info.size,head=req.method==='HEAD';
 const headers={'Content-Type':types[ext]||'application/octet-stream','Cache-Control':'no-store','Accept-Ranges':'bytes',...(ext==='.html'?{'Content-Security-Policy':"frame-src 'self' blob: data:; object-src 'none'"}:{})};
 const range=head?null:/bytes=(\d*)-(\d*)/.exec(req.headers.range||'');
 if(range){let start=range[1]?Number(range[1]):Math.max(0,total-Number(range[2]||0)),end=range[2]&&range[1]?Number(range[2]):total-1;if(!range[1]&&!range[2])start=0,end=total-1;if(start>=total||start>end){res.writeHead(416,{'Content-Range':'bytes */'+total,'Accept-Ranges':'bytes'});res.end();return;}end=Math.min(end,total-1);headers['Content-Range']='bytes '+start+'-'+end+'/'+total;headers['Content-Length']=String(end-start+1);res.writeHead(206,headers);createReadStream(file,{start,end}).on('error',()=>res.destroy()).pipe(res);return;}
 headers['Content-Length']=String(total);res.writeHead(200,headers);if(head){res.end();return;}createReadStream(file).on('error',()=>res.destroy()).pipe(res);
 }catch{res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('没有找到页面');}}).listen(port,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:'+port));
