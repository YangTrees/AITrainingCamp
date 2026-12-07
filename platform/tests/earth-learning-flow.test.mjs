import test from 'node:test';
import assert from 'node:assert/strict';
import {lessonById} from '../dist/course-data.js';
import {textPrompt} from '../dist/text-studio-model.js';
import {initialEarth,sampleImageModel,imageChoiceIssues,restoreImageReferenceChoices,earthStepProblem,textBuildProblem} from '../dist/earth-classroom-model.js';
import {imageSlotPrompt,currentImageSlotPrompt,imageSnapshot,useImageVersion,poems} from '../dist/project-studio-model.js';
import {renderEarthClassroom} from '../dist/earth-classroom-view.js';

const lesson=n=>lessonById('earth-'+String(n).padStart(2,'0'));
const sample=n=>sampleImageModel(lesson(n),initialEarth(lesson(n)).model);

test('藏头诗展示与选择对应的要求，自由要求不能被冒充成固定示例',()=>{
 const l=lesson(2),{model:m,ui}=initialEarth(l);m.blessing='生日快乐';m.recipient='小月';m.prompt=textPrompt(m);
 const html=renderEarthClassroom(l,m,ui,1);assert(html.includes('data-ec-field="prompt"'));assert(html.includes('送给小月'));assert(html.includes('生、日、快、乐'));assert(html.includes('data-ec-action="copy-prompt"'));assert.equal(textBuildProblem(m),'');
 m.prompt+='还要每句押韵。';assert(textBuildProblem(m));m.blessing='平安喜乐';m.prompt=textPrompt(m);assert(textBuildProblem(m));
});

test('多图作品一次只要求当前一张，人物约束与当前诗句保持一致',()=>{
 const spring=sample(8);const prompts=spring.slots.map((_,i)=>imageSlotPrompt(lesson(8),spring,i));assert.equal(new Set(prompts).size,4);
 prompts.forEach((p,i)=>{assert(p.includes(`第${i+1}格`));assert(p.includes(poems.spring.lines[i]));assert(p.includes(spring.values.character));assert(p.includes('不拼四格'));});
 assert(prompts[2].includes('回忆昨夜'));assert(!prompts[0].includes('这是回忆昨夜'));
 const bag=sample(10),tool=imageSlotPrompt(lesson(10),bag,2);assert(tool.includes(bag.values.tool2));assert(!tool.includes(bag.values.tool1));assert(tool.includes('不画整个背包'));
 const poster=sample(11);assert(imageSlotPrompt(lesson(11),poster,0).includes('不画角色'));assert(imageSlotPrompt(lesson(11),poster,1).includes('透明背景'));
});

test('单图自定义要求随切图及版本切换保留，自动要求随当前选择变化',()=>{
 const l=lesson(8),m=sample(8);m.slotPrompts={1:'小鸟站在窗外的枝头，只画这一幅。'};const snapshot=imageSnapshot(m,'我写的要求','one');
 m.values.character='橙衣小诗人';assert(currentImageSlotPrompt(l,m,0).includes('橙衣小诗人'));assert.equal(currentImageSlotPrompt(l,m,1),m.slotPrompts[1]);
 const next={...snapshot,slotPrompts:{1:'新要求'}};assert.equal(useImageVersion(next,'one').slotPrompts[1],m.slotPrompts[1]);assert.equal(snapshot.versions[0].slotPrompts[1],m.slotPrompts[1]);
});

test('规划时就提示图片错配，恢复参考只改对应选择并保留上传与历史',()=>{
 const l=lesson(5),{model:m,ui}=initialEarth(l);m.values.city='杭州';assert.equal(imageChoiceIssues(l,m).length,0);assert.equal(imageChoiceIssues(l,m,true)[0].changes[0].key,'city');
 const html=renderEarthClassroom(l,m,ui,1);assert(html.includes('杭州'));assert(html.includes('参考图和你的想法不同'));assert(html.includes('data-ec-upload-slot="0"'));assert(html.includes('data-ec-action="reference-values"'));
 const withImages=sample(5);withImages.values.city='杭州';assert(earthStepProblem(l,withImages,ui,2));
 const bag=sample(10);bag.slots[0].image={ref:{id:'own-bag'},source:'external'};bag.slots[1].image={ref:{id:'own-tool'},source:'manual'};bag.values.appearance='紫色背包';bag.values.tool1='折叠翅膀';bag.values.tool2='传送门';bag.slotPrompts={1:'只画一对折叠翅膀',2:'传送门新要求'};
 const preserved=imageSnapshot(bag,'按参考练习前的想法','saved'),before=structuredClone(preserved),restored=restoreImageReferenceChoices(lesson(10),preserved);
 assert.equal(restored.values.appearance,'紫色背包');assert.equal(restored.values.tool1,'折叠翅膀');assert.equal(restored.values.tool2,'口袋图书馆');assert.equal(restored.slotPrompts[1],'只画一对折叠翅膀');assert.equal(restored.slotPrompts[2],undefined);
 assert.deepEqual(restored.slots,preserved.slots);assert.deepEqual(restored.versions,preserved.versions);assert.equal(restored.versions[0].values.tool2,'传送门');assert.deepEqual(preserved,before);
});
