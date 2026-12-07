import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import vm from 'node:vm';
import {riverShots,springShots,mediaForLesson,sampleVideoForLesson,sampleDurationForLesson} from '../dist/course-demo-data.js';
import {specFor,normaliseTemplate} from '../dist/work-template.js';
import {timelinePlan,timelineLength,playTimeline} from '../dist/film-timeline.js';
import {challengeDocument,challengeProblem,starterChallenges} from '../dist/detective-challenge.js';
import {albumDocument} from '../dist/learning-album.js';
import {richCourseDemo,verdictForCase} from '../dist/rich-course-demos.js';
import {lessonById} from '../dist/course-data.js';

test('守护小河四镜头包含捡起分类和清理后的结果，源视频与时间线均为20秒',async()=>{
 assert.deepEqual(riverShots.map(s=>s.id),['discover','ask','collect','clean']);assert.deepEqual(riverShots.map(s=>s.seconds),[4,4,8,4]);assert.match(riverShots[2].action,/捡起.*放进/);assert.match(riverShots[3].action,/瓶子已在分类箱/);
 const plan=timelinePlan({clipCount:4,durations:Object.fromEntries(riverShots.map((s,i)=>['0-'+i,s.seconds]))});assert.equal(plan.duration,20);assert.deepEqual(plan.segments.map(s=>[s.start,s.end]),[[0,4],[4,8],[8,16],[16,20]]);
 for(const [i,s]of riverShots.entries()){const file=new URL('../dist/'+sampleVideoForLesson(27,i).slice(2),import.meta.url),bytes=await readFile(file);assert.equal(bytes.subarray(0,4).toString('hex'),'1a45dfa3');assert((await stat(file)).size>30000);if(existsSync('C:/ffmpeg/bin/ffprobe.exe')){const r=spawnSync('C:/ffmpeg/bin/ffprobe.exe',['-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',file.pathname.replace(/^\/([A-Za-z]:)/,'$1')],{encoding:'utf8',windowsHide:true});assert.equal(r.status,0);assert(Math.abs(Number(r.stdout)-s.seconds)<.1);}}
});
test('所有视频课程使用实际独立WebM，古诗四格各有对应镜头',async()=>{
 for(const n of [21,22,23,24,27,28]){assert(mediaForLesson(n));const file=new URL('../dist/assets/demo-media/'+mediaForLesson(n)+'.webm',import.meta.url);assert((await stat(file)).size>10000);assert(richCourseDemo(lessonById('mars-'+n)).includes('controls playsinline'));}
 assert.deepEqual(springShots.map(s=>s.caption),['春眠不觉晓','处处闻啼鸟','夜来风雨声','花落知多少']);assert.equal(sampleDurationForLesson(24,3),4);assert.equal(sampleDurationForLesson(27,2),8);assert.equal(sampleDurationForLesson(21),6);
});
test('第26课六格编辑器保留原两格文件和文字，补齐四幅分镜但不改原稿',()=>{
 const l=lessonById('mars-26'),s=specFor(l);assert.equal(s.labels.length,6);assert.equal(s.types.length,6);assert(s.types.every(t=>t==='image'));const old={schema:3,title:'我的分镜',text:['自己写的角色','自己画的场景'],labels:['旧角色','旧河岸与分镜'],files:{0:{id:'a'},1:{id:'b'}},sources:{1:'自己画的'}};const before=structuredClone(old),m=normaliseTemplate(l,old);assert.deepEqual(old,before);assert.deepEqual(m.text.slice(0,2),before.text);assert.deepEqual(m.files,before.files);assert.deepEqual(m.legacyLabels,before.labels);assert.equal(m.text.length,6);assert.match(m.text[4],/捡起.*放进/);
});
test('视频时间线拒绝非法片段时长和缺图，普通旧稿补时长不覆盖自己设置',async()=>{
 assert.throws(()=>timelineLength({clipCount:4,durations:{'0-2':NaN}}));assert.throws(()=>timelinePlan({clipCount:0}));assert.throws(()=>timelinePlan({clipCount:4,durations:{'0-0':0}}));assert.throws(()=>timelinePlan({clipCount:4,durations:{'0-0':11}}));await assert.rejects(playTimeline({}, {clipCount:4,videoMin:15,videoMax:30}, {}),/镜头1还没有/);
 const m=normaliseTemplate(lessonById('mars-27'),{schema:3,text:['一','二','三','四'],durations:{'0-0':3},files:{},sources:{}});assert.equal(m.durations['0-0'],3);assert.equal(m.durations['0-2'],8);assert.equal(m.clipCount,4);
});
test('AI侦探把资料不足与冲突分开，程序必须实际点击后才能作判断',()=>{
 assert.equal(verdictForCase(0,1).correct,true);assert.equal(verdictForCase(1,2).correct,true);assert.equal(verdictForCase(1,1).correct,false);assert.equal(verdictForCase(2,2).correct,true);assert.equal(verdictForCase(3,0,false).needsTest,true);assert.equal(verdictForCase(3,0,true).correct,true);
});
test('第30课挑战卡可以作答、重新判断和查看依据，用户内容不会变成脚本',()=>{
 const model={title:'我的挑战卡',text:['公告只写免费参加。','每人送手机。','没有奖品资料，还不能确认。'],answerClass:2};assert.equal(challengeProblem(model),'');assert(challengeProblem({...model,text:['','说法','依据']}));assert(challengeProblem({...model,answerClass:6}));const html=challengeDocument(model),scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];assert.equal(scripts.length,1);
 const buttons=Array.from({length:3},(_,i)=>({dataset:{answer:String(i)},setAttribute(k,v){this[k]=v;}})),nodes=Object.fromEntries(['verdict','retry','answer','print','source','claim','card-count','card-prev','card-next'].map(id=>[id,{}]));vm.runInNewContext(scripts[0][1],{document:{querySelectorAll:()=>buttons,getElementById:id=>nodes[id]},window:{print(){}}});buttons[2].onclick();assert.match(nodes.verdict.textContent,/一致/);assert.match(nodes.verdict.textContent,/没有奖品资料/);buttons[0].onclick();assert.match(nodes.verdict.textContent,/不同/);nodes.retry.onclick();assert.equal(nodes.verdict.textContent,'读完资料，选一个判断。');
 const evil=challengeDocument({...model,title:'<img src=x>',text:['</script><script>oops()</script>','<button>','</script>'],answerClass:1});assert.equal([...evil.matchAll(/<script>/g)].length,1);assert(evil.includes('&lt;img src=x&gt;'));for(const [,js]of evil.matchAll(/<script>([\s\S]*?)<\/script>/g))assert.doesNotThrow(()=>new Function(js));
});
test('互动纪念册包含图像、真实视频、沙箱程序与地图，下载脚本闭合并限制外部请求',()=>{
 const model={title:'我的作品星球',labels:['诗','图','视频','游戏'],text:['<script>不能执行</script>','图像','视频','游戏'],explore:true};const html=albumDocument(model,{1:'data:image/png;base64,YQ==',2:'data:video/webm;base64,Yg==',3:'<html><body><script>let score=0;</script></body></html>'});assert(html.includes('data-open="4"'));assert(html.includes('sandbox="allow-scripts"'));assert(html.includes('data:video/webm;base64,Yg=='));assert(html.includes('&lt;script&gt;不能执行'));assert(html.includes("connect-src 'none'"));assert.equal([...html.matchAll(/<script>/g)].length,1);for(const [,js]of html.matchAll(/<script>([\s\S]*?)<\/script>/g))assert.doesNotThrow(()=>new Function(js));assert(!html.includes('https://'));
});
test('第30课导出三张独立挑战卡，翻页后依据与正确类别跟着该卡变化',()=>{
 const model={title:'我的三张挑战卡',challengeCards:structuredClone(starterChallenges)},html=challengeDocument(model),script=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1];
 const buttons=Array.from({length:3},(_,i)=>({dataset:{answer:String(i)},setAttribute(k,v){this[k]=v;}})),nodes=Object.fromEntries(['verdict','retry','answer','print','source','claim','card-count','card-prev','card-next'].map(id=>[id,{}]));vm.runInNewContext(script,{document:{querySelectorAll:()=>buttons,getElementById:id=>nodes[id]},window:{print(){}}});assert.equal(nodes['card-count'].textContent,'1 / 3');buttons[1].onclick();assert.match(nodes.verdict.textContent,/一致/);assert.match(nodes.verdict.textContent,/日期冲突/);nodes['card-next'].onclick();assert.equal(nodes['card-count'].textContent,'2 / 3');buttons[2].onclick();assert.match(nodes.verdict.textContent,/还不能确认/);nodes['card-next'].onclick();buttons[0].onclick();assert.match(nodes.verdict.textContent,/免费参加/);assert.equal(nodes['card-next'].disabled,true);
 const old={schema:3,text:['我的资料','我的说法','我的依据'],labels:['旧甲','旧乙','旧丙'],files:{},sources:{},answerClass:0};const m=normaliseTemplate(lessonById('mars-30'),old);assert.equal(m.challengeCards.length,3);assert.equal(m.challengeCards[0].source,'我的资料');assert.equal(m.challengeCards[0].answerClass,0);assert.equal(old.challengeCards,undefined);
});
