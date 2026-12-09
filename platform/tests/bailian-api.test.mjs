import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {createAIHandler} from '../server/bailian-api.mjs';
import {databaseStore,schemaSQL} from '../server/bailian-storage.mjs';
import {validateInput,capabilitiesFor,parseTextResult,programProblems} from '../server/bailian-policy.mjs';
import {mediaURL,generate} from '../server/bailian-provider.mjs';
import {nextLessons} from '../dist/next-course-data.js';
import {aiCapabilities,buildAIContext,buildMediaContext,aiProgramSignature,resultSlot,bailianMarkup,aiRequestTemplate,creationDetails} from '../dist/bailian-client.js';
import {nextCompletionProblem,exportCurrent} from '../dist/next-course.js';
import {renderNextLesson} from '../dist/next-course-view.js';
import {exhibitionSources} from '../dist/next-practice-model.js';
const key='test-not-a-real-key';
test('作品记录跟随当前诗稿和实际媒体，课堂样例不沿用历史AI标签',()=>{
 const l=nextLessons[0],m={prompt:'默认模板',ai:{adopted:{prompt:'实际发出的要求',model:'真实模型'}},poem:{selected:'b',versions:[{id:'a',source:'sample',request:'样例说明'},{id:'b',source:'bailian',request:'只换第三行',model:'旧版模型'}]}};
 assert.deepEqual(creationDetails(l,m),{ai:true,prompt:'只换第三行',model:'旧版模型'});m.poem.selected='a';assert.equal(creationDetails(l,m).ai,false);assert.equal(creationDetails(l,m).prompt,'样例说明');
 assert.equal(creationDetails(nextLessons[12],{ai:{adopted:{model:'历史模型'}}}).ai,false);assert.equal(creationDetails(nextLessons[9],{image:{slots:[{image:{source:'sample'}}]},ai:{adopted:{model:'历史模型'}}}).ai,false);
});
test('结业课的站内编程范围明确为册内互动作品，不冒充已经绑定全部媒体',()=>{
 for(const n of [31,32]){const l=nextLessons[n-1],html=bailianMarkup(l,{}, {staticOnly:false});assert.match(html,/制作或修改册内互动作品/);assert.match(aiRequestTemplate(l),/下方纪念册编辑器组合/);assert.doesNotMatch(html,/用我提供的这些真实作品/);}
});
test('单幅画与单个镜头只传当前画格，不能把其他画格说明混成拼图',()=>{
 const l=nextLessons[9],m={text:'不该传给单格的整本剧本',image:{values:{hero:'蓝衣小诗人'},slots:[{label:'醒来',caption:'卧室床铺'},{label:'听鸟',caption:'窗边树梢'},{label:'回忆',caption:'昨夜风雨'},{label:'落花',caption:'清晨院子花瓣'}]}};
 const context=buildMediaContext(l,m,{},'image',3);assert.match(context,/落花|蓝衣小诗人/);assert.doesNotMatch(context,/卧室床铺|窗边树梢|昨夜风雨|整本剧本/);assert.match(context,/不要分格/);
 const film={templateDesign:{labels:['发现','求助','捡起','整洁'],text:['坏瓶子漂来','同伴赶来','把瓶子捡起','河岸干净'],projectReference:{text:['橙衣团团','浅绿色河岸','不应混入的全景分镜']}}};
 const shot=buildMediaContext(nextLessons[26],{},film,'video',2);assert.match(shot,/把瓶子捡起|橙衣团团|浅绿色河岸/);assert.doesNotMatch(shot,/坏瓶子漂来|同伴赶来|河岸干净|全景分镜/);
});
function fixture(fetcher,extra={}){const sql=new DatabaseSync(':memory:');sql.exec(schemaSQL);const db={prepare(statement){let values=[];return {bind(...v){values=v;return this;},async first(){return sql.prepare(statement).get(...values)||null;},async run(){return {meta:{changes:sql.prepare(statement).run(...values).changes}};}};}};const files=new Map(),store=databaseStore(db,{async put(k,bytes){files.set(k,bytes);},async get(k){return files.has(k)?{body:files.get(k)}:null;}});return {store,files,handle:createAIHandler({getEnvironment:async()=>({DASHSCOPE_API_KEY:key,...extra}),getStore:async()=>store,identity:async r=>r.headers.get('x-test-user'),fetcher})};}
const payload=(changes={})=>({lessonId:'earth-v2-01',capability:'text',requestId:crypto.randomUUID(),prompt:'用小树、书包、铃声写四行小诗',context:'',images:[],...changes});
const request=(body,user='a',origin='http://course.test')=>new Request('http://course.test/api/ai/generate',{method:'POST',headers:{'Content-Type':'application/json',Origin:origin,...(user?{'x-test-user':user}:{})},body:JSON.stringify(body)});
const read=(id,user='a')=>new Request('http://course.test/api/ai/jobs/'+id,{headers:{'x-test-user':user}});
const poem=()=>Response.json({id:'request-1',choices:[{finish_reason:'stop',message:{content:JSON.stringify({title:'校园小诗',lines:['小树点点头','书包跟我走','铃声叮叮响','一起进学校']})}}],usage:{prompt_tokens:10,completion_tokens:20}});

