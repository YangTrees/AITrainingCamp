import {noticeChallengeSource} from './practice-challenges.js';
import {riverShots,demoMediaBase} from './course-demo-data.js';
import {escapeHtml as e} from './state.js';
import {imageSpecs,initialImage,imageSlotPrompt,imageSpecNumber} from './project-studio-model.js';
import {imageView} from './project-media.js';
export const workAction=l=>l.practiceType==='poem'?'制作诗卡':l.practiceType==='image'?(l.globalNumber===18?'放进这张角色图':'放进这张作品'):l.practiceType==='program'?'放进本课程序':({2:'制作通知卡',3:'制作招领卡',5:'放进本课提示',6:'制作参观计划',7:'放进广播作品',8:'放进片头音乐',21:'放进问答记录',22:'放进节水报告',23:'制作推荐卡',24:'放进观察日报',25:'放进四段剧本',26:'放进这一格',27:'放进这个镜头',28:'放进短片',29:'放进查证记录',30:'制作说明卡',31:'放进互动作品',32:'放进展览作品'})[l.globalNumber]||'放进我的作品';
const requests={
1:'请用小树、书包、铃声写一首关于校园早晨的四行小诗，每行短一点，用小学生平时会说的话。给诗起个名字。',
2:'把这份游园会通知整理成一张提醒卡，写清集合时间、活动时间、地点、要带的东西、要不要报名、结束后去哪儿。原文没确定的事，请标明还没确定。',
3:'看这张水杯图，写一则两三句话的失物招领启事，告诉同学杯子长什么样、找谁认领。水杯已交给老师保管，不要猜测失主和杯子里的东西。',
4:'给三种树叶分别准备不同角度的示例，教分类器分组，再用没有教过的新图片测试。',
5:'班级书签活动这道题条件很多：24名学生和4位老师，每人做2张；彩纸20张一包8元，彩笔每盒6元；24名同学每4人一组，每组2盒彩笔；班费100元。我不知道从哪一步开始。请一次只给我一个提示，不直接给答案，等我算完你再往下问。',
6:'帮我安排一次校园参观。图书馆先开放，科学教室后开放，中间可以到校园花园休息。请写出三个地点的参观顺序，再提醒我哪些实际安排需要问老师。不要编造具体开放时间。',
7:'把校园科技展的口述整理成广播稿：十月三十日下午两点，科学教室开放，请带纸和笔。句子短一点，日期地点不能改。',
8:'为校园广播做一段轻快、无歌词的片头音乐。声音明亮不过分吵闹，结尾自然收住，方便接上主持人的声音。',
13:'做一个班级活动转盘，有跳绳、画画、读书、踢球、下棋、听音乐六个选项。点击后转动，停下时显示指针指向的活动，能再次转动，允许重复。',
14:'制作两张能点击涂色的分数图卡，分别分成2份和4份。显示涂色部分的分数，能清空，让我比较1/2和2/4是不是一样大。',
15:'做一个班级任务小管家，可以添加任务、勾选完成、删除和撤销删除。完成的任务要有明显变化，重新打开还能看到保存的任务。',
16:'做一款森林塔防游戏，有豌豆塔、冰晶塔和星光塔。点圆台建塔，怪物沿小路前进，炮塔发射真正移动的子弹，命中扣血，击败怪物有散开效果和金币奖励。能升级、暂停、重开。',
17:'做一个森林探险游戏。用箭头移动团团，靠近纸团怪会自动发射星光弹，收齐五颗星再走到星门获胜。碰到怪物扣心，结束后可以重开。',
18:'在森林探险中加入小飞鸟作为第二位主角。保留移动、收星、扣心和星门，能选择团团或小飞鸟，并看清各自的外形和本领。',
19:'沿用森林探险的角色，设计森林和月光森林两种场景。石头能挡住角色，五颗星都能到达，入口到星门必须有走得通的路线。',
20:'在森林探险中加入最后的纸箱大王。先收集星星，再击败大王，最后走进星门。请保留原有玩法，提供开始、暂停、胜负提示和重开。',
21:'根据这三张校园展览资料卡，回答太阳能小车没有光照时能否持续运行。引用资料原句，并说明哪些条件还不能确定。',
22:'根据班级的原始用水记录整理节水报告。画出每日用水量，计算已记录的总量，空白是缺失，不能当成0。',
23:'从已提供的真实书目里，为喜欢自然、想先读短篇的同学推荐三本书。说明每本书的依据，并加一本不同主题的选择。不要编造书名。',
24:'把图书角观察整理成日报：窗边有三盆植物，花盆旁有浇水记录卡，叶片上可能有小虫但看不清。把看见的事实和需要确认的事情分开写。',
25:'写《团团守护小河》的四段剧本：发现瓶子、找伙伴、捡起并分类、干净的小河。每段写一个看得见的动作和一句短旁白。同一个瓶子要从地面进入分类箱。',
26:'画《团团守护小河》的第一格分镜：橙色上衣、蓝色背带裤的团团在石桥旁的河岸发现一只空瓶子，点点在旁边。水彩绘本风，不写字，只画一幅。',
27:'把第一格分镜做成一个5秒镜头。团团低头发现河岸的空瓶子，点点在旁边轻轻浮动。保留人物衣服、石桥、大树和瓶子的位置，只做这一个镜头。',
28:'给《团团守护小河》的结尾生成一个5秒镜头：团团和点点在干净的河岸挥手，瓶子已在分类箱里。保持角色和场景一致，不增加新瓶子。',
29:'原公告写10月10日14:00–16:00在A教室举行科学展，免费参加，请带纸和笔。转发却说改到10月11日。请对照原文指出冲突，并说明还需要核实什么。',
30:'帮我的作品写说明卡。作品是校园小诗卡，诗稿由AI生成，主题和底色由我选择，我读过四行诗。请分别写明作品名、材料来源和我的选择，不编造使用记录。',
31:'制作一个放进学习纪念册的独立互动作品：点击星星会加分，有清楚的分数和重来按钮。只做这个小程序，诗、图片和短片由我在纪念册里组合。',
32:'修改纪念册中的互动程序：让开始和重来按钮更明显，分数能归零。保留原来的玩法。文字、图像、视频和程序由我分别放进作品展。'
};
export function examplePrompt(l,index=0){
 if(l.globalNumber===26){if(index===0)return '画团团和点点的角色参考图。团团是黑色短发、橙色上衣、蓝色背带裤；点点是白色云朵机身、深色面屏、紫色天线、蓝色爱心。人物完整、背景简单，不写字。';if(index===1)return '画一处阳光下的河岸场景，石桥在后方左侧，大树在右边，右侧河岸有一个绿色分类箱。先不画人物和瓶子，水彩绘本风，不写字。';const shot=riverShots[index-2]||riverShots[0];return '画《团团守护小河》的分镜：'+shot.action+' 同一个团团和点点，同一座石桥和大树。水彩绘本风，一次只画这一幅，不写字。';}
 if(l.globalNumber===27)return '参考这一格分镜，生成一个5秒镜头：'+(riverShots[index]?.action||riverShots[0].action)+' 保持人物、衣服、石桥和大树一致，只做这一个镜头。';
 if(l.practiceType==='image'){const old={...l,globalNumber:imageSpecNumber(l)},m=initialImage(old,{});return imageSlotPrompt(old,m,index);}return requests[l.globalNumber]||l.prompt;}
