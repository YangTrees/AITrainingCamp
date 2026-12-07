import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {nextLessons,nextLessonByNumber,nextPhases} from '../dist/next-course-data.js';
import {nextLabs} from '../dist/next-labs-data.js';
import {renderNextLesson} from '../dist/next-course-view.js';
import {nextCompletionProblem,programSignature} from '../dist/next-course.js';
import {parseWaterCSV,waterSummary,sourceSearch,exhibitionSources,recommendBooks,bookCatalogue,observationFlow} from '../dist/next-practice-model.js';
import {trainingProblem,predictLeaf,leafBank,classifierDocument,imageFingerprint} from '../dist/next-classifier.js';
import {fractionsEqual,taskChange,notebookProgram} from '../dist/next-programs.js';
import {fileReferences,remapFiles,validateBackup} from '../dist/next-backup.js';
import {guidesForLesson} from '../dist/next-guides.js';
import {capstoneCandidates,templateBackupData,validateTemplateBackup} from '../dist/work-template.js';

test('模板备份保存并重映射音轨和前课素材，缺文件拒绝导出或导入',async()=>{
 const l=nextLessons[27],ref=(id,mime)=>({id,mime,name:id,size:1}),m={schema:3,title:'短片',text:['一','二','三','四'],files:{0:ref('clip','video/mp4')},soundtracks:{voice:{ref:ref('voice','audio/wav')}},projectReference:{files:{0:ref('hero','image/png')}}};
 const originals=new Map(fileReferences(m).map(r=>[r.id,r]));
 const data=await templateBackupData(l,m,async id=>({blob:new Blob(['a'],{type:originals.get(id).mime})}),async b=>'data:'+b.type+';base64,YQ==');
 assert.equal(validateTemplateBackup(l,data),true);assert.equal(Object.keys(data.files).length,3);const mapped=remapFiles(data.design,{voice:ref('restored-voice','audio/wav'),hero:ref('restored-hero','image/png')});assert.equal(mapped.soundtracks.voice.ref.id,'restored-voice');assert.equal(mapped.projectReference.files[0].id,'restored-hero');
 delete data.files.voice;assert.throws(()=>validateTemplateBackup(l,data));await assert.rejects(templateBackupData(l,m,async()=>null),/原始素材/);
});

test('纪念册带入的程序必须来自编程任务，不能把诗卡网页或纪念册自身当游戏',()=>{
 const ref=(id,mime)=>({id,mime,name:id,size:100});const drafts={'earth-v2-01':{files:[ref('poem','text/html')]},'earth-v2-13':{files:[ref('wheel','text/html')]},'mars-v2-31':{files:[ref('album','text/html'),ref('self-image','image/png')]},'mars-v2-27':{files:[ref('clip','video/mp4')]},'earth-v2-09':{files:[ref('magnet','image/png')]}};
 assert.deepEqual(capstoneCandidates(drafts,'program').map(x=>x.id),['wheel']);assert.deepEqual(capstoneCandidates(drafts,'image').map(x=>x.id),['magnet']);assert.deepEqual(capstoneCandidates(drafts,'video').map(x=>x.id),['clip']);
});

test('在线版操作引导对应真实创作区，静态版保留无接口课堂步骤',()=>{
 for(const lesson of nextLessons)for(const staticOnly of [true,false]){const steps=guidesForLesson(lesson,{staticOnly});assert.equal(steps.length,4);assert.ok(steps.every(x=>typeof x==='string'&&x.length>10));}
 const poemGuide=guidesForLesson(nextLessons[0],{staticOnly:false}).join('');assert.match(poemGuide,/请AI写诗/);assert.match(poemGuide,/请AI改诗/);assert.match(poemGuide,/制作诗卡/);assert.doesNotMatch(guidesForLesson(nextLessons[0],{staticOnly:true}).join(''),/请AI帮我做|请AI写诗/);
 assert.match(guidesForLesson(nextLessons[9],{staticOnly:false}).join(''),/这次做作品的哪一格/);assert.doesNotMatch(guidesForLesson(nextLessons[26],{staticOnly:true}).join(''),/在AI创作区/);
});