test('画格与异步任务绑定，恢复和取回时不跟随当前选中的其他画格',async()=>{
 const f=fixture(async url=>url.endsWith('/image-generation/generation')?Response.json({output:{task_id:'target-image-123456'}}):url.includes('/tasks/')?Response.json({output:{task_status:'SUCCEEDED',choices:[{message:{content:[{image:'https://dashscope-result-bj.oss-cn-beijing.aliyuncs.com/frame.png'}]}}]}}):new Response(new Uint8Array([1,2,3])));
 const input=payload({lessonId:'earth-v2-10',capability:'image',targetSlot:3}),first=await(await f.handle(request(input))).json();assert.equal(first.targetSlot,3);
 const finished=await(await f.handle(read(first.id))).json();assert.equal(finished.state,'completed');assert.equal(resultSlot(finished,0),3);assert.equal((await f.handle(request({...input,targetSlot:0}))).status,409);
 assert.throws(()=>validateInput({...input,targetSlot:8}));assert.throws(()=>validateInput(payload({targetSlot:1})));
});

test('暂停密钥后仍能取回自己的已生成文件，新请求和未完成轮询不会偷偷继续调用',async()=>{
 const config={},f=fixture(async url=>url.endsWith('/image-generation/generation')?Response.json({output:{task_id:'saved-image-123456'}}):url.includes('/tasks/')?Response.json({output:{task_status:'SUCCEEDED',choices:[{message:{content:[{image:'https://dashscope-result-bj.oss-cn-beijing.aliyuncs.com/frame.png'}]}}]}}):new Response(new Uint8Array([1,2,3])),config);
 const created=await(await f.handle(request(payload({lessonId:'earth-v2-09',capability:'image'})))).json(),finished=await(await f.handle(read(created.id))).json();
 config.DASHSCOPE_API_KEY='';assert.equal((await f.handle(read(created.id))).status,200);assert.equal((await f.handle(new Request('http://course.test'+finished.result.assets[0].url,{headers:{'x-test-user':'a'}}))).status,200);assert.equal((await f.handle(request(payload()))).status,503);
 const job=await f.store.get(created.id);job.state='queued';await f.store.save(job);assert.equal((await f.handle(read(created.id))).status,503);assert.equal((await f.store.get(created.id)).state,'queued');
});

test('模型异常JSON被明确拒绝，缺失异步任务号保留为不确定，不重发付费请求',async()=>{
 for(const value of ['null','[]','"不是作品对象"'])assert.throws(()=>parseTextResult({choices:[{message:{content:value}}]},validateInput(payload())),err=>err.code==='INVALID_RESULT');
 let calls=0;const f=fixture(async()=>{calls++;return Response.json({output:{}});}),body=payload({lessonId:'earth-v2-09',capability:'image'}),job=await(await f.handle(request(body))).json();assert.equal(job.state,'uncertain');assert.equal(job.error.code,'NO_TASK_ID');await f.handle(request(body));assert.equal(calls,1);
});

