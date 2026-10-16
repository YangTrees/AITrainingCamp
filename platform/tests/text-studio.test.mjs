import {test} from 'node:test';
import assert from 'node:assert/strict';
import {initialText,blessings,notices,currentText,acrosticCheck,withVersion,noticeVersion,invitationVersion,textProblem,latestNotice,textPrompt} from '../dist/text-studio-model.js';
import {applyQuotedRevision} from '../dist/poem-studio-model.js';
const empty={artifacts:[]};

test('藏头诗检查每行首字，修改保留旧版，任意要求不会冒充生成',()=>{
 let m=initialText('earth-02',{},empty);const b=blessings[0];m=withVersion(m,{kind:'acrostic',lines:b.lines,blessing:b.words,source:'sample'},'one');
 assert.equal(textProblem(m),'');const r=applyQuotedRevision(currentText(m),'第二行改成“我在操场跑一跑”，其他三行保持原样。');m=withVersion(m,{...currentText(m),...r},'two');
 assert.equal(acrosticCheck(r.lines,b.words)[1].ok,false);assert.match(textProblem(m),/首字不对/);assert.equal(m.versions[0].lines[1],b.lines[1]);
 assert.match(applyQuotedRevision(currentText(m),'重新写一首诗').error,/只能按指定格式/);
});

test('重点卡必须删去原文没有的消息，保留三条事实',()=>{
 let m=initialText('earth-03',{},empty);m=withVersion(m,noticeVersion(notices[1]),'one');assert.match(textProblem(m),/原通知没说/);
 m.versions[0].facts.forEach(f=>{if(['gift','signup'].includes(f.key))f.keep=false;});assert.equal(textProblem(m),'');
 m.versions[0].facts[0].keep=false;assert.match(textProblem(m),/都要保留/);
});

test('邀请使用已保存重点卡的独立快照，三个语气保留事实',()=>{
 const n=initialText('earth-03',{},empty),m=withVersion(n,noticeVersion(notices[1]),'notice');
 const state={artifacts:[{id:'saved',lessonId:'earth-03',title:'读书重点',textStudio:m}]};
 const invite=initialText('earth-04',{},state);assert.equal(invite.context.event,'好书分享会');assert.match(invite.title,/好书分享会/);assert.equal(latestNotice(state).artifactId,'saved');
 const outputs=[];for(const tone of ['亲切','活泼','简洁']){let out=withVersion({...invite,tone,recipient:'小月'},invitationVersion({...invite,tone,recipient:'小月'}),tone);assert.match(textProblem(out),/三项勾上/);out.checked=['time','place','items'];assert.equal(textProblem(out),'');outputs.push(currentText(out).body);}
 assert.equal(new Set(outputs).size,3);m.versions[0].context.time='错的日期';assert.equal(invite.context.time,notices[1].time);assert.match(textPrompt(invite),/11月3日15:00/);
});

test('旧文字草稿保留可读，已有文本草稿恢复为独立副本',()=>{
 const m=initialText('earth-02',{templateDesign:{text:['旧诗稿','另一段']}},empty);assert.equal(m.legacyText,'旧诗稿\n\n另一段');
 const restored=initialText('earth-02',{textStudio:m,prompt:'自己的要求'},empty);assert.equal(restored.prompt,'自己的要求');restored.context.time='later';assert.notEqual(restored.context.time,m.context.time);
});
