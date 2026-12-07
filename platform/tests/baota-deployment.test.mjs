import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {mkdtemp,mkdir,writeFile,readFile,cp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {createCampServer,byteRange} from '../server/http-server.mjs';
import {serverSettings,validAccess,visitorSession} from '../server/standalone-access.mjs';
import {bailianEndpoint} from '../dist/bailian-client.js';
const run=promisify(execFile);
const env={NODE_ENV:'production',APP_ORIGIN:'https://camp.example',APP_ACCESS_USER:'camp',APP_ACCESS_PASSWORD:'fixture-passphrase-123456',APP_SESSION_SECRET:'fixture-session-secret-12345678901234567890',DASHSCOPE_API_KEY:'fixture-not-real'};
const auth='Basic '+Buffer.from('camp:'+env.APP_ACCESS_PASSWORD).toString('base64');
function request(port,url,{method='GET',headers={},body}={}){
 return new Promise((ok,no)=>{const req=http.request({hostname:'127.0.0.1',port,path:url,method,headers:{Host:'camp.example',Authorization:auth,...headers}},res=>{const parts=[];res.on('data',x=>parts.push(x));res.on('end',()=>ok({status:res.statusCode,headers:res.headers,body:Buffer.concat(parts).toString()}));});req.on('error',no);req.end(body);});
}
async function fixture(t,{prefix='',fetcher}={}){
 const dir=await mkdtemp(path.join(tmpdir(),'aigc-baota-'));await mkdir(path.join(dir,'assets'));await writeFile(path.join(dir,'index.html'),'<h1>团团点点</h1>');await writeFile(path.join(dir,'assets/test.mp4'),'0123456789');await writeFile(path.join(dir,'assets/test.wav'),'audio');
 const jobs=new Map();let calls=0;
 const store={async find(owner,requestId){return [...jobs.values()].find(j=>j.owner===owner&&j.requestId===requestId)||null;},async get(id){return jobs.get(id);},async insert(job){jobs.set(job.id,structuredClone(job));return {inserted:true,job};},async save(job){jobs.set(job.id,structuredClone(job));}};
 const blobs=new Map();store.put=async(k,b)=>blobs.set(k,b);store.file=async k=>blobs.has(k)?{body:blobs.get(k)}:null;
 const defaultFetcher=async()=>{calls++;return Response.json({choices:[{message:{content:JSON.stringify({title:'小诗',lines:['小树点头','书包招手','铃声叮叮','一起上学']})}}]});};
 const {server}=createCampServer({env:{...env,APP_BASE_PATH:prefix},publicRoot:dir,getStore:async()=>store,fetcher:fetcher||defaultFetcher});
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));t.after(async()=>{server.closeAllConnections();await new Promise(ok=>server.close(ok));await rm(dir,{recursive:true,force:true});});return {port:server.address().port,jobs,get calls(){return calls;}};
}
test('宝塔正式配置缺失时不启动；访问口令与签名访客标识不能被伪造',()=>{
 assert.throws(()=>serverSettings({NODE_ENV:'production'}));assert.throws(()=>serverSettings({...env,APP_SESSION_SECRET:''}));
 const s=serverSettings(env);assert.equal(validAccess(auth,s),true);assert.equal(validAccess('Basic '+Buffer.from('camp:wrong').toString('base64'),s),false);
 const a=visitorSession('',s),b=visitorSession('',s);assert.notEqual(a.id,b.id);assert.match(a.cookie,/HttpOnly; SameSite=Lax.*Secure/);
 assert.equal(visitorSession(a.cookie.split(';')[0],s).id,a.id);assert.notEqual(visitorSession(a.cookie.replace('camp_session=','camp_session=x'),s).id,a.id);
});
test('正式服务器保留公开HTTPS来源，首个AI请求可恢复，生成任务按浏览器隔离',async t=>{
 const f=await fixture(t),payload={lessonId:'earth-v2-01',capability:'text',requestId:crypto.randomUUID(),prompt:'用小树书包写四行诗',context:'',images:[]};
 assert.equal((await request(f.port,'/',{headers:{Authorization:''}})).status,401);
 assert.equal((await request(f.port,'/',{headers:{Host:'wrong.example','X-Forwarded-Host':'camp.example'}})).status,403);
 const denied=await request(f.port,'/api/ai/generate',{method:'POST',headers:{Origin:'https://other.example','Content-Type':'application/json'},body:JSON.stringify(payload)});assert.equal(denied.status,403);assert.equal(f.calls,0);
 const first=await request(f.port,'/api/ai/generate',{method:'POST',headers:{Origin:env.APP_ORIGIN,'Content-Type':'application/json'},body:JSON.stringify(payload)}),job=JSON.parse(first.body),cookie=first.headers['set-cookie'][0].split(';')[0];
 assert.equal(first.status,200);assert.equal(job.state,'completed');assert.equal(f.calls,1);
 assert.equal((await request(f.port,'/api/ai/jobs/'+job.id,{headers:{Cookie:cookie}})).status,200);
 assert.equal((await request(f.port,'/api/ai/jobs/'+job.id,{headers:{'oai-authenticated-user-id':[...f.jobs.values()][0].owner}})).status,404);
 const repeat=await request(f.port,'/api/ai/generate',{method:'POST',headers:{Cookie:cookie,Origin:env.APP_ORIGIN,'Content-Type':'application/json'},body:JSON.stringify(payload)});assert.equal(JSON.parse(repeat.body).id,job.id);assert.equal(f.calls,1);
});
test('正式服务器禁止读取部署私有文件，视频分段读取和音频类型正确',async t=>{
 const f=await fixture(t);
 for(const p of ['/.env','/.bailian-runtime/ai.sqlite','/server/bailian-policy.mjs','/client/index.html'])assert.equal((await request(f.port,p)).status,404);
 const page=await request(f.port,'/');assert.match(page.body,/团团点点/);assert.match(page.headers['content-security-policy'],/frame-src/);
 const part=await request(f.port,'/assets/test.mp4',{headers:{Range:'bytes=2-5'}});assert.equal(part.status,206);assert.equal(part.body,'2345');assert.equal(part.headers['content-range'],'bytes 2-5/10');
 assert.equal((await request(f.port,'/assets/test.mp4',{headers:{Range:'bytes=90-'}})).status,416);
 const head=await request(f.port,'/assets/test.mp4',{method:'HEAD'});assert.equal(head.body,'');assert.equal(head.headers['content-length'],'10');
 assert.equal((await request(f.port,'/assets/test.wav')).headers['content-type'],'audio/wav');
 assert.deepEqual(byteRange('bytes=-3',10),{start:7,end:9});assert.equal(byteRange('bytes=-0',10),false);assert.equal(byteRange('bytes=1-2,5-6',10),false);
});
test('服务器初始化只生成一次私有配置，不输出口令或覆盖已有密钥',async t=>{
 const dir=await mkdtemp(path.join(tmpdir(),'aigc-baota-setup-'));t.after(()=>rm(dir,{recursive:true,force:true}));await mkdir(path.join(dir,'deploy'));
 for(const f of ['setup.mjs','baota.env.example'])await cp(new URL('../deploy/'+f,import.meta.url),path.join(dir,'deploy',f));
 await mkdir(path.join(dir,'server'));await cp(new URL('../server/standalone-access.mjs',import.meta.url),path.join(dir,'server/standalone-access.mjs'));
 const r=await run(process.execPath,[path.join(dir,'deploy/setup.mjs'),'https://class.example/AITrainingCamp/']);const config=await readFile(path.join(dir,'.env'),'utf8');
 const password=config.match(/^APP_ACCESS_PASSWORD=(.+)$/m)[1];assert.ok(password.length>=24);assert.ok(!r.stdout.includes(password));assert.match(config,/APP_ORIGIN=https:\/\/class.example/);
 assert.match(config,/APP_BASE_PATH=\/AITrainingCamp/);
 await assert.rejects(run(process.execPath,[path.join(dir,'deploy/setup.mjs'),'https://new.example']));assert.equal(await readFile(path.join(dir,'.env'),'utf8'),config);
});

