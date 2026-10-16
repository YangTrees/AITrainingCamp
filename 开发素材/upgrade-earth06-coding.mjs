import fs from 'node:fs';
const base='D:/AI/AITrainingCamp/';const edit=(p,f)=>fs.writeFileSync(base+p,f(fs.readFileSync(base+p,'utf8')));
const lesson=`## 地球06｜简单编程：把规则变成能用的网页

**任务：**编写一个课间活动选择器，亲手修改活动名单、结果提示，再增加抽选次数。

**学会：**把需求写成具体规则；找到并修改名单与函数里的相关代码；运行测试并修复错误。

**主作品：**一个可独立打开的活动抽选网页，附自己的源码与测试记录。

**材料：**可运行的HTML课堂原版；四张活动卡（跳绳、羽毛球、伸展、拍球）；网页三部分图解；activities数组与chooseActivity函数标注；漏选第四项的故障代码；三张编程任务卡；测试清单。编程工具和AI接口未接入时使用明确标注的课堂源码，学生改动仍可实际运行与导出。

| 页面 | 教学内容与学生动作 |
|---|---|
| 今天做什么 | 试玩选择器，点按钮得到一个活动。今天不是只点成品，而是读相关代码、修改、运行，做出自己的网页。主任务为文字抽选，转盘是选做。 |
| 准备材料 | 选四个不同活动，写每次抽一项、允许重复。认识HTML是页面内容、CSS是外观、JavaScript是按钮动作。标出名单数组、0到3的位置、抽选函数、结果位置；不要求背语法。 |
| 看老师做 | 展示完整开发要求与预置故障版代码。故障用length减1，四个活动只会取位置0、1、2，漏了第4项。把Math.floor(Math.random() * (activities.length - 1))改为Math.floor(Math.random() * activities.length)，解释各部分，再运行修正版。几次没抽到某项本身不能证明它不存在，要结合范围代码核对。 |
| 轮到我做 | 先运行原版。任务1改四个活动和标题，保留引号、逗号、括号；任务2改结果提示文字，保留activities[index]；任务3在函数外加let count = 0，在结果语句后加count += 1及counter显示代码。一次改一处，每次重新运行，记录实际变化。可用定位按钮找到相应片段。 |
| 检查并改好 | 测按钮能响应、结果来自新名单；连续点击检查次数逐次加一；重新运行从零开始；核对长度对应0到3四个位置。故意少一个引号观察错误，再恢复。导出HTML重新打开，重复功能测试。重复抽到同一活动允许，不能把随机次数少当成概率证明。 |
| 带走我的作品 | 导出能独立打开的HTML源码，收进本课附件。展示新活动名单、自己改的提示和三次计数；说明改了哪几行、如何测试。使用课堂骨架就如实注明，源码是主成果，排版说明卡只选做。 |

**标准提示词：**

> 请帮我编写一个简单的课间活动选择器。活动名单是〔四个不同活动〕，标题是〔我的标题〕。做成单个HTML文件，不使用外部库或网络资源。页面有活动名单、“帮我选一个”按钮和结果文字。点击按钮时，从名单里随机选一项，允许重复；名单为空时提醒。用activities保存名单，用chooseActivity函数处理按钮，用result显示结果。请给出完整代码，并用小朋友能懂的话解释：名单在哪里、按钮调用哪个函数、结果怎么显示。先做基础版，不加转盘。

**修改模板：**

> 保留我的名单、标题和抽选规则。给程序增加点击次数：count在函数外初始化为0，每次有效抽选后加1，在counter显示。请指出要加在哪几行，给出完整可运行代码。不要增加别的功能。

**错误反馈模板：**

> 我的操作是〔操作〕，实际出现〔现象或报错原文〕，希望出现〔正确结果〕。相关代码是〔粘贴片段〕。请先解释原因，只修这个问题，保留活动名单和其他功能。修改后告诉我怎样再次测试。

**完成标准：**按钮抽到的活动来自自己的四项名单，范围代码能覆盖0到3；提示文字是自己改的，连续三次抽选显示1、2、3且重新运行归零；HTML源码导出后可重新打开运行，并写清自己的改动与材料来源。

**边界落点：**AI说“修好了”不等于程序已经正确，要运行测试；几次随机结果不能证明每项被选中的概率一样。不需要输入个人隐私，也不调用外部服务。

**选做：**查看课堂转盘参考，在文字选择器已经完成后再增加转盘外观；不增加一个必交游戏。

**教师追问：**“你点按钮后，哪段代码开始执行？第四项的位置为什么是3？计数变量放进函数里会怎样？”

`;
edit('课程设计/08-课程体系重设计-逐课教学设计.md',s=>{const a=s.indexOf('## 地球06｜'),b=s.indexOf('## 地球07｜',a);return s.slice(0,a)+lesson+s.slice(b);});
edit('课程设计/07-课程体系重设计-主线与课纲.md',s=>s.replace(/^\| 地球06 .*$/m,'| 地球06 | 简单编程：把规则变成网页 | 编写课间活动选择器，修改名单、提示并增加次数 | 写清需求；读改相关代码；运行、查错与交付 | 一个能独立打开的活动抽选网页 |').replace('转盘与文字抽选是同一程序的两种视图；蛇作为进阶任务','文字选择器是本课编程主任务，转盘外观作为选做；不增加必交游戏'));
edit('platform/dist/curriculum-scenes.js',s=>{const a=s.indexOf(" 'low-05':"),b=s.indexOf(" 'low-06':",a);const scene={demo:[['开发要求','四个活动、一个按钮和结果文字；每次选一项，允许重复。先做文字网页，不加转盘。'],['故障代码','const activities = ["跳绳", "羽毛球", "伸展", "拍球"];\nconst index = Math.floor(Math.random() * (activities.length - 1));'],['发现问题','名单有4项，但乘的是3。向下取整只能得到0、1、2，位置3的“拍球”永远选不到。几次没抽到某项不能单凭现象断定，要查看代码范围。'],['定向修复','只把activities.length - 1改成activities.length，保留名单、按钮和结果显示。重新运行，检查位置0到3能对应四项。'],['修正版与我的任务','现在每项都在抽选范围内。接下来自己换名单和提示，再在函数外设count=0，每次有效抽选加1。连续点击三次，检查1、2、3。']],code:true,program:'selector',quiz:{question:'有四项活动，却把随机范围写成activities.length - 1，哪个活动选不到？',options:['第4项，位置是3','第1项，位置是1','只要再点几次就能补救'],answer:0,feedback:'四项对应0、1、2、3。乘3后向下取整只有0、1、2；要乘名单长度4。修好代码后还要运行。'}};return s.slice(0,a)+" 'low-05':"+JSON.stringify(scene)+',\n'+s.slice(b);});
edit('platform/scripts/build-teaching-content.mjs',s=>"import {selectorSource,selectorBugSource} from '../dist/selector-program.js';\n"+s.replace("console.log('Synced redesigned", "await writeFile(new URL('../dist/assets/teacher-selector-demo.html',import.meta.url),selectorSource);\nawait writeFile(new URL('../dist/assets/teacher-selector-bug-demo.html',import.meta.url),selectorBugSource);\nconsole.log('Synced redesigned"));
edit('platform/dist/curriculum-view.js',s=>s.replace("l.primaryWorkspace==='code'?'项目记录与作品说明'", "l.primaryWorkspace==='code'?'项目记录与作品说明'").replace("<details class=\"curriculum-program-demo\"><summary>试玩课堂示范程序</summary>","<details class=\"curriculum-program-demo\"><summary>试玩课堂示范程序</summary>").replace("课堂${scene.program==='snake'?'贪吃蛇':'闯关'}演示", "课堂${scene.program==='snake'?'贪吃蛇':scene.program==='selector'?'活动选择器':'闯关'}演示").replace("${scene.program?'", "${scene.program?'") );
