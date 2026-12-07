import test from 'node:test';
import assert from 'node:assert/strict';
import {freshState,writeState,readState,patchDraft,saveArtifact} from '../dist/state.js';
import {lessonById} from '../dist/course-data.js';

test('课堂成品与外部作品都能完成课程，课堂材料不会记成实时AI成果',()=>{
 const priorWindow=globalThis.window,priorStorage=globalThis.localStorage;
 const values=new Map();globalThis.window={dispatchEvent(){}};globalThis.localStorage={getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v)};
 try{
  writeState(freshState());const l=lessonById('mars-25');
  patchDraft(l.id,{recordKind:'classroom',files:[{id:'story',name:'剧本.html'}]});
  const saved=saveArtifact(l,'我的四段故事',[0,1,2]).artifact;
  assert.equal(readState().progress[l.id].status,'completed');
  assert.equal(readState().progress[l.id].completionMode,'classroom-practice');
  assert.equal(saved.provenance,'teaching-sample/local-interaction');
  writeState(freshState());patchDraft(l.id,{recordKind:'classroom',files:[]});saveArtifact(l,'只有计划',[0,1,2]);assert.equal(readState().progress[l.id],undefined);
  patchDraft(l.id,{recordKind:'classroom',files:[{id:'story'}]});saveArtifact(l,'还没检查完',[0]);assert.equal(readState().progress[l.id],undefined);
  patchDraft(l.id,{recordKind:'practice'});saveArtifact(l,'先留记录',[0,1,2]);assert.equal(readState().progress[l.id],undefined);
 }finally{globalThis.window=priorWindow;globalThis.localStorage=priorStorage;}
});
