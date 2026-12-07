import {writeFile} from 'node:fs/promises';
import {nextLessons,nextPhases} from '../dist/next-course-data.js';
import {lessonIntroductions,learningSteps,lessonEntry} from '../dist/next-introductions.js';
const doc=`# 故事开场：32课课程引入设计

日期：2026-10-27。

每课先用一段具体故事说明为什么要做这个作品，再进入AI原理讲解。开场是独立页面，使用本课已有封面插画、团团和点点的短对白、一句清楚的任务；不增加必须填写的表单。

课程顺序：${learningSteps(nextPhases).map(x=>x.title).join(' → ')}。

首页课程卡、学期路线、连续项目入口与教师入口先到故事开场；旧原理与实践链接保留。开场页不修改草稿或完成状态。手机六步导航为两行三列，插画保持原图比例，支持点击放大。

## 逐课开场

`+nextLessons.map(l=>{const x=lessonIntroductions[l.globalNumber];return `### 第${String(l.globalNumber).padStart(2,'0')}课 · ${l.title}

**${x.title}**

${x.background}

团团：“${x.tuantuan}”

点点：“${x.diandian}”

本课任务：${x.mission}

页面入口：${lessonEntry(l)}
`;}).join('\n');
await writeFile(new URL('../content/20-故事开场逐课设计.md',import.meta.url),doc);
await writeFile(new URL('../../开发设计/41-故事开场逐课设计.md',import.meta.url),doc);
console.log('32课故事开场设计文档已同步。');
