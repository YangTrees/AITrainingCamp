import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {nextLessons} from '../dist/next-course-data.js';
import {lessonStories,storyNarration} from '../dist/next-storybook.js';
import {lessonKnowledge,knowledgeMarkup} from '../dist/next-knowledge.js';
import {renderNextLesson} from '../dist/next-course-view.js';

test('每课在绘本前展示自身知识点、讲解和原理图，课外页面不重复插入',()=>{
 assert.equal(Object.keys(lessonKnowledge).length,32);
 assert.equal(new Set(Object.values(lessonKnowledge).map(x=>x.title)).size,32);
 for(const l of nextLessons){const n=l.globalNumber,x=lessonKnowledge[n],s=lessonStories[n],html=renderNextLesson(l,0);
  assert.ok(x.explanation.length>30&&x.explanation.length<110,'解释篇幅：'+n);
  assert.match(html,new RegExp('data-lesson-knowledge="'+n+'"'));
  assert.ok(html.indexOf('data-lesson-knowledge=')<html.indexOf('data-story-stage'));
  assert.ok(html.includes(s.term)&&html.includes(x.explanation));
  assert.equal((html.match(/data-lesson-knowledge=/g)||[]).length,1);
  for(const lane of x.lanes){assert.equal(lane.steps.length,3);for(const step of lane.steps){assert.ok(html.includes(step.title)&&html.includes(step.detail));assert.ok(storyNarration(l).includes(step.detail));}}
  assert.ok(storyNarration(l).includes(x.explanation));
  assert.doesNotMatch(html,/认识一个名字：/,'已展示的概念不重复藏在另一个入口');
  for(const phase of [-1,1,2,3,4])assert.doesNotMatch(renderNextLesson(l,phase),/data-lesson-knowledge=/);
 }
 assert.throws(()=>knowledgeMarkup(33,lessonStories[1]));
});

test('训练与使用、听写与配音、模型生成与程序运行明确分开',async()=>{
 const first=knowledgeMarkup(1,lessonStories[1]);assert.match(first,/训练时/);assert.match(first,/你使用时/);assert.ok(first.indexOf('训练时')<first.indexOf('你使用时'));
 assert.match(lessonKnowledge[1].explanation,/一小段一小段/);
 assert.match(knowledgeMarkup(4,lessonStories[4]),/没有参加训练/);
 assert.match(knowledgeMarkup(7,lessonStories[7]),/先听写：声音变文字/);assert.match(knowledgeMarkup(7,lessonStories[7]),/再配音：文字变声音/);
 assert.match(knowledgeMarkup(13,lessonStories[13]),/制作时：AI帮忙写程序/);assert.match(knowledgeMarkup(13,lessonStories[13]),/转动时：程序按规则运行/);
 assert.match(lessonKnowledge[21].caution,/不是重新训练/);assert.match(lessonKnowledge[29].caution,/可能判断错/);
 const css=await readFile(new URL('../dist/next-knowledge.css',import.meta.url),'utf8');assert.match(css,/@media\(max-width:700px\)/);assert.match(css,/grid-template-columns:1fr/);
 const index=await readFile(new URL('../dist/index.html',import.meta.url),'utf8');assert.match(index,/next-knowledge.css/);
});