test('程序结构不成立时带着问题重修一次，修不好就报错而不是交出点了没反应的坏程序',async()=>{
 const l=nextLessons.find(x=>x.globalNumber===15),input=validateInput(payload({lessonId:l.id,capability:'code',prompt:'做一个班级任务小管家'}));
 const broken='<html><body><input id="t"><button id="b">添加</button><ul id="list"></ul><script>document.getElementById("b").addEventListener("click",function(){confirm("真的加吗")});</script></body></html>';
 const fixed='<html><body><input id="t"><button id="b">添加</button><ul id="tasks"></ul><div id="left"></div><script>const tasks=[];const list=document.getElementById("tasks");document.getElementById("b").addEventListener("click",()=>{const v=document.getElementById("t").value;if(!v)return;tasks.push(v);list.innerHTML=tasks.map(t=>"<li>"+t+"</li>").join("");document.getElementById("left").textContent="还剩"+tasks.length+"项";});</script></body></html>';
 assert.ok(programProblems(broken,l).some(x=>/弹窗/.test(x)));assert.ok(programProblems('<html><body><button>添加</button></body></html>',l).length>0);assert.deepEqual(programProblems(fixed,l),[]);
 const seen=[];const out=await generate(input,{DASHSCOPE_API_KEY:key},async(url,init)=>{const body=JSON.parse(init.body);seen.push(body.messages);return Response.json({choices:[{finish_reason:'stop',message:{content:seen.length===1?broken:fixed}}],usage:{completion_tokens:30}});});
 assert.equal(seen.length,2);assert.equal(seen[1].length,4);assert.match(seen[1][3].content,/弹窗/);assert.deepEqual(programProblems(out.result.html,l),[]);
 let calls=0;await assert.rejects(()=>generate(input,{DASHSCOPE_API_KEY:key},async()=>{calls++;return Response.json({choices:[{finish_reason:'stop',message:{content:broken}}]});}),err=>err.code==='PROGRAM_NOT_RUNNABLE');
 assert.equal(calls,2);
});

test('大程序不会静默截断；纯静态模式只给说明、不渲染不可用的在线创作入口',()=>{
 const l=nextLessons.find(x=>x.globalNumber===13),context=buildAIContext(l,{ai:{programHtml:'a'.repeat(130000)}},{});assert.ok(context.length>125000);assert.throws(()=>validateInput(payload({lessonId:l.id,capability:'code',context})),err=>err.code==='CONTEXT_TOO_LARGE');
 const staticPanel=bailianMarkup(l,{}, {staticOnly:true});
 assert.doesNotMatch(staticPanel,/data-ba-generate|data-ba-prompt|data-ba-capability|data-bailian=/,'静态版不能出现任何在线生成控件');
 assert.match(staticPanel,/这一版没有接大模型/,'静态版要说明为什么没有生成入口');
 assert.match(bailianMarkup(l,{}, {staticOnly:false}),/data-bailian/);
});

