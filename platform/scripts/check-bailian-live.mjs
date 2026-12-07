// Explicit, paid smoke check. Never run as part of npm test or content builds.
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const capability=process.argv[2];
const cases={text:{lessonId:'earth-v2-01',prompt:'把第三行改成“铃声叮叮叫我早”，其他三行保持原样。',context:'当前四行诗：\n小树在门口轻轻摇晃，\n书包里装着今天的期待。\n叮铃铃，上课铃声响起，\n我们笑着跑进教室里。'},code:{lessonId:'earth-v2-13',prompt:'做一个完整可玩的班级活动转盘，有画画、读书、跳绳、听音乐四项。点击开始后要实际转动，停下时指针与显示活动一致。暖米白和绿色配色，按钮清楚，手机也能用。'},image:{lessonId:'earth-v2-10',targetSlot:3,prompt:'《春晓》第四格花落知多少：清晨小院，几片花瓣落在湿润的石板上，院角一棵开花的树，远处一只小鸟。温暖柔和的儿童绘本插画，柔和绿色与浅蓝色，不画文字。'},tts:{lessonId:'earth-v2-07',prompt:'大家好，欢迎来到团团点点校园广播。今天，让我们一起照顾校园里的小树。'},asr:{lessonId:'earth-v2-07',prompt:'把这份校园广播录音听写成文字。'},vision:{lessonId:'earth-v2-03',prompt:'请描述图片里能看见的景物。没有画出来的信息不要猜测。'},video:{lessonId:'mars-v2-27',targetSlot:2,prompt:'温暖的儿童绘本插画，一只小鸟在干净的小河边轻轻拍动翅膀，镜头固定，动作简单清楚，角色外观保持一致，不添加文字。'},music:{lessonId:'earth-v2-08',prompt:'一段适合小学校园广播片头的轻快纯音乐，木琴和轻柔钢琴，没有歌词，不要人声。'}};
if(!cases[capability])throw Error('Choose exactly one capability: '+Object.keys(cases).join(', '));
const run=process.argv[3]||'manual';if(!/^[a-zA-Z0-9-]{1,60}$/.test(run))throw Error('Use a short run name.');
const dir=new URL('../.bailian-runtime/live-check/'+run+'/',import.meta.url);await mkdir(dir,{recursive:true});const base=new URL(process.env.BAILIAN_CHECK_BASE||'http://127.0.0.1:4174').origin,body={...cases[capability],capability,requestId:crypto.randomUUID(),images:[]};
async function load(file){try{return JSON.parse(await readFile(file,'utf8'));}catch(error){if(error.code==='ENOENT')return null;throw error;}}
async function checked(response){const value=await response.json();if(!response.ok)throw Error((value.error?.code||response.status)+': '+(value.error?.message||'Request failed'));return value;}
const attemptFile=new URL(capability+'-attempt.json',dir),resultFile=new URL(capability+'.json',dir),attempt=await load(attemptFile);
let job=await load(resultFile),response;
if(!job&&attempt)job=await checked(await fetch(base+'/api/ai/requests/'+attempt.requestId));
if(!job){
 if(['image','video'].includes(capability)&&process.env.BAILIAN_CHECK_REFERENCE_RUN){
  const sourceRun=process.env.BAILIAN_CHECK_REFERENCE_RUN;if(!/^[a-zA-Z0-9-]{1,60}$/.test(sourceRun))throw Error('Invalid reference run.');
  const stored=await load(new URL('../'+sourceRun+'/image.json',dir));if(stored?.state!=='completed')throw Error('Reference image must be completed.');
  const r=await fetch(base+stored.result.assets[0].url);if(!r.ok)throw Error('Reference image cannot be read.');body.images=['data:image/png;base64,'+Buffer.from(await r.arrayBuffer()).toString('base64')];
  body.prompt=capability==='image'?'保留参考图的画风和蓝衣小诗人，把院中树上的花改成浅粉色，其他景物尽量保留。只画一幅完整插画，不拼图，不写字。':'以参考图中的小院和人物为准，花瓣缓缓落下，人物轻轻抬头。镜头固定，不加文字，不分镜。';
 }
 if(capability==='asr'||capability==='vision'){
  const source=capability==='asr'?'tts':'image',stored=await load(new URL(source+'.json',dir));
  if(stored?.state!=='completed'||!stored.result?.assets?.[0])throw Error('Complete '+source+' first in this run.');
  const r=await fetch(base+stored.result.assets[0].url);if(!r.ok)throw Error('Reference file cannot be read.');
  const data='data:'+(source==='tts'?'audio/wav':'image/png')+';base64,'+Buffer.from(await r.arrayBuffer()).toString('base64');
  if(capability==='asr')body.audio=data;else body.images=[data];
 }
 // Persist before POST. Recover by request ID on rerun; never resubmit a saved attempt.
 await writeFile(attemptFile,JSON.stringify({requestId:body.requestId,capability,base,startedAt:new Date().toISOString()},null,2));
 job=await checked(await fetch(base+'/api/ai/generate',{method:'POST',headers:{'Content-Type':'application/json',Origin:base},body:JSON.stringify(body)}));
 await writeFile(resultFile,JSON.stringify(job,null,2));
}
let polls=0;while(['queued','saving','processing'].includes(job.state)&&polls++<60){await new Promise(ok=>setTimeout(ok,capability==='video'?15000:5000));response=await fetch(base+'/api/ai/jobs/'+job.id);job=await checked(response);await writeFile(resultFile,JSON.stringify(job,null,2));}
await writeFile(new URL(capability+'.json',dir),JSON.stringify(job,null,2));
if(job.result?.html)await writeFile(new URL('program.html',dir),job.result.html);
console.log(JSON.stringify({capability,state:job.state,model:job.model,id:job.id,targetSlot:job.targetSlot,run,usage:job.usage,error:job.error,kind:job.result?.kind,...(capability==='text'?{text:job.result?.text}:{})}));
if(job.state!=='completed')process.exitCode=1;
