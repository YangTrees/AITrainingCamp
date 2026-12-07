import {writeFile} from 'node:fs/promises';
import {nextLessons} from '../dist/next-course-data.js';
import {lessonStories} from '../dist/next-storybook.js';
import {lessonKnowledge} from '../dist/next-knowledge.js';
const intro=`# 32课背景知识点与原理图\n\n日期：2026-10-27。\n\n位置：故事开场之后，AI探索站最前面。每课先显示一个概念名、一小段背景解释、一张带图标和箭头的过程图，再看原有双IP三页绘本。课程仍为六环节，不改已有路由、草稿和完成规则。\n\n图解用原生SVG图标与网页文字组成。桌面横排、手机竖排，字号不随整张图缩小，箭头随排布改变方向。点点在知识卡标题旁讲解，原绘本插画保留。\n\n重点区分：训练与使用、听写与配音、AI生成程序与程序运行。第4课说明本地分类；第21课说明检索不等于重训；第29课保留不确定判断。没有真实模型调用时不展示为实时推理。\n\n科学表述依据：[Google语言模型入门](https://developers.google.com/machine-learning/crash-course/llm)、[Hugging Face扩散模型课程](https://huggingface.co/learn/diffusion-course/en/unit3/1)。学生页使用简化过程，不要求掌握算法或写代码。\n\n`;
const body=nextLessons.map(l=>{const x=lessonKnowledge[l.globalNumber],s=lessonStories[l.globalNumber];return `## 第${String(l.globalNumber).padStart(2,'0')}课 · ${l.title}\n\n知识点：${s.term}\n\n${x.explanation}\n\n原理图：${x.title}\n\n${x.lanes.map(lane=>`**${lane.label}**\n\n${lane.steps.map(step=>`${step.title}（${step.detail}）`).join(' → ')}`).join('\n\n')}\n\n注意：${x.caution}\n`;}).join('\n');
for(const path of ['../content/22-32课背景知识点与原理图.md','../../开发设计/43-32课背景知识点与原理图.md'])await writeFile(new URL(path,import.meta.url),intro+body);
console.log('32课背景知识与原理图设计已同步。');