test('服务端保管密钥，校验登录和来源，未配置时不调用模型',async()=>{
 let calls=0;const f=fixture(async()=>{calls++;return poem();});const publicResponse=await f.handle(new Request('http://course.test/api/ai/status'));assert.doesNotMatch(await publicResponse.text(),new RegExp(key));
 assert.equal((await f.handle(request(payload(),null))).status,401);assert.equal((await f.handle(request(payload(),'a','https://other.test'))).status,403);assert.equal(calls,0);
 const unconfigured=fixture(async()=>{calls++;return poem();},{DASHSCOPE_API_KEY:''});const r=await unconfigured.handle(request(payload()));assert.equal(r.status,503);assert.equal((await r.json()).error.code,'NOT_CONFIGURED');assert.equal(calls,0);
});
test('相同请求只计一次调用，内容变化拒绝复用，用户不能读取别人的结果',async()=>{
 let calls=0;const f=fixture(async(url,init)=>{calls++;assert.equal(init.headers.Authorization,'Bearer '+key);assert.ok(url.endsWith('/chat/completions'));return poem();});const body=payload(),first=await(await f.handle(request(body))).json();assert.equal(first.state,'completed');assert.equal(first.result.lines.length,4);assert.equal(first.usage.completion_tokens,20);assert.equal((await(await f.handle(request(body))).json()).id,first.id);assert.equal(calls,1);
 assert.equal((await f.handle(request({...body,prompt:'换成另一首诗'}))).status,409);assert.equal((await f.handle(read(first.id,'b'))).status,404);assert.equal(calls,1);
});
test('并发重复点击与小时额度在数据库内限制，不自动再次生成',async()=>{
 let calls=0;const f=fixture(async()=>{calls++;return poem();},{BAILIAN_REQUESTS_PER_HOUR:'1'});const body=payload();await Promise.all([f.handle(request(body)),f.handle(request(body))]);assert.equal(calls,1);const r=await f.handle(request(payload()));assert.equal(r.status,429);assert.equal(calls,1);
});
test('连接结果不确定时保存任务，恢复查询不会再次调用生成接口',async()=>{
 let calls=0;const f=fixture(async()=>{calls++;throw new TypeError('network interruption');});const body=payload(),first=await(await f.handle(request(body))).json();assert.equal(first.state,'uncertain');await f.handle(request(body));await f.handle(read(first.id));assert.equal(calls,1);
});
test('异步图片先留任务再查询，文件保存后可读取且核对所有者',async()=>{
 const seen=[];const f=fixture(async(url,init)=>{seen.push(url);if(url.endsWith('/image-generation/generation')){assert.equal(init.headers['X-DashScope-Async'],'enable');return Response.json({output:{task_id:'task-image-123456'}});}if(url.includes('/tasks/'))return Response.json({output:{task_status:'SUCCEEDED',choices:[{message:{content:[{image:'https://dashscope-result-bj.oss-cn-beijing.aliyuncs.com/sample.png'}]}}]},usage:{output_image_count:1}});assert.ok(url.startsWith('https://dashscope-result-bj.'));assert.ok(!init.headers?.Authorization);return new Response(new Uint8Array([1,2,3]));});
 const first=await(await f.handle(request(payload({lessonId:'earth-v2-09',capability:'image'})))).json();assert.equal(first.state,'queued');const done=await(await f.handle(read(first.id))).json();assert.equal(done.state,'completed');assert.equal(done.result.assets[0].url,'/api/ai/files/'+done.id+'/0');assert.equal(seen.filter(u=>u.endsWith('/image-generation/generation')).length,1);assert.ok(!JSON.stringify(done).includes('oss-cn-beijing'));
 const file=await f.handle(new Request('http://course.test'+done.result.assets[0].url,{headers:{'x-test-user':'a'}}));assert.equal(file.status,200);assert.deepEqual([...new Uint8Array(await file.arrayBuffer())],[1,2,3]);assert.equal((await f.handle(new Request('http://course.test'+done.result.assets[0].url,{headers:{'x-test-user':'b'}}))).status,404);
});
test('失败信息不泄露供应商正文，失效任务不给出假结果',async()=>{
 const f=fixture(async()=>Response.json({code:'InvalidApiKey',message:'private-provider-data '+key},{status:401}));const result=await(await f.handle(request(payload()))).json();assert.equal(result.state,'failed');assert.doesNotMatch(JSON.stringify(result),/private-provider-data|test-not-a-real-key/);
});
test('能力按课限定，拒绝任意模型、远程URL、超量参考图和错误音频',()=>{
 for(const l of nextLessons)assert.deepEqual(aiCapabilities(l),capabilitiesFor(l));
 assert.throws(()=>validateInput(payload({lessonId:'earth-v2-04'})));assert.throws(()=>validateInput(payload({capability:'video'})));
 assert.throws(()=>validateInput(payload({lessonId:'earth-v2-03',capability:'vision',images:['http://127.0.0.1/private']})));
 assert.throws(()=>validateInput(payload({context:'x'.repeat(125001)})));assert.throws(()=>validateInput(payload({lessonId:'earth-v2-07',capability:'asr',audio:'not-audio'})));
 for(const url of ['http://127.0.0.1/a','https://evil.test/a','https://aliyuncs.com.evil.test/a','https://user:pass@aliyuncs.com/a'])assert.throws(()=>mediaURL(url));
 assert.match(mediaURL('http://dashscope-result-bj.oss-cn-beijing.aliyuncs.com/a'),/^https:/);
});
test('半截程序、不完整四行诗和无效JSON不覆盖作品；生成程序仍需实际试玩',()=>{
 const input=validateInput(payload());assert.throws(()=>parseTextResult({choices:[{finish_reason:'length',message:{content:'半截'}}]},input));assert.throws(()=>parseTextResult({choices:[{message:{content:'{"title":"小诗","lines":["只有一行"]}'}}]},input));
 const l=nextLessons.find(x=>x.globalNumber===13),html='<!doctype html><html><button>转动</button></html>',m={title:'我的转盘',checks:[0,1,2],reflection:'我改了活动',ai:{programHtml:html}};assert.match(nextCompletionProblem(l,m,{}),/试玩/);m.programProof=aiProgramSignature(html);assert.equal(nextCompletionProblem(l,m,{}),'');m.ai.programHtml=html.replace('转动','开始转动');assert.match(nextCompletionProblem(l,m,{}),/试玩/);
});
test('编程、图像、视频、配音、音乐与听写使用各自协议，不伪装成一个文本接口',async()=>{
 const cases=[['earth-v2-13','code'],['earth-v2-07','tts'],['earth-v2-08','music'],['mars-v2-27','video'],['earth-v2-07','asr']];
 for(const [lessonId,capability]of cases){let captured;const input=validateInput(payload({lessonId,capability,audio:capability==='asr'?'data:audio/wav;base64,YQ==':''}));const output=await generate(input,{DASHSCOPE_API_KEY:key},async(url,init)=>{captured={url,body:JSON.parse(init.body)};return Response.json(capability==='code'?{choices:[{message:{content:'<!doctype html><html><button>开始</button></html>'}}]}:capability==='asr'?{choices:[{message:{content:'广播正文'}}]}:capability==='video'?{output:{task_id:'task-video-123456'}}:{output:{audio:{url:'https://dashscope-result-bj.oss-cn-beijing.aliyuncs.com/audio.wav'}}});});
  if(capability==='code')assert.equal(output.result.kind,'code');if(capability==='video'){assert.equal(captured.body.parameters.duration,5);assert.equal(captured.body.parameters.resolution,'720P');assert.equal(captured.body.parameters.audio,false);}if(capability==='music')assert.equal(captured.body.input.is_instrumental,true);if(capability==='tts')assert.equal(captured.body.input.voice,'longanhuan_v3.1');if(capability==='asr')assert.equal(captured.body.messages[0].content[0].type,'input_audio');
 }
});
test('资料、数字与书目作为上下文传入，缺失值保留，不能把全部课程变成无依据聊天',()=>{
 const context=buildAIContext(nextLessons[21],{data:{csv:'日期,用水量（升）\n周一,0\n周二,\n周三,12'}},{});assert.match(context,/"missing":1/);assert.match(context,/"total":12/);assert.match(buildAIContext(nextLessons[20],{},{}),/资料卡/);assert.match(buildAIContext(nextLessons[22],{},{}),/真实书目/);
});

