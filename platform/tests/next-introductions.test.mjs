import test from 'node:test';
import assert from 'node:assert/strict';
import {nextLessons} from '../dist/next-course-data.js';
import {lessonIntroductions,lessonEntry} from '../dist/next-introductions.js';
import {renderNextLesson,nextURL} from '../dist/next-course-view.js';
import {renderHome} from '../dist/home-view.js';
import {tracks} from '../dist/course-data.js';
import {escapeHtml} from '../dist/state.js';
import {nextTeacherPage} from '../dist/next-teacher.js';

test('故事开场前置于原理；原理、实践和结果旧地址仍对应原内容',()=>{
 assert.equal(Object.keys(lessonIntroductions).length,32);
 assert.equal(new Set(Object.values(lessonIntroductions).map(x=>x.background)).size,32);
 for(const l of nextLessons){const x=lessonIntroductions[l.globalNumber],draft={nextModel:{schema:1,lessonId:l.id,title:'保留我的作品',text:'原稿',checks:[0]}},before=JSON.stringify(draft),html=renderNextLesson(l,-1,draft);
  assert.deepEqual(l.introduction,x);assert.equal(l.entryRoute,lessonEntry(l));
  assert.ok(x.background.length>35&&x.background.length<110);
  assert.ok(html.includes(x.background)&&html.includes(x.mission));
  assert.equal((html.match(/aria-current="step"/g)||[]).length,l.projectId?2:1);
  assert.match(html,/01 \/ 06/);assert.match(html,/本课六环节学习路线/);
  assert.ok(html.includes(nextURL(l,0)));assert.ok(!html.includes('data-story-stage'));assert.ok(!html.includes('data-next-workbench'));
  const concept=renderNextLesson(l,0,draft);assert.match(concept,/02 \/ 06/);assert.match(concept,/data-story-stage/);assert.ok(concept.includes(lessonEntry(l)));
  assert.match(renderNextLesson(l,3,draft),/05 \/ 06/);assert.match(renderNextLesson(l,3,draft),/data-next-workbench/);
  assert.match(renderNextLesson(l,4,draft),/06 \/ 06/);assert.match(renderNextLesson(l,4,draft),/data-next-save-form/);
  assert.equal(JSON.stringify(draft),before,'看开场不能修改草稿');
  assert.ok(nextTeacherPage(l.id).includes(x.background));
 }
});

test('首页课程卡、学期路线和开始入口都先到故事开场',()=>{
 for(const track of ['low','high']){const course=nextLessons.filter(l=>l.track===track),html=renderHome({progress:{}},tracks[track],course,0,course[0],tracks,{},escapeHtml);
  for(const l of course)assert.ok(html.includes('href="'+lessonEntry(l)+'"'));
  assert.ok(!html.includes('/m/0'),'首页不再绕过开场直接进入原理');
 }
});