export function imageExample(l,index=0){const spec=imageSpecs[imageSpecNumber(l)];return `<div class="pf-image-tabs" aria-label="示例画格">${spec.labels.map((label,i)=>`<button class="btn" data-practice-example-slot="${i}" aria-pressed="${i===index}">${i+1}. ${e(label)}</button>`).join('')}</div><div data-practice-example-image>${imageView(spec.samples[index],spec.labels[index])}<p>${e(spec.captions[index])}</p></div>`;}
export function storyboardExample(index=0){const labels=['角色参考','固定场景',...riverShots.map(s=>s.title)];const picture=index===0?'<button class="project-image pf-role-pair" data-project-zoom aria-label="放大团团与点点角色参考"><img src="./assets/lesson-quality/river-roles.webp" alt="团团与点点的完整角色参考"></button>':`<button class="project-image" data-project-zoom aria-label="放大${e(labels[index])}"><img src="${index===1?'./assets/lesson-quality/river-scene.webp':demoMediaBase+riverShots[index-2].file+'.jpg'}" alt="${e(labels[index])}"></button>`;return `<div class="pf-image-tabs">${labels.map((label,i)=>`<button class="btn" data-practice-story-slot="${i}" aria-pressed="${i===index}">${e(label)}</button>`).join('')}</div><div data-practice-story-image>${picture}</div><p class="nc-source pf-shot-legend">镜头远近怎么看：远景看环境、人物很小；中景看半身和动作；近景靠脸或手，细节最清楚。标签里的「4秒」是这一段预计多长，下一课剪片时还能改。</p>`;}
export function practiceExample(l,preview){const foldOpen=l.globalNumber===2?' open':'';return `<details class="pf-example-fold"${foldOpen}><summary>先看一个例子：这样提要求，可以做出什么？（在「03 参考示例」看过就往下做）</summary><section class="pf-example"><header><span>先看一个例子</span><h3>这样提要求，可以做出什么？</h3></header><div class="pf-example-pair"><section class="pf-example-request">${l.globalNumber===2?`<article class="pf-original-notice"><span class="pf-label">① 原通知 · 课堂模拟材料（762 字，与探索站同一份）</span><p>${e(noticeChallengeSource)}</p></article>`:''}<span class="pf-label">${l.globalNumber===2?'② 给AI的要求':'示例提示词'}</span><p data-practice-example-prompt>${e(examplePrompt(l))}</p><div class="pf-link-line"><span>提出要求</span><b aria-hidden="true">→</b><span>查看结果</span></div></section><section class="pf-example-result"><span class="pf-label">${l.globalNumber===2?'③ 整理后的通知':'对应的课堂示例'}</span>${preview}</section></div><p class="pf-example-origin">${l.globalNumber===2?'原文写了好几件事，还改过日期和地点，提醒卡只留下要用的消息。下面这份就是你自己的材料。':'课堂准备好的参考作品。下面换成你的想法，自己做一份。'}</p></section></details>`;}
