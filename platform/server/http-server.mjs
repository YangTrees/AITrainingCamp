import http from 'node:http';
import {createReadStream} from 'node:fs';
import {stat,realpath} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {Readable} from 'node:stream';
import {pipeline} from 'node:stream/promises';
import {createAIHandler} from './bailian-api.mjs';
import {localEnvironment,localStore} from './local-runtime.mjs';
import {localFetch} from './local-transport.mjs';
import {serverSettings,requestOrigin,validAccess,visitorSession} from './standalone-access.mjs';
import {createAccountStore} from './account-store.mjs';
import {createAccountHandler} from './account-api.mjs';

const defaultRoot=fileURLToPath(new URL('../dist/',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.gif':'image/gif','.ico':'image/x-icon','.mp4':'video/mp4','.webm':'video/webm','.mp3':'audio/mpeg','.wav':'audio/wav','.ogg':'audio/ogg','.m4a':'audio/mp4','.pdf':'application/pdf','.woff':'font/woff','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8'};
export function byteRange(header,size){
 if(!header)return null;
 const match=String(header).match(/^bytes=(\d*)-(\d*)$/);
 if(!match||!size||(!match[1]&&!match[2]))return false;
 const start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2])),end=match[1]?(match[2]?Math.min(size-1,Number(match[2])):size-1):size-1;
 return Number.isSafeInteger(start)&&Number.isSafeInteger(end)&&start>=0&&start<size&&end>=start?{start,end}:false;
}
export function createCampServer({env={},getEnvironment=async()=>env,getStore=localStore,fetcher=localFetch,publicRoot=defaultRoot}={}){
 const settings=serverSettings(env),root=path.resolve(publicRoot);
 const api=createAIHandler({getEnvironment,getStore,identity:async req=>visitorSession(req.headers.get('cookie'),settings).id,fetcher,onFailure:details=>console.warn('AI request failed',JSON.stringify(details))});
 // 学员账号：数据目录默认在项目根下 .account-data，可用 CAMP_ACCOUNT_DATA_DIR 覆盖。
 const accountStore=createAccountStore({dataDir:process.env.CAMP_ACCOUNT_DATA_DIR||path.resolve(root,'../.account-data')});
 const accountApi=createAccountHandler({store:accountStore});
 const adminRoot=path.resolve(root,'../account-admin');
 const server=http.createServer(async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','same-origin');
  const fail=(status,text)=>{res.writeHead(status,{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'});res.end(text);};
  try{
   const origin=requestOrigin(req.headers.host,settings);
   if(!origin)return fail(403,'请使用配置的课程域名访问。');
   if(!req.url?.startsWith('/')||req.url.startsWith('//'))return fail(400,'请求地址不正确。');
   const incoming=new URL(origin+req.url),mount=settings.basePath;
   if(mount&&incoming.pathname===mount){res.writeHead(308,{Location:mount+'/'+incoming.search});res.end();return;}
   if(mount&&!incoming.pathname.startsWith(mount+'/'))return fail(404,'没有找到页面');
   const internalUrl=(mount?incoming.pathname.slice(mount.length):incoming.pathname)+incoming.search;
   const earlyPath=decodeURIComponent(new URL(origin+internalUrl).pathname);
   // 账号接口与管理后台走应用层账号鉴权，不再叠加一层 Basic Auth，避免老师连输两次口令。
   if(earlyPath.startsWith('/api/auth/')||earlyPath.startsWith('/api/admin/')){
    const request=new Request(origin+internalUrl,{method:req.method,headers:req.headers,...(!['GET','HEAD'].includes(req.method)?{body:Readable.toWeb(req),duplex:'half'}:{})});
    const response=await accountApi(request);
    if(!response)return fail(404,'接口不存在');
    res.writeHead(response.status,Object.fromEntries(response.headers));
    if(response.body)for await(const chunk of response.body)res.write(chunk);
    res.end();return;
   }
   if(earlyPath==='/admin'){
    const query=internalUrl.includes('?')?internalUrl.slice(internalUrl.indexOf('?')):'';
    res.writeHead(308,{Location:(mount||'')+'/admin/'+query});res.end();return;
   }
   if(earlyPath==='/admin/'||earlyPath.startsWith('/admin/')){
    if(!['GET','HEAD'].includes(req.method))return fail(405,'管理页面只接受读取。');
    const requested=earlyPath==='/admin'||earlyPath==='/admin/'?'admin.html':earlyPath.slice('/admin/'.length);
    const safe=path.normalize(requested).replace(/^(\.\.[/\\])+/,'');
    const file=path.join(adminRoot,safe);
    if(!file.startsWith(adminRoot+path.sep))return fail(403,'无法读取这个地址。');
    const info=await stat(file).catch(()=>null);
    if(!info?.isFile())return fail(404,'没有找到管理页面');
    const ext=path.extname(file),type={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8'}[ext]||'application/octet-stream';
    res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store','Content-Security-Policy':"frame-src 'none'; object-src 'none'"});
    if(req.method==='HEAD'){res.end();return;}
    await pipeline(createReadStream(file),res);return;
   }
   if(!validAccess(req.headers.authorization,settings)){
    res.setHeader('WWW-Authenticate','Basic realm="Tuantuan Diandian AIGC", charset="UTF-8"');
    return fail(401,'请输入课程访问账号和口令。');
   }
   const session=visitorSession(req.headers.cookie,settings);
   if(session.cookie)res.setHeader('Set-Cookie',session.cookie);
   const pathname=earlyPath;
   if(pathname==='/healthz'&&req.method==='GET'){
    res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end('{"ok":true}');return;
   }
   if(pathname.startsWith('/api/ai/')){
    const headers=new Headers(req.headers);
    if(settings.production&&session.cookie){
     headers.set('cookie',session.cookie.split(';')[0]);
    }
    const request=new Request(origin+internalUrl,{method:req.method,headers,...(!['GET','HEAD'].includes(req.method)?{body:Readable.toWeb(req),duplex:'half'}:{})});
    const response=await api(request);
    res.writeHead(response.status,Object.fromEntries(response.headers));
    if(mount&&response.headers.get('content-type')?.includes('application/json')&&req.method!=='HEAD'){
     const data=await response.json();
     if(data.result?.assets)data.result.assets=data.result.assets.map(asset=>({...asset,url:asset.url?.startsWith('/api/ai/')?mount+asset.url:asset.url}));
     res.end(JSON.stringify(data));return;
    }
    if(req.method!=='HEAD'&&response.body)for await(const chunk of response.body)res.write(chunk);
    res.end();return;
   }
   if(!['GET','HEAD'].includes(req.method))return fail(405,'这里只接受页面读取。');
   if(pathname.split('/').some(part=>part.startsWith('.'))||/^\/(server|client)(\/|$)/.test(pathname))return fail(404,'没有找到页面');
   const candidate=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
   if(!candidate.startsWith(root+path.sep))return fail(403,'无法读取这个地址。');
   const file=await realpath(candidate),actualRoot=await realpath(root);
   if(!file.startsWith(actualRoot+path.sep))return fail(403,'无法读取这个地址。');
   const info=await stat(file);
   if(!info.isFile())return fail(404,'没有找到页面');
   const ext=path.extname(file),headers={'Content-Type':types[ext]||'application/octet-stream','Content-Length':info.size,'Accept-Ranges':'bytes','Cache-Control':settings.production&&/\.(webp|png|jpe?g|woff2?|mp[34]|wav|ogg)$/i.test(file)?'private, max-age=3600':'no-cache'};
   if(ext==='.html')headers['Content-Security-Policy']="frame-src 'self' blob: data:; object-src 'none'";
   const range=byteRange(req.headers.range,info.size);
   if(range===false){res.writeHead(416,{'Content-Range':'bytes */'+info.size});res.end();return;}
   if(range){headers['Content-Range']='bytes '+range.start+'-'+range.end+'/'+info.size;headers['Content-Length']=range.end-range.start+1;}
   res.writeHead(range?206:200,headers);
   if(req.method==='HEAD'){res.end();return;}
   await pipeline(createReadStream(file,range||{}),res);
  }catch(error){
   if(res.headersSent){res.destroy();return;}
   fail(error instanceof URIError?400:['ENOENT','ENOTDIR'].includes(error.code)?404:503,error instanceof URIError?'请求地址不正确。':error.code==='ENOENT'?'没有找到页面':'暂时无法读取，请稍后再试。');
  }
 });
 server.requestTimeout=300000;server.headersTimeout=60000;
 return {server,settings,accountStore};
}
export async function startServer(){
 const env=await localEnvironment();
 if(process.env.NODE_ENV)env.NODE_ENV=process.env.NODE_ENV;
 const {server,settings,accountStore}=createCampServer({env,getEnvironment:localEnvironment});
 const initial=await accountStore.ensureData();
 if(initial)console.log(`首次启动管理员：${initial.username} / ${initial.password}\n凭据保存在：${initial.file}`);
 await new Promise((ok,no)=>{server.once('error',no);server.listen(settings.port,'127.0.0.1',ok);});
 console.log('Local: http://127.0.0.1:'+settings.port);
 console.log('账号后台: http://127.0.0.1:'+settings.port+(settings.basePath||'')+'/admin');
 if(settings.production)console.log('Public: '+settings.origin+settings.basePath+'/');
 return server;
}