test('资料、数据、书目与观察课采用的AI整理进入编辑页和导出作品，保留原始材料',async()=>{
 for(const n of [21,22,23,24]){
  const l=nextLessons.find(x=>x.globalNumber===n),m={schema:1,lessonId:l.id,title:'我的整理',text:'我采用的回答<script>不能执行</script>',source:'阿里百炼 · test-model',ai:{adopted:{capability:n===24?'vision':'text',model:'test-model'}},retrieval:{searched:true,question:'太阳能小车',sources:exhibitionSources,reply:'S1 说没有光照不能持续运行。—— 依据：S1',caseKey:'conflict',history:[]},data:{csv:'日期,用水量（升）\n周一,0\n周二,\n周三,12'},recommend:{seen:true,topic:'自然',level:1},workflow:{confirmed:true,report:'原始观察：三盆植物'}};
  const html=await exportCurrent(l,m,{}),view=renderNextLesson(l,3,{nextModel:m});
  for(const out of [html,view]){assert.match(out,/我采用的回答&lt;script&gt;/);assert.doesNotMatch(out,/<script>不能执行/);}
  assert.match(html,/我选用的整理/);assert.match(view,/data-next-field="text"/);
  if(n===21){assert.match(html,/太阳能小车把光照/);assert.match(html,/第 2 步 · 我组织的回答/);assert.match(html,/依据：S1/);}if(n===22)assert.match(html,/缺失没有补成0/);if(n===23)assert.match(html,/科学的故事/);if(n===24)assert.match(html,/原始观察：三盆植物/);
  delete m.ai;assert.doesNotMatch(await exportCurrent(l,m,{}),/我选用的整理|我采用的回答/);
 }
});

test('生图与视频请求自带“画面里不要出现文字”约束，已写明时不重复追加',async()=>{
 const bodies=[];const f=fixture(async(url,init)=>{if(url.endsWith('/image-generation/generation')||url.endsWith('/video-synthesis')){bodies.push(JSON.parse(init.body));return Response.json({output:{task_id:'task-media-123456'}});}return Response.json({output:{task_status:'RUNNING'}});});
 const send=body=>f.handle(request(payload(body)));
 await send({lessonId:'earth-v2-12',capability:'image',prompt:'画一张节水提醒牌海报，画面里不要出现任何文字'});
 await send({lessonId:'earth-v2-12',capability:'image',prompt:'画一张节水提醒牌海报'});
 await send({lessonId:'mars-v2-27',capability:'video',prompt:'生成五秒镜头'});
 assert.equal(bodies.length,3);
 const text=b=>b.input.messages?b.input.messages[0].content.map(c=>c.text||'').join(''):b.input.prompt;
 assert.doesNotMatch(text(bodies[0]),/不要出现任何文字、汉字/);
 assert.match(text(bodies[1]),/不要出现任何文字、汉字/);
 assert.match(text(bodies[2]),/不要出现字幕、文字、台标/);
});
