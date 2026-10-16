import {writeFile} from 'node:fs/promises';
import {lessons} from '../dist/course-data.js';
const lines=['# 学生端｜全年32课逐课教学设计','','内容版本：10.0.0。地球班第1–16课，火星班第17–32课，全部必修。每课五环节：课程目标、参考示例、操作引导、实践动手、结果呈现。第13–16课是四款独立小游戏，第17–20课连做一款森林探险游戏，第25–28课连做一部守护小河短片。孩子用提示词提要求和修改，不要求改代码。真实AI接口待选定，预置材料与动画明确说明来源。',''];
for(const l of lessons){const t=l.teaching;lines.push(t.teacherText,'','#### 本课完整标准提示词','',t.prompt,'',...(t.continuation.length?['#### '+t.continuation[0],'',t.continuation[1],'']:[]),'#### 平台作品检查','',...l.checks.map(x=>'- '+x),'');}
await writeFile(new URL('../../课程设计/04-学生端六模块完整课程脚本.md',import.meta.url),lines.join('\n'));
console.log(`Exported ${lessons.length} updated teaching scripts.`);
