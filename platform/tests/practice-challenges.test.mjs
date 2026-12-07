import test from 'node:test';
import assert from 'node:assert/strict';
import {nextLessons} from '../dist/next-course-data.js';
import {renderNextLesson} from '../dist/next-course-view.js';
import {buildAIContext,bailianMarkup} from '../dist/bailian-client.js';
import {practiceChallenges,noticeChallengeSource,practiceRequest} from '../dist/practice-challenges.js';
import {noticeSource,paperExamples} from '../dist/next-practice-model.js';

test('通知示例先展示原通知，动手题换成长材料，真实AI使用当前题目',()=>{
 const l=nextLessons[1],html=renderNextLesson(l,3);
 assert.ok(html.indexOf(noticeSource)<html.indexOf(paperExamples[2].text));
 assert.ok(noticeChallengeSource.length>700);
 assert.match(noticeChallengeSource,/作废/);assert.match(noticeChallengeSource,/小讲解员/);
 assert.match(html,/data-next-field="practiceSource"/);
 assert.match(bailianMarkup(l,{}, {staticOnly:false}),/普通参观同学/);
 assert.equal(practiceRequest(l,'只整理我新写的运动会通知','示例要求'),'只整理我新写的运动会通知');
 assert.match(practiceRequest(l,'根据原通知，找出科技展的日期和时间、地点、要带的东西。每项都附上对应的原句。原文没有提到的事情，请不要补充。','示例要求'),/普通参观同学/);
 const context=buildAIContext(l,{practiceSource:'新原文：12月1日操场集合，雨天改到礼堂。'},{});
 assert.match(context,/12月1日操场集合/);assert.doesNotMatch(context,/10月30日|11月14日/);
});

test('招领启事写成可张贴的正文，各课有具体动手挑战',()=>{
 assert.match(paperExamples[3].text,/丢了水杯的同学请找老师认领/);
 assert.doesNotMatch(paperExamples[3].text,/看见的：|不确定的：|内部物品|核实/);
 for(const l of nextLessons){assert.ok(practiceChallenges[l.globalNumber]);assert.match(renderNextLesson(l,3),/data-practice-challenge/);}
});
