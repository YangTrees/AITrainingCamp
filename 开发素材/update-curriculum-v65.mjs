import {readFile,writeFile} from 'node:fs/promises';
const root='D:/AI/AITrainingCamp';
const edit=async(name,fn)=>{const path=root+'/'+name;await writeFile(path,fn(await readFile(path,'utf8')));};
const titles={
 'low-00':'用AI写一首校园小诗',
 'low-06':'结课项目：制作我的学习纪念册',
 'high-01':'AI编程：读懂并改造太空贪吃蛇',
 'high-05':'AI编程：给星光采集员写规则和新手模式'
};
const {revisionLessons,courseRevisions}=await import('../platform/dist/curriculum-revision.js');
const prompts={
 'low-00':['帮我写一首关于〔校园的早晨〕的四行小诗，里面要有〔小树、书包、铃声〕。每行不超过12个字，用小朋友平时会说的词，语气轻快。先只给诗，不加解释。','你是我的诗歌写作助手。主题：〔校园的早晨〕。必须出现的三个事物：〔小树、书包、铃声〕。格式：四行，每行不超过12个字，不加标点也可以。使用小朋友平时会说的词，语气〔轻快〕，不要编造我的个人经历，不添加个人信息。先只给诗。我会读一遍、检查格式并自己修改。','保留第1、2、4行，只改第3行。把“〔我不懂的词〕”换成平时会说的词，每行不超过12个字，其他要求不变。'],
 'low-06':['根据我提供的前六课真实作品记录，帮我整理学习纪念册的短介绍。每页写我的选择、一次修改和一个发现，不补写我没做过的事。','你是我的纪念册编辑助手。我会提供前六课的真实作品和记录：校园小诗、家乡冰箱贴、古诗配图、角色表情包、春游折页、课间游戏盒。按封面加六件作品排成七页，每页只介绍一件作品。根据我提供的〔选择〕、〔修改〕、〔发现〕写最多三句短介绍，保留我的说话方式。没有依据的经历不补写；课堂样图注明来源，未完成处写“还在做”。不给我新增游戏或无关任务。只输出书名建议与逐页短介绍，不声称已排版或生成文件。','只把第〔页码〕页的介绍缩短为三句话，保留我选了什么、改了哪里、发现了什么，不增加新的经历。'],
 'high-01':['这是我的贪吃蛇代码：〔粘贴源代码〕。先解释STEP_MS和startGame的作用，再告诉我把300改成700会发生什么。只改这一处，列出测试办法。','你是我的编程助教。我的源代码是〔粘贴当前HTML/JavaScript〕。本次目标：〔把每步300毫秒改成700毫秒〕。先用初学者听得懂的话解释有关变量、函数和条件判断，指出需要改的代码位置，再给出最小修改片段与替换位置，不重写无关代码。保留方向控制、食物、得分、碰撞和重开。提供移动、吃食物、碰撞、连续重开三次的测试步骤。代码没有实际运行前不要声称测试通过；缺少代码时先问。','我先〔操作〕，实际〔现象〕，希望〔结果〕。相关代码是〔粘贴startGame与计时器部分〕。帮我找到原因，解释clearInterval和setInterval的顺序，只给必要修改与回测步骤。'],
 'high-05':['这是我的星光采集员代码：〔粘贴源代码〕。先解释score、hearts、remaining和status，再把模式选择接到时间变量，普通60秒、新手90秒。只改有关代码。','你是我的编程助教。项目《星光采集员》，当前源代码：〔粘贴HTML/JavaScript〕。规则：10×8网格、收满5星获胜、初始3心、碰巡逻者扣心回起点、时间归零或心数归零失败，结束后停止移动与计时。请先解释变量、if条件、move/finish/startGame函数如何配合，再帮我完成〔读取模式下拉框，使普通60秒、新手90秒〕。给最小改动和插入位置，保留其他玩法。列出收星、扣心、超时、结束后移动和连续重开的测试方法。未经实际运行不声称验证成功；我会自行修改并运行。','结束后我仍能〔移动／看到倒计时变化〕，对应move与finish代码是〔粘贴〕。解释状态判断和计时器停止的问题，指出最少改动，再给回测步骤。']
};
for(const file of ['05-真实AI创作实训课程规划-讨论稿.md','06-逐课教学脚本-孩子跟做版.md']){
 await edit('课程设计/'+file,text=>{
  text=text.replace(/^### 地球 (\d{2})｜/gm,(_,n)=>`### 地球 ${String(Number(n)+1).padStart(2,'0')}｜`);
  for(const id of ['low-06','high-01','high-05']){
   const [track,num]=id.split('-'),name=track==='low'?'地球':'火星',number=String(Number(num)+(track==='low'?1:0)).padStart(2,'0');
   const section=buildSection(id,name,number,file.startsWith('05'));
   text=text.replace(new RegExp(`^### ${name} ${number}｜[^\\n]+\\n[\\s\\S]*?(?=^### |^## |$(?![\\s\\S]))`,'gm'),section+'\n\n');
  }
  const first=text.indexOf('### 地球 02｜');
  text=text.slice(0,first)+buildSection('low-00','地球','01',file.startsWith('05'))+'\n\n'+text.slice(first);
  return text.replaceAll('两班各六课','地球班七课、火星班六课').replaceAll('两班各6课','地球班7课、火星班6课').replaceAll('12节主课','13节主课').replaceAll('12 节主课','13 节主课');
 });
}
function buildSection(id,name,number,isPlan){
 const c=revisionLessons[id],p=prompts[id],head=`### ${name} ${number}｜${titles[id]}`;
 if(isPlan)return `${head}\n\n**本课作品：**${c.finish.join('、')}。\n\n**孩子怎么做：**\n${c.make.map(([a,b],i)=>`${i+1}. ${a}：${b}`).join('\n')}\n\n**标准提示词：**\n\n> ${p[1]}\n\n**完成标准：**${courseRevisions[id].checks.join('；')}。\n\n**下一轮续用：**“${p[2]}”\n\n**边界：**${courseRevisions[id].boundary}\n\n**教学重点：**${c.source}`;
 const rows=c.tools.map(([a,b])=>`| ${a} | ${b} | ${id.startsWith('high')?'代码是否改变，运行后是否符合预期':'实际检查回复或作品，保留自己的修改'} |`).join('\n');
 const steps=[[c.prepare,c.cards.map(([a,b])=>a+'：'+b).join(' ')],...c.make,['讲给同伴听',c.reflection]];
 return `${head}\n\n今天带走：${c.finish.join('、')}。\n\n${id==='low-00'?'LLM是大语言模型，可以读文字要求、接着聊天并生成文字。它也会写错或漏掉要求。\n\n':''}孩子输入框先写：“${p[0]}”\n\n#### 工具跟做卡：${id.startsWith('high')?'代码编辑、运行与调试':'文字对话与作品整理'}\n\n${courseRevisions[id].boundary}\n\n| 操作 | 跟着做 | 怎么检查 |\n|---|---|---|\n${rows}\n\n${steps.map(([a,b],i)=>`${i+1}. **${a}** ${b}`).join('\n\n')}\n\n**检查案例：**${c.question} ${c.feedback}\n\n**标准提示词的续用：**${p[2]}`;
}
await edit('platform/scripts/build-teaching-content.mjs',s=>s.replace("${{地球:'low',火星:'high',工坊:'studio'}[m[1]]}-${m[2]}","${{地球:'low',火星:'high',工坊:'studio'}[m[1]]}-${m[1]==='地球'?String(Number(m[2])-1).padStart(2,'0'):m[2]}").replace("!==15","!==16").replace('Expected 12 core lessons','Expected 13 core lessons').replace('Synced 15 concrete','Synced 16 concrete'));
await edit('platform/dist/course-data.js',s=>{
 s="import {courseRevisions} from './curriculum-revision.js';\n"+s;
 s=s.replace('从家乡冰箱贴，开始你的AI之旅','从一首小诗，开始你的AI之旅').replace('冰箱贴、古诗插图、表情包、折页和小游戏。每课做一件看得见的作品。','校园小诗、冰箱贴、古诗配图、表情包、折页与游戏盒，最后做成学习纪念册。');
 s=s.replace('elective?90:old.minutes','elective?90:(old?.minutes||60)').replaceAll("'6.4.0'","'6.5.0'");
 s=s.replace("export const lessonById", "for(const l of lessons){Object.assign(l,courseRevisions[l.id]||{});if(l.track==='low')l.number=Number(l.id.split('-')[1])+1;}\nexport const lessonById");
 return s;
});
await edit('platform/dist/earth-lessons.js',s=>"import {revisionLessons} from './curriculum-revision.js';\n"+s.replace('Object.assign(earthLessons,advancedLessons);','Object.assign(earthLessons,advancedLessons,revisionLessons);').replace('const sheet=id=>`./assets/${id}-clay-kit.png`;','const sheet=id=>earthAssets[id]||`./assets/${id}-clay-kit.png`;'));
await edit('platform/dist/earth-assets.js',s=>s+"\n// New text lesson uses the established poetry style; the capstone uses scrapbook-only art.\nObject.assign(earthAssets,{'low-00':'./assets/low-00-clay-kit.png','low-06':'./assets/low-06-scrapbook-kit.png'});\nObject.assign(earthCuts,{'low-00':[768,768,512,512],'low-06':[768,768,512,512]});\n");
await edit('platform/dist/home-view.js',s=>s.replace('从一枚家乡冰箱贴出发，跟着做古诗插图、表情包和小游戏。','先和AI写一首小诗，再做冰箱贴、古诗配图和游戏盒，最后整理学习纪念册。').replace(' · 6 节课',' · ${course.length} 节课').replace('查看 6 节课程','查看 ${course.length} 节课程').replace('${done} / 6 课','${done} / ${course.length} 课').replace('aria-valuemax="6"','aria-valuemax="${course.length}"').replace('${done/6*100}','${done/course.length*100}').replace('完成六次创作','完成${course.length}次创作'));
await edit('platform/dist/app.js',s=>s.replace('两班各六课的路线不变。','地球班七课、火星班六课，工坊为选修。').replace('转盘、随机选择器、贪吃蛇、五子棋与星光采集员可以真实操作。','转盘、随机选择器、贪吃蛇与星光采集员可以实际操作；火星班编程课可编辑、运行并导出源代码。').replace('备份为导出用途，当前没有导入恢复功能。','作品模板的编辑备份可以重新导入，源代码版本也能在编程页恢复。'));
await edit('platform/dist/workshops.js',s=>"import {mountCodeLab} from './code-lab.js';\n"+s.replace(" if(type==='snake')", " if(type==='code')return mountCodeLab(el,lesson,draft,onSave);\n if(type==='snake')"));
await edit('platform/scripts/sync-content.mjs',s=>s.replaceAll('6.4.0','6.5.0').replace('12 core','13 core'));
console.log('Updated document sections, stable lesson IDs, numbering and course routes.');
