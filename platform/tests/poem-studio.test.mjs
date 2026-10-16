import test from 'node:test';
import assert from 'node:assert/strict';
import {initialPoem,poemThemes,addPoemVersion,applyQuotedRevision,validatePoem,selectedPoem} from '../dist/poem-studio-model.js';

test('换句保留其他三行与旧版本，来源仍标为课堂样例',()=>{
 const m=addPoemVersion(initialPoem(),{lines:[...poemThemes[0].lines],theme:'morning',source:'sample',label:'第一版'},'a');
 const revised=applyQuotedRevision(selectedPoem(m),'第二行改成“书包陪我看小鸟”，其他三行保持原样。');
 assert.deepEqual(revised.lines,[poemThemes[0].lines[0],'书包陪我看小鸟',...poemThemes[0].lines.slice(2)]);
 assert.equal(revised.source,'sample-edited');
 const next=addPoemVersion(m,revised,'b');assert.equal(next.versions.length,2);assert.equal(m.versions.length,1);assert.equal(m.versions[0].lines[1],poemThemes[0].lines[1]);
});
test('自由续写、空行与无变化请求不伪装为完成',()=>{
 const v={lines:poemThemes[0].lines,source:'sample'};
 for(const r of ['帮我重新写一首诗','第五行改成“你好”，其他三行保持原样。','第三行改成“ ”，其他三行保持原样。','第三行改成“铃声叫醒小操场”，其他三行保持原样。'])assert.ok(applyQuotedRevision(v,r).error);
 assert.ok(validatePoem('一\n二\n三'));assert.ok(validatePoem('一\n\n三\n四'));assert.equal(validatePoem('一\r\n二\r\n三\r\n四'),'');
});
test('带入旧诗稿时不覆盖旧草稿，也不猜测来源',()=>{
 const old={prompt:'我自己写的要求',templateDesign:{title:'旧诗卡',author:'小星',text:['一\n二\n三\n四']}};const before=structuredClone(old),m=initialPoem(old);
 assert.deepEqual(old,before);assert.equal(m.title,'旧诗卡');assert.equal(selectedPoem(m).source,'legacy');assert.equal(m.prompt,'我自己写的要求');
});
