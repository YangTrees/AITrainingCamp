import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {lessonById} from '../dist/course-data.js';
import {earthClassroomIds,earthTasks,initialEarth,sampleImageModel,earthStepProblem,earthSaveProblem,imageChoiceProblem,noticeRevision,invitationTone,earthGamePrompt} from '../dist/earth-classroom-model.js';
import {noticeVersion,notices,withVersion,invitationVersion} from '../dist/text-studio-model.js';
import {gameRequest} from '../dist/project-studio-model.js';
import {renderEarthClassroom} from '../dist/earth-classroom-view.js';
import {renderClassroom} from '../dist/classroom.js';
import {initialClassroom} from '../dist/classroom-model.js';
import {earthGameDocument} from '../dist/earth-game-document.js';

test('地球班16课保留各自任务并共用持续作品区，所有封面素材存在',()=>{
 assert.equal(earthClassroomIds.length,14);
 for(let n=1;n<=16;n++){
  const l=lessonById('earth-'+String(n).padStart(2,'0'));
  if(n===1||n===13){assert.match(renderClassroom(l,initialClassroom(l.id),0),/cl-classroom/);continue;}
  const {model,ui}=initialEarth(l);assert.equal(earthTasks[n].length,5);
  for(let step=0;step<5;step++){const html=renderEarthClassroom(l,model,ui,step);assert.match(html,/作品和运行结果/);assert.match(html,/data-save-state/);assert(!html.includes('undefined'));}
  const html=renderEarthClassroom(l,model,ui,0);
  for(const [,src]of html.matchAll(/(?:src|href)="(\.\/assets\/[^"#]+)"/g))assert(existsSync(new URL('../dist/'+src.slice(2),import.meta.url)),src);
 }
});
test('旧稿带入不改原件、图片文件引用和历史版本保留',()=>{
 for(const n of [2,5,14]){const l=lessonById('earth-'+String(n).padStart(2,'0')),{model}=initialEarth(l);const field=n===2?'textStudio':n===5?'imageStudio':'gameStudio';if(n===5)model.slots[0].image={ref:{id:'file',name:'我的图.png'},source:'manual'};model.versions.push({id:'old',label:'原稿'});const draft={[field]:model,prompt:'我的原要求'},before=structuredClone(draft),next=initialEarth(l,draft);next.model.title='新名字';assert.deepEqual(draft,before);assert(next.model.versions.some(v=>v.id==='old'));if(n===5)assert.equal(next.model.slots[0].image.ref.id,'file');}
});
test('通知逐条查证再删除，不支持的复合要求不动原稿',()=>{
 const l=lessonById('earth-03');let {model:m,ui}=initialEarth(l);m=withVersion(m,noticeVersion(notices[0]),'one');const before=structuredClone(m.versions[0]);
 assert(earthStepProblem(l,m,ui,2));ui.evidence=['gift','signup'];assert.equal(earthStepProblem(l,m,ui,2),'');
 assert(noticeRevision(m.versions[0],'删掉礼物，然后改日期。').error);assert.deepEqual(m.versions[0],before);
 const v=noticeRevision(m.versions[0],'删掉礼物和报名，只保留三条重点。');assert.equal(v.facts.filter(x=>x.keep).length,3);m=withVersion(m,v,'two');assert.equal(earthSaveProblem(l,m),'');assert.deepEqual(m.versions[0],before);
});
test('邀请换语气保留事实，空作品不能选择保留跳过',()=>{
 const l=lessonById('earth-04'),{model:m,ui}=initialEarth(l);ui.kept=null;assert(earthStepProblem(l,m,ui,3));
 assert.equal(invitationTone('语气改成活泼，活动消息不变。'),'活泼');assert.equal(invitationTone('语气改成活泼，把时间改成晚上。'),null);
 for(const tone of ['亲切','活泼','简洁']){const v=invitationVersion({...m,tone});assert(v.body.includes(m.context.time));assert(v.body.includes(m.context.place));assert(v.body.includes(m.context.items));}
});
test('八门图片课逐张补图、样图不占学生草稿；城市与诗句不能错配',()=>{
 for(let n=5;n<=12;n++){const l=lessonById('earth-'+String(n).padStart(2,'0')),{model:m,ui}=initialEarth(l),before=structuredClone(m),sample=sampleImageModel(l,m);assert(sample.slots.every(s=>s.image));assert.deepEqual(m,before);assert(earthStepProblem(l,m,ui,2));assert(earthSaveProblem(l,m));sample.checked=[0,1,2];assert.equal(earthSaveProblem(l,sample),'');}
 const l=lessonById('earth-05'),m=sampleImageModel(l,initialEarth(l).model);m.values.city='北京';assert(imageChoiceProblem(l,m));
 const p=lessonById('earth-07'),pModel=sampleImageModel(p,initialEarth(p).model);pModel.values.line='低头思故乡';assert(imageChoiceProblem(p,pModel));
 const s=lessonById('earth-08'),spring=sampleImageModel(s,initialEarth(s).model);spring.recall=false;assert(earthStepProblem(s,spring,{},3));
});
test('游戏要试玩并在修改后重新检查，提示词不改孩子代码',()=>{
 for(const n of [14,15,16]){const l=lessonById('earth-'+n),{model:m,ui}=initialEarth(l);assert(m.prompt===earthGamePrompt(l));assert(earthStepProblem(l,m,ui,0));ui.demoPlayed=true;assert.equal(earthStepProblem(l,m,ui,0),'');assert(earthStepProblem(l,m,ui,2));ui.built=true;assert.equal(earthStepProblem(l,m,ui,2),'');m.tested=m.selected;m.checked=[0,1,2];assert.equal(earthSaveProblem(l,m),'');const result=gameRequest(l,'标题改为“新游戏”，颜色换成蓝色。',m.settings);assert(result.settings);m.selected='new';assert(earthSaveProblem(l,m));assert(gameRequest(l,'颜色换成蓝色。加一个联网排行榜。',m.settings).error);}
});
test('可运行游戏文档脚本正确闭合，标题转义，消息校验来源，导出限制外部请求',async()=>{
 const l=lessonById('earth-14'),{model:m}=initialEarth(l);m.title='<img src=x onerror=alert(1)>';
 const html=await earthGameDocument(l,m,'test-token');assert(html.includes('&lt;img'));assert(!html.includes('<img src=x'));
 assert.match(html,/connect-src 'none'/);assert.match(html,/ev.source===parent/);assert.equal([...html.matchAll(/<script>/g)].length,[...html.matchAll(/<\/script>/g)].length);
 for(const [,body]of html.matchAll(/<script>([\s\S]*?)<\/script>/g))assert.doesNotThrow(()=>new Function(body));
});
