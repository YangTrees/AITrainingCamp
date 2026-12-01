import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {nextLessons} from '../dist/next-course-data.js';
import {explorationLessons,explorationMarkup,explorationScene,explorationWaterDays} from '../dist/next-exploration.js';
import {lessonStories,storyPage,storyNarration} from '../dist/next-storybook.js';

test('32课先呈现一页原理绘本，三页可翻看，动手试一试区块默认展开',async()=>{
 assert.equal(Object.keys(explorationLessons).length,32);
 for(const l of nextLessons){
  const item=explorationLessons[l.globalNumber],html=explorationMarkup(l,{});
  assert.ok(item.reply.length>30&&item.takeaway.length>10);
  assert.equal((html.match(/data-exploration-frame=/g)||[]).length,3);
  assert.equal((html.match(/data-project-zoom/g)||[]).length,4);
  assert.equal((html.match(/data-story-page="/g)||[]).length,3);
  assert.equal((html.match(/data-story-page-content=/g)||[]).length,1);
  assert.match(html,/<section class="sb-lab" data-next-lab/);
  assert.match(html,/动手试一试 · 必做/);
  assert.ok(!html.includes('换个例子试一试'),'旧折叠标题已替换');
  assert.ok(!html.includes('<details class="sb-more"'),'不再默认折叠');
  assert.ok((html.match(/data-next-concept="/g)||[]).length>=2,'每课至少两种可比较的情况');
  for(const goal of lessonStories[l.globalNumber].goals)assert.ok(html.includes(goal));
  assert.ok(!html.includes(l.narration),'首环节不再夹带原来的长篇讲稿');
 }
 for(const file of ['tuantuan.webp','diandian.webp'])assert.ok((await readFile(new URL('../dist/assets/brand/'+file,import.meta.url))).length>500);
});

test('32组绘本使用实际插画，三页各讲一件事，朗读和页面同源',async()=>{
 const assets=JSON.parse(await readFile(new URL('../dist/assets/brand/exploration-book/manifest.json',import.meta.url),'utf8'));
 assert.equal(Object.keys(lessonStories).length,32);
 const images=new Set();
 for(const l of nextLessons){const x=lessonStories[l.globalNumber],n=l.globalNumber;images.add(x.image);
  assert.equal(x.pages.length,3);assert.equal(x.goals.length,3);
  assert.equal(new Set(x.pages.map(p=>p.title)).size,3);
  for(let i=0;i<3;i++){const p=x.pages[i],html=storyPage(n,i);assert.ok(p.question.length<=35&&p.reply.length<=75,'对白过长：'+n);assert.ok(html.includes(p.question)&&html.includes(p.reply));assert.ok(storyNarration(l).includes(p.reply));assert.match(html,/data-project-zoom/);}
  assert.ok((await readFile(new URL('../dist/'+x.image.slice(2),import.meta.url))).length>10000);
  assert.equal(assets[n].src,x.image);assert.ok(Math.abs(assets[n].width/assets[n].height-3)<.01,'插画必须是三格横排，不能拉伸：'+n);
 }
 assert.equal(images.size,32);assert.equal(storyPage(1,99),storyPage(1,0));assert.throws(()=>storyPage(33));
 assert.match(storyNarration(nextLessons[0]),/训练|规律/);assert.match(storyNarration(nextLessons[0]),/一小段/);
 assert.match(storyNarration(nextLessons[1]),/通知|消息/);assert.match(storyNarration(nextLessons[1]),/编出来/);
});

test('图解情境不混课；比较选项改变具体画面，无效选项回到首项',()=>{
 assert.match(explorationScene(13,0),/我的转盘要求/);assert.doesNotMatch(explorationScene(13,0),/写一首诗/);
 assert.match(explorationScene(26,0),/发现/);assert.doesNotMatch(explorationScene(26,0),/醒来|听鸟|昨夜/);
 assert.match(explorationScene(1,1),/新的一天在招手/);assert.doesNotMatch(explorationScene(1,0),/新的一天在招手/);
 assert.match(explorationScene(27,1),/物件的位置随动作改变/);assert.match(explorationScene(27,0),/瓶子还在地上/);
 assert.notEqual(explorationScene(4,0),explorationScene(4,1));assert.notEqual(explorationScene(14,0),explorationScene(14,1));
 assert.deepEqual(explorationWaterDays.map(r=>r.value),[0,null,12]);assert.match(explorationScene(5,0),/班费 100 元够吗/);assert.match(explorationScene(5,0),/彩笔 6 元\/盒/);assert.match(explorationScene(5,1),/先算：一共做几张？/);assert.doesNotMatch(explorationScene(5,0),/先算：一共做几张？/);
 assert.equal(explorationScene(1,999),explorationScene(1,0));assert.throws(()=>explorationScene(33));
});
