import test from 'node:test';
import assert from 'node:assert/strict';
import {initialClassroom,currentVersion,pushVersion,poemRevision,wheelRevision,stepProblem,saveProblem,wheelIndex,wheelRotation,validClassroomBackup} from '../dist/classroom-model.js';
import {wheelDocument} from '../dist/classroom-wheel.js';

test('旧诗和游戏带入新课堂，但不覆盖原来的草稿',()=>{
 const old={templateDesign:{title:'我原来的诗',text:['一\n二\n三\n四']},prompt:'旧要求'},before=structuredClone(old),m=initialClassroom('earth-01',old);
 assert.deepEqual(old,before);assert.equal(currentVersion(m).source,'legacy');assert.equal(m.title,'我原来的诗');assert.equal(m.request,'旧要求');
 const game={gameStudio:{schema:1,settings:{title:'旧转盘',items:['甲','乙','丙','丁','戊','己'],color:'#123456'},versions:[{id:'old',settings:{title:'旧转盘',items:['甲','乙','丙','丁','戊','己'],color:'#123456'}}],selected:'old',prompt:'旧规则'}};
 const clone=structuredClone(game),n=initialClassroom('earth-13',game);assert.equal(n.settings.title,'旧转盘');assert.equal(currentVersion(n).id,'old');assert.deepEqual(game,clone);
});
test('未做操作不能连点完成；新版本必须再试玩',()=>{
 const m=initialClassroom('earth-13');assert.match(stepProblem(m,0),/先按/);assert.match(saveProblem(m),/没有作品/);m.demoSpun=true;assert.equal(stepProblem(m,0),'');
 const n=pushVersion(m,{settings:m.settings,source:'local-demo',request:'六个选项'},'one');assert.match(stepProblem(n,3),/转盘/);n.tested='one';assert.match(stepProblem(n,3),/观察/);n.inspected='same';assert.equal(stepProblem(n,3),'');
 const next=pushVersion(n,{settings:{...m.settings,noRepeat:true},source:'local-demo',request:'不重复'},'two');assert.match(saveProblem(next),/还没试玩/);assert.equal(n.history.length,1);assert.equal(next.history.length,2);
 const p=initialClassroom('earth-01');assert.match(stepProblem(p,0),/先选/);assert.match(stepProblem(p,2),/点一下/);
});
test('一句诗的修改保留其他三句与来源；不支持的复合请求不冒充执行',()=>{
 const v={kind:'poem',lines:['一','二','三','四'],source:'sample'},before=structuredClone(v);
 const r=poemRevision(v,'第三行改成“书包里装着我的新画笔”，其他三行先保留。');assert.deepEqual(r.lines,['一','二','书包里装着我的新画笔','四']);assert.equal(r.changedLine,2);assert.equal(r.source,'sample-edited');assert.deepEqual(v,before);
 for(const text of ['帮我自由写一首','第三行改成“三”，其他三行先保留。','第三行改成“新句子”，再把另外三句重新写。'])assert(poemRevision(v,text).error);
});
test('转盘要求按整体检查，支持真实规则修改并拒绝未实现的附加条件',()=>{
 const s=initialClassroom('earth-13').settings,before=structuredClone(s);
 const r=wheelRevision(s,'按钮改成“帮我选一个”，颜色换成蓝色，本轮不重复。');assert.equal(r.settings.button,'帮我选一个');assert.equal(r.settings.noRepeat,true);assert.equal(r.settings.color,'#347a9c');assert.deepEqual(s,before);
 assert(wheelRevision(s,'颜色换成蓝色，再加联网排行榜。').error);assert.equal(wheelRevision(r.settings,'恢复每次独立抽取。').settings.noRepeat,false);
});
test('所有扇区、不同转动圈数下，固定指针的选项与结果保持一致',()=>{
 for(let turns=0;turns<15;turns++)for(let i=0;i<6;i++){const start=turns*360+37,next=wheelRotation(start,i);assert(next>start+1700);assert.equal(wheelIndex(next),i);}
});
test('恢复备份检查全历史；下载程序不带外部请求或可注入的脚本',()=>{
 let m=initialClassroom('earth-13');m=pushVersion(m,{id:'v',settings:m.settings,source:'local-demo',request:'做转盘'},'v');assert(validClassroomBackup(m,'earth-13'));
 const bad=structuredClone(m);bad.history[0].settings.color='red; background:url(https://example.com)';assert(!validClassroomBackup(bad,'earth-13'));assert(!validClassroomBackup(m,'earth-01'));
 const html=wheelDocument({...m.settings,title:'</title><script>alert(1)</script>',items:['</script>','乙','丙','丁','戊','己']});assert(!html.includes('<script>alert'));assert(html.includes('connect-src'));assert(html.includes('getRandomValues'));assert(html.includes('本轮不重复'));
});
