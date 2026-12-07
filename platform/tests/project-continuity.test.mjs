import test from 'node:test';
import assert from 'node:assert/strict';
import {changeState} from '../dist/state.js';
import {initialNextModel} from '../dist/next-course-view.js';
import {nextLessonByNumber} from '../dist/next-course-data.js';
import {annualProgramSource} from '../dist/annual-programs.js';

const priorWindow=globalThis.window,priorStorage=globalThis.localStorage,values=new Map();
globalThis.window={dispatchEvent(){}};
globalThis.localStorage={getItem:k=>values.get(k)||null,setItem:(k,v)=>values.set(k,v)};

test('第17课保存的AI程序和角色图会带进第19、20课',()=>{
 const hero='data:image/png;base64,HERO',bird='data:image/png;base64,BIRD';
 changeState(s=>{s.projects={'forest-project':{programTitle:'守住森林基地',programHtml:'<html><body>我的程序</body></html>',roles:{hero,bird},localProgram:{title:'守住森林基地',scene:'月光森林'}}};});
 for(const n of [19,20]){
  const l=nextLessonByNumber(n),m=initialNextModel(l);
  assert.equal(m.ai.programHtml,'<html><body>我的程序</body></html>');
  assert.equal(m.ai.fromProject,true);
  assert.equal(m.projectRoles.hero,hero);
  assert.equal(m.projectRoles.bird,bird);
  assert.equal(m.localProgram.title,'守住森林基地');
  assert.equal(m.projectCarry.inherited,true);
 }
});

test('课堂游戏导出保留角色图数据地址，画布实际绘制自定义角色',()=>{
 const hero='data:image/png;base64,HERO',html=annualProgramSource('forestScene',{title:'守住森林基地',heroArt:hero,birdArt:'data:image/png;base64,BIRD'});
 assert(html.includes('heroArt'));
 assert(html.includes('data:image/png;base64,HERO'));
 assert(html.includes('ctx.drawImage(art'));
});

test.after(()=>{globalThis.window=priorWindow;globalThis.localStorage=priorStorage;});
