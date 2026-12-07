import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {lessonById} from '../dist/course-data.js';
import {imageSpecs,initialImage,imageSlotPrompt} from '../dist/project-studio-model.js';
import {sampleImageModel,imageChoiceProblem} from '../dist/earth-classroom-model.js';
import {imagePiece} from '../dist/image-studio.js';
import {imageDemo} from '../dist/image-demo.js';
import {imageView} from '../dist/project-media.js';
import {nextLessonByNumber} from '../dist/next-course-data.js';
import {sourceLesson} from '../dist/next-course-view.js';
const lesson=n=>lessonById('earth-'+String(n).padStart(2,'0'));
const sample=n=>sampleImageModel(lesson(n),initialImage(lesson(n)));

test('裁图精确裁切原图区域，缩放留白中不能露出相邻素材',()=>{
 const crop={src:'./assets/brand/lesson-spring-scenes-v2.png',rect:[8,520,752,496],size:[1536,1024]},a=imageView(crop,'昨夜'),b=imageView(crop,'另一个位置');const id=a.match(/<clipPath id="([^"]+)"/)[1];assert(a.includes('<rect x="8" y="520" width="752" height="496"/>'));assert(a.includes('clip-path="url(#'+id+')"'));assert(!b.includes('id="'+id+'"'));assert(a.includes('viewBox="8 520 752 496"'));
});

test('春晓四张独立画面裁图不重叠且都在新素材板内',()=>{
 const samples=imageSpecs[8].samples;assert.equal(samples.length,4);assert(samples.every(i=>i.src.endsWith('lesson-spring-scenes-v2.png')));
 for(const i of samples){assert(existsSync(new URL('../dist/'+i.src.slice(2),import.meta.url)));const [x,y,w,h]=i.rect;assert(x>=0&&y>=0&&x+w<=1536&&y+h<=1024);assert(w>=700&&h>=480);}
 for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){const r=samples[a].rect,s=samples[b].rect;assert(r[0]+r[2]<=s[0]||s[0]+s[2]<=r[0]||r[1]+r[3]<=s[1]||s[1]+s[3]<=r[1]);}
 const html=imageDemo(lesson(8));for(const line of ['春眠不觉晓','春日醒来','回忆昨夜','data-id-next','data-id-page-choice'])assert(html.includes(line));
});

test('固定样图不能冒充修改后的发明、角色和工具，自己的图片不受样图限制',()=>{
 for(const [n,key,value]of [[5,'right','长城'],[6,'facility','海底电梯'],[8,'character','红衣小诗人'],[9,'body','蓝色方块机器人'],[10,'tool2','传送门'],[11,'base','沙漠'],[12,'style','像素画']]){const m=sample(n);assert.equal(imageChoiceProblem(lesson(n),m),'');m.values[key]=value;assert(imageChoiceProblem(lesson(n),m));m.slots.forEach(s=>s.image={ref:{id:'my-image'},source:'manual'});assert.equal(imageChoiceProblem(lesson(n),m),'');}
 const m=sample(6);m.values.purpose='下雨时也能方便出行';assert.equal(imageChoiceProblem(lesson(6),m),'');
});

test('海报实际叠放三层并保留独立文字，换标题位置不改学生素材',()=>{
 const m=sample(11),before=structuredClone(m),top=imagePiece(lesson(11),m);assert(top.includes('poster-background'));assert(top.includes('poster-character'));assert(top.includes('poster-monster'));assert(!top.includes('守住森林里的森林基地'));m.titlePosition='bottom';const bottom=imagePiece(lesson(11),m);assert(bottom.includes('title-bottom'));assert.deepEqual(m.slots,before.slots);assert.notEqual(top,bottom);m.title='<script>alert(1)</script>';assert(!imagePiece(lesson(11),m).includes('<script>alert(1)</script>'));
});

test('背包成品三格可独立展开，参考演示不改变学生草稿',()=>{
 const m=sample(10),before=structuredClone(m),html=imagePiece(lesson(10),m);assert.equal([...html.matchAll(/<details>/g)].length,3);for(const name of ['折叠小伞','口袋图书馆','纸屑回收盒'])assert(html.includes(name));
 for(let n=5;n<=12;n++){const model=initialImage(lesson(n)),snapshot=structuredClone(model),demo=imageDemo(lesson(n),model);assert(demo.includes('课堂成品示例'));assert(!demo.includes('undefined'));assert.deepEqual(model,snapshot);}assert.deepEqual(m,before);
});

test('新素材升级只换当前参考画面，不改历史版本和上传原图',()=>{
 const l=lesson(8),m=sample(8);m.schema=1;m.lessonId=l.id;m.versions=[{id:'old',slots:structuredClone(m.slots)}];m.slots[0].image={src:'./assets/brand/course-05-08.webp',rect:[0,0,380,252],source:'sample'};m.slots[1].image={ref:{id:'mine',name:'自己的图.png'},source:'manual'};m.checked=[0,1,2];const before=structuredClone(m),next=initialImage(l,{imageStudio:m});assert.equal(next.slots[0].image.src,imageSpecs[8].samples[0].src);assert.equal(next.slots[1].image.ref.id,'mine');assert.deepEqual(next.versions,before.versions);assert.deepEqual(m,before);assert.deepEqual(next.checked,[]);
});

test('第12课默认就是节水提醒海报，不再沿用神奇背包模板',()=>{
 const l=nextLessonByNumber(12),old=sourceLesson(l),m=initialImage(old),html=imagePiece(old,m);
 assert.equal(old.globalNumber,112);
 assert(html.includes('invention-poster'));
 assert(html.includes('教室节水提醒牌'));
 assert(html.includes('概念设计'));
 assert(!html.includes('神奇背包'));
 assert(!html.includes('折叠小伞'));
 assert(m.slots.every(s=>s.image?.src?.includes('invention-poster')));
 assert(imageSlotPrompt(old,m,0).includes('节水提醒牌'));
 assert(imageSlotPrompt(old,m,1).includes('正面细节'));
 const changed=structuredClone(m);changed.values.place='教室门口';assert(imageChoiceProblem(old,changed));
 changed.slots.forEach(s=>s.image={ref:{id:'mine'},source:'manual'});assert.equal(imageChoiceProblem(old,changed),'');
});