test('目录部署保留首页和API前缀，补尾斜杠且不接管主网站根路径',async t=>{
 const prefix='/AITrainingCamp',f=await fixture(t,{prefix});
 const redirect=await request(f.port,prefix+'?from=school');assert.equal(redirect.status,308);assert.equal(redirect.headers.location,prefix+'/?from=school');
 assert.equal((await request(f.port,'/')).status,404);assert.equal((await request(f.port,'/api/ai/status')).status,404);
 const home=await request(f.port,prefix+'/');assert.equal(home.status,200);assert.match(home.headers['set-cookie'][0],/Path=\/AITrainingCamp\//);
 assert.equal((await request(f.port,prefix+'/assets/test.wav')).status,200);assert.equal((await request(f.port,prefix+'/api/ai/status')).status,200);
 assert.equal(bailianEndpoint('/api/ai/status','https://www.yanglinyanda.xyz/AITrainingCamp/bailian-client.js'),prefix+'/api/ai/status');
 assert.equal(bailianEndpoint('/api/ai/jobs/abc','http://127.0.0.1:4173/bailian-client.js'),'/api/ai/jobs/abc');
 assert.throws(()=>serverSettings({...env,APP_BASE_PATH:'/../private'}));
});

test('目录部署生成媒体链接带项目路径，查询和取回图片都在同一目录内',async t=>{
 const prefix='/AITrainingCamp',f=await fixture(t,{prefix,fetcher:async url=>url.endsWith('/image-generation/generation')?Response.json({output:{task_id:'test-image-123456'}}):url.includes('/tasks/')?Response.json({output:{task_status:'SUCCEEDED',choices:[{message:{content:[{image:'https://dashscope-result-bj.oss-cn-beijing.aliyuncs.com/result.png'}]}}]}}):new Response(new Uint8Array([1,2,3]))});
 const created=await request(f.port,prefix+'/api/ai/generate',{method:'POST',headers:{Origin:env.APP_ORIGIN,'Content-Type':'application/json'},body:JSON.stringify({lessonId:'earth-v2-09',capability:'image',requestId:crypto.randomUUID(),prompt:'画云朵形冰箱贴',images:[]})});
 const job=JSON.parse(created.body),cookie=created.headers['set-cookie'][0].split(';')[0];assert.equal(job.state,'queued');
 const finished=JSON.parse((await request(f.port,prefix+'/api/ai/jobs/'+job.id,{headers:{Cookie:cookie}})).body);assert.equal(finished.state,'completed');
 const file=finished.result.assets[0];assert.equal(file.url,prefix+'/api/ai/files/'+job.id+'/0');assert.equal((await request(f.port,file.url,{headers:{Cookie:cookie}})).status,200);
});
