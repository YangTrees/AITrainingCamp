import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {lessonById} from '../dist/course-data.js';
import {carryProjectTemplate,specFor} from '../dist/work-template.js';
import {initialForestNotes,forestPlanDocument} from '../dist/forest-project-plan.js';
import {buildAnnualCatalog} from '../scripts/annual-v10.mjs';
import {createAdventure} from '../dist/adventure-engine.js';

test('剧本进入分镜只填未修改的格子，不覆盖学生图稿或手写内容',()=>{
 const l=lessonById('mars-26'),s=specFor(l),current={schema:3,title:'自己的分镜',text:[...s.defaults],files:{2:{id:'own-art'}},sources:{2:'自己画的'}},prior={schema:3,title:'河边的早晨',labels:['发现','求助','清理','结果'],text:['我的第一段','我写的第二段','我的清理动作','我写的结尾'],files:{},sources:{}};current.text[3]='我已改过第二幅分镜';const before=structuredClone(current),copy=structuredClone(prior),result=carryProjectTemplate(l,current,prior);
 assert.equal(result.text[2],'我的第一段');assert.equal(result.text[3],before.text[3]);assert.equal(result.text[5],'我写的结尾');assert.deepEqual(result.files,before.files);assert.equal(result.sources[2],'自己画的');assert.deepEqual(current,before);assert.deepEqual(prior,copy);assert.equal(result.projectReference.title,prior.title);
});
test('视频课带入六格分镜原图与旁白，现有视频和字幕不被替换',()=>{
 const l=lessonById('mars-27'),s=specFor(l),current={schema:3,text:[...s.defaults],files:{0:{id:'my-video'}},sources:{0:'自己的视频'}},prior={schema:3,title:'我的六格分镜',labels:['角色','场景','一','二','三','四'],text:['我的角色','我的河岸','动作：看瓶子\n旁白：河边怎么有瓶子？','动作：招手\n旁白：一起来帮忙。','动作：捡起并分类\n旁白：放进可回收物箱。','动作：挥手\n旁白：小河干净了。'],files:{0:{id:'roles'},4:{id:'my-shot-three'}},sources:{}};current.text[1]='我已经改好的字幕';const before=structuredClone(current),result=carryProjectTemplate(l,current,prior);
 assert.equal(result.text[0],'河边怎么有瓶子？');assert.equal(result.text[1],before.text[1]);assert.equal(result.projectReference.files[4].id,'my-shot-three');assert.deepEqual(result.files,before.files);assert.deepEqual(current,before);
});
test('森林连续项目保留前课设计与本课修改，下载设计卡安全显示文字',()=>{
 const previous={17:['收星','箭头','星门'],18:['旧内容']},current={18:['我的团团','我的小飞鸟','我选团团']},notes=initialForestNotes(previous,current);assert.deepEqual(notes[17],previous[17]);assert.deepEqual(notes[18],current[18]);notes[17][0]='修改后的';assert.equal(previous[17][0],'收星');const html=forestPlanDocument({title:'<script>不能执行</script>',projectNotes:{17:['目标','</dd><script>alert(1)</script>','结束']}});assert(!html.includes('<script>'));assert(html.includes('&lt;script&gt;'));assert(html.includes('玩法卡'));
});
test('课程生成源保留两位主角实际属性、大王胜利条件和四镜头结尾',async()=>{
 const catalog=buildAnnualCatalog(JSON.parse(await readFile(new URL('../content/annual-curriculum-v9-base.json',import.meta.url),'utf8'))),role=catalog['mars-18'],final=catalog['mars-20'],film=catalog['mars-27'];assert.match(role.prompt,/小飞鸟四颗心、移动更快/);const game=createAdventure('forestRoles',{role:'小飞鸟'});game.start();assert.equal(game.state.hearts,4);assert.match(final.prompt,/击败大王后，走到星门才获胜/);assert.match(film.prompt,/干净河岸/);assert.match(film.prompt,/8秒/);assert(!film.skills.join('').includes('发现、求助、捡起、分类'));
 for(const n of [17,18,19,20,27]){const current=lessonById('mars-'+n);assert.equal(current.task,catalog['mars-'+n].task);assert.deepEqual(current.skills,catalog['mars-'+n].skills);}
});