test('新版32课、192页面各有开场、原理、实验、任务和检查，旧数据保持独立',()=>{
 assert.equal(nextLessons.length,32);assert.equal(nextPhases[0],'AI探索站');assert.equal(new Set(nextLessons.map(l=>l.contentKey)).size,32);
 for(const l of nextLessons){assert.match(l.id,/^(earth|mars)-v2-/);assert.equal(l.goals.length,3);assert.equal(l.checks.length,3);assert.ok(l.prompt.length>35);assert.ok(l.narration.length>40);assert.equal(nextLabs[l.globalNumber].nodes.length,3);assert.ok(nextLabs[l.globalNumber].options.length>=2);for(let i=-1;i<5;i++)assert.ok(renderNextLesson(l,i).includes(l.id));}
 assert.equal(nextLessons.filter(l=>l.track==='low').length,16);assert.equal(nextLessonByNumber(10).sourceNumber,8);assert.equal(nextLessonByNumber(21).practiceType,'retrieval');assert.equal(nextLessonByNumber(30).practiceType,'credits');
});
test('数据缺失与0区别保存，图表统计只取原数据；错误记录拒绝计算',()=>{
 const rows=parseWaterCSV('日期,用水量（升）\n一,0\n二,\n三,12');assert.deepEqual(waterSummary(rows),{known:2,missing:1,total:12,average:6,min:0,max:12});
 for(const csv of ['日期,杯数\n一,3','日期,升\n一,-1','日期,升\n一,5\n一,8','日期,升\n一,NaN'])assert.throws(()=>parseWaterCSV(csv));
});
test('资料内问题只回实际片段，冲突说法仍展示依据，资料外不补写',()=>{
 assert.equal(sourceSearch('太阳能小车没有光照还能持续运行吗',exhibitionSources)[0].id,'S1');assert.equal(sourceSearch('太阳能小车在夜里能一直开吗',exhibitionSources)[0].text,exhibitionSources[0].text);assert.equal(sourceSearch('明天食堂的午餐菜单是什么',exhibitionSources).length,0);
 const changed=[{id:'new',title:'开放时间',text:'新展览周三开放。'}];assert.equal(sourceSearch('新展览周几开放',changed)[0].id,'new');
});
test('推荐依据书目条件和来源，观察换材料后保留不确定内容并生成新日报',()=>{
 const a=recommendBooks({topic:'自然',level:1,diverse:false}),b=recommendBooks({topic:'太空',level:2,diverse:true});assert.equal(a[0].topic,'自然');assert.equal(b[0].topic,'太空');assert.ok(b.some(x=>x.topic!=='太空'));assert.ok([...a,...b].every(x=>bookCatalogue.some(y=>y.id===x.id)&&x.source.startsWith('https://www.gutenberg.org/ebooks/')));
 const flow=observationFlow('树下有两只鸟\n可能在找食物');assert.deepEqual(flow.facts,['树下有两只鸟']);assert.deepEqual(flow.pending,['可能在找食物']);assert.ok(!observationFlow('操场上有三个纸团').report.includes('树下'));assert.throws(()=>observationFlow(''));
});
test('训练与测试材料分开，分类由实际邻近特征计算，重训后必须重测',()=>{
 const train=leafBank.filter(x=>x.split==='train');assert.equal(trainingProblem(train),'');assert.ok(trainingProblem([...train,leafBank.find(x=>x.split==='test')]));assert.ok(trainingProblem(train.slice(0,5)));
 const model=[{label:0,vector:[0,0]},{label:1,vector:[1,1]},{label:2,vector:[5,5]}];assert.equal(predictLeaf(model,[.01,.02]).label,0);assert.equal(predictLeaf(model,[4.99,5.01]).label,2);
 const exported=classifierDocument({labels:['椭圆叶','扇形叶','掌状叶'],model,records:[]});for(const script of exported.matchAll(/<script>([\s\S]*?)<\/script>/g))assert.doesNotThrow(()=>new Function(script[1]));assert.notEqual(imageFingerprint([1,2,3]),imageFingerprint([1,2,4]));assert.equal(imageFingerprint([1,2,3]),imageFingerprint([1,2,3]));
 const l=nextLessonByNumber(4),m={title:'分类器',checks:[0,1,2],reflection:'换了测试图',classifier:{model,trainedAt:'new',records:[{modelTime:'old'}]}};assert.ok(nextCompletionProblem(l,m,{}));m.classifier.records.push({modelTime:'new',sourceId:'a'});assert.ok(nextCompletionProblem(l,m,{}));m.classifier.records.push({modelTime:'new',sourceId:'b'});assert.equal(nextCompletionProblem(l,m,{}),'');
});
test('分数等值和清单状态实际计算，导出程序能解析且标题不能注入脚本',()=>{
 assert.ok(fractionsEqual({numerator:1,denominator:2},{numerator:2,denominator:4}));assert.ok(fractionsEqual({numerator:0,denominator:8},{numerator:0,denominator:2}));assert.ok(!fractionsEqual({numerator:1,denominator:4},{numerator:2,denominator:4}));
 let tasks=taskChange([],{type:'add',id:'x',text:'浇花'});tasks=taskChange(tasks,{type:'toggle',id:'x'});assert.equal(tasks[0].done,true);assert.equal(taskChange(tasks,{type:'rename',id:'x',text:'检查花盆'})[0].text,'检查花盆');assert.equal(taskChange(tasks,{type:'remove',id:'x'}).length,0);
 for(const mode of ['fractions','tasks']){const html=notebookProgram(mode,{title:'</script><script>bad</script>'});const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];assert.equal(scripts.length,1);assert.doesNotThrow(()=>new Function(scripts[0][1]));}
 assert.notEqual(programSignature({fractions:[{numerator:1,denominator:2}]}),programSignature({fractions:[{numerator:2,denominator:2}]}));
});
test('连续项目使用新版前课，完成验证不能跳过真实文件和试玩',()=>{
 for(const n of [18,19,20,26,27,28,32])assert.equal(nextLessonByNumber(n).previousId,nextLessonByNumber(n-1).id);
 const base={title:'作品',checks:[0,1,2],reflection:'我改好了'};assert.ok(nextCompletionProblem(nextLessonByNumber(28),base,{templateDesign:{schema:3}}));assert.ok(nextCompletionProblem(nextLessonByNumber(7),base,{}));assert.ok(nextCompletionProblem(nextLessonByNumber(13),base,{}));
 assert.ok(nextCompletionProblem(nextLessonByNumber(13),{...base,recordKind:'external'},{files:[{mime:'application/pdf'}]}));assert.equal(nextCompletionProblem(nextLessonByNumber(13),{...base,recordKind:'external'},{files:[{mime:'text/html'}]}),'');assert.ok(nextCompletionProblem(nextLessonByNumber(27),{...base,recordKind:'external'},{files:[{mime:'video/mp4'}]}));
});
test('编辑备份收集嵌套图像、音轨、项目参考与历史，校验课版本并重映射文件',()=>{
 const ref={id:'old',name:'原图.png',mime:'image/png',size:4},a={lessonId:'earth-v2-09',nextCourse:true,title:'冰箱贴',nextModel:{schema:1,lessonId:'earth-v2-09',contentKey:'city-magnet',image:{slots:[{image:{ref}}],versions:[{image:{ref}}]}},templateDesign:{soundtracks:{voice:{ref}}},files:[ref]};
 assert.equal(fileReferences(a).length,1);const backup={format:'tuantuan-next-course-1',revision:'concept-practice-2026',lessonId:a.lessonId,artifact:a,files:{old:{name:ref.name,mime:ref.mime,data:'data:image/png;base64,AAAA'}}};assert.ok(validateBackup(backup,a.lessonId));assert.throws(()=>validateBackup(backup,'earth-v2-10'));const restored=remapFiles(a,{old:{...ref,id:'new'}});assert.equal(restored.nextModel.image.versions[0].image.ref.id,'new');assert.equal(a.files[0].id,'old');
});
test('新版封面全部有实际文件，课表和宣传介绍同步',async()=>{
 for(const l of nextLessons)assert.ok((await readFile(new URL('../dist/'+l.coverSrc.replace('./',''),import.meta.url))).length>500);
 const intro=await readFile(new URL('../dist/camp-introduction.html',import.meta.url),'utf8');for(const l of nextLessons)assert.ok(intro.includes(l.title));
});
