import {writeFile,mkdir} from 'node:fs/promises';
import {nextLessons} from '../dist/next-course-data.js';
import {lessonStories} from '../dist/next-storybook.js';
const heading=`# AI探索站：基础原理绘本教学设计

日期：2026-10-27。覆盖32课。先通过“故事开场”了解背景和本课任务，再进入AI探索站的原理绘本、参考示例、操作和实践。

## 讲述方式

每课一本三页小绘本，一页只呈现一幅画和一问一答。团团从孩子的疑问出发，点点用日常语言解释。用“上一页／下一页”和三个页签翻看，支持放大图片。

文字AI先讲训练时见过许多文字、学到规律，再根据前文逐小段生成。不能把它讲成实时查书、整段照抄，或“说得清楚就一定不会错”。图片、声音、程序、视频分别讲清各自过程，避免把所有工具都叫作同一个模型。

先显示“本课知识点”：概念名、一小段背景解释和原理图，再翻看三页IP绘本。原来的对照实验收在“换个例子试一试”中。已展示的概念不再重复折叠；朗读包括知识讲解、原理图和绘本对白。教师原教案、实践工具、作品和进度保留。知识图解逐课设计见content/22-32课背景知识点与原理图.md。

## 插画和实现

- 插画使用内置 ImageGen 生成，沿用团团与点点角色参考；每课三格连续故事，共32组、96个画面。原生SVG只负责显示图片中的一格，不再用几何图代替绘本画。
- 图中文字由网页排版，插画本身不承担专业标签。图外对白可选择、可朗读。
- 三格按原图位置显示，保持相同宽高比例，翻页时切换画面和对白，手机上图片在前、对白在后。
- 主数据：dist/next-storybook.js；样式：dist/next-storybook.css；插画：dist/assets/brand/exploration-book/lesson-NN.webp。
- 原图保存在项目output/AI原理绘本/原图；格式转换脚本仅转换WebP，不改变画面内容。

## 科学表述核对

参考：[Hugging Face：语言模型如何工作](https://huggingface.co/learn/llm-course/en/chapter1/4)、[Google：大语言模型](https://developers.google.com/machine-learning/crash-course/llm/transformers)。两处资料均说明语言模型通过训练学习文字规律，再预测后续词元；学生页用“一小段文字”解释词元，不要求记术语。LLM不是“每次回答时重读书本”的角色拟人化演示。

本平台暂未接入真实模型。绘本是教学材料，本地工具和课堂预设继续如实标记。

## 逐课绘本

`;
const body=nextLessons.map(l=>{const x=lessonStories[l.globalNumber];return `### 第${String(l.globalNumber).padStart(2,'0')}课 · ${l.title}

原理问题：${x.title}

${x.pages.map((p,i)=>`第${i+1}页：${p.title}\n\n- 团团：“${p.question}”\n- 点点：“${p.reply}”`).join('\n\n')}

记住：${x.takeaway}

可展开概念：${x.term}。${x.definition}

本课任务：${x.goals.join('；')}。

配图文件：${x.image}。
`;}).join('\n');
const out=heading+body;
await writeFile(new URL('../content/16-AI探索站角色图解设计.md',import.meta.url),out);
await writeFile(new URL('../../开发设计/38-AI探索站角色图解教学设计.md',import.meta.url),out);
await mkdir(new URL('../../output/AI原理绘本/',import.meta.url),{recursive:true});
await writeFile(new URL('../../output/AI原理绘本/对白与配图说明.md',import.meta.url),out);
console.log('32课基础原理绘本、96组对白与设计文档已同步。');
