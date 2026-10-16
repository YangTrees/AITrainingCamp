import {readFile,writeFile} from 'node:fs/promises';
import {buildAnnualCatalog,annualSections} from './annual-v10.mjs';

const baseline=JSON.parse(await readFile(new URL('../content/annual-curriculum-v9-base.json',import.meta.url),'utf8'));
const catalog=buildAnnualCatalog(baseline);
if(Object.keys(catalog).length!==32)throw Error('全年课程必须为32课');
await writeFile(new URL('../content/annual-curriculum.json',import.meta.url),JSON.stringify(catalog,null,2));
await writeFile(new URL('../dist/ai-use-courses.js',import.meta.url),`// Generated from content/annual-curriculum-v9-base.json and scripts/annual-v10.mjs.\nexport const aiUsePages=['课程目标','参考示例','操作引导','实践动手','结果呈现'];\nexport const aiUseCourses=${JSON.stringify(catalog,null,2)};\n`);
const lines=['# 学校一学年32课：从校园文字到互动作品','','修订日期：2026-10-14。地球班第01–16课，火星班第17–32课。课程让孩子用提示词完成作品、打开结果试玩或播放、说出要改的地方；不要求掌握代码语法。真实AI入口选定后接入，现有预览为注明来源的课堂示例。','','## 全年安排','','| 课次 | 板块 | 连续任务 |','| --- | --- | --- |',...annualSections.map(s=>`| ${String(s.start).padStart(2,'0')}–${String(s.end).padStart(2,'0')} | ${s.name} | ${s.goal} |`),'','## 每节课做什么','','同一作品的项目课按先后顺序推进；单独的小游戏课各自从要求到试玩、保存都能独立完成。',''];
for(const c of Object.values(catalog)){
 lines.push(`### 第${String(c.globalNumber).padStart(2,'0')}课｜${c.title}`,'',`板块：${c.group}　｜　成果：${c.outcome}`,'',`**这节做什么：**${c.task}`,'','**课程目标：**',...c.skills.map((x,i)=>`${i+1}. ${x}`),'',`**课堂示例：**${c.example}。${c.result}`,'',`**孩子动手：**${c.guide.join(' → ')}`,'',`**作品要看：**${c.checks.join('；')}。`,'',`**标准提示词：**${c.prompt}`,'',`**如果不合适，接着说：**${c.follow}`,'');
}
await writeFile(new URL('../content/10-学校一学年32课项目制课程大纲.md',import.meta.url),lines.join('\n'));
console.log('Prepared 32 annual courses: 4 text, 8 image, 4 independent games, 4 game-project, 8 video, 2 recognition, 2 capstone.');
