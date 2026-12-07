import {escapeHtml as e} from './state.js';
import {homeCourseOutline} from './home-course-outline.js';
import {coverArtwork} from './annual-visuals.js';

// A short teaching brief shared by the catalogue and both classroom layouts.
export const learningFocus={
 1:'给出具体内容，AI写的小诗才更接近你的想法。',2:'把条件说清楚，再检查每行有没有照着做。',3:'AI整理得很顺，也可能多写原文没有的消息。',4:'可以换一种说法，时间和地点不能跟着变。',
 5:'景物、位置和外形，都可以写进画图要求。',6:'想象可以大胆，真实地标和新发明要分清。',7:'画面好看，还要和诗句的意思对得上。',8:'画成一组时，同一个人物和故事顺序都要保持。',
 9:'表情可以变，团团的发型和衣服要保持。',10:'画出一个发明，也要说清它能解决什么问题。',11:'用场景、角色和标题，讲清楚一个游戏。',12:'把一幅大图拆成独立素材，才能继续用在作品里。',
 13:'不会写代码，也能把游戏规则说给AI听。',14:'改一条要求，再试玩，才能知道好不好用。',15:'程序画面出现了，还要走一遍验证规则。',16:'一款游戏要能开始、操作、判断胜负和重新玩。',
 17:'先做出能玩的版本，再一点点增加内容。',18:'角色看起来不同，操作时也应该有区别。',19:'好看的地图，还需要留出走得通的路线。',20:'请别人试玩，能发现自己没注意到的问题。',
 21:'描述一个动作，再看角色有没有走样。',22:'先决定哪里动、哪里不动，画面才不会乱。',23:'视频里的动作，也要符合诗句的意思。',24:'镜头顺序和字幕一起决定观众能不能看懂。',
 25:'先把故事讲完整，再请AI帮忙补画面。',26:'同一个角色和地点，要在每个镜头里认得出来。',27:'一次做好一个镜头，有问题就单独重做。',28:'把片段排在一起，还要检查故事有没有讲完。',
 29:'看起来像真的，不等于已经有证据。',30:'出一道判断题，也要准备能解释答案的依据。',31:'把不同工具做的作品，组合成一件新作品。',32:'让别人实际点一遍，才能知道作品展好不好用。'
};
export const guideTitles={
 17:['写清收星规则','试玩移动与收集','调整一条规则'],18:['说明两位角色的本领','各选一次主角试玩','修改角色的设置'],19:['安排入口与障碍','沿路线走到星门','调整场景与时限'],20:['列出要检查的地方','请同学试玩一局','改好再交给同学'],
 21:['说清挥手动作','播放，盯住脸和手','只重做出错的动作'],22:['选一处要动的地方','看地标有没有变','让其他地方保持不动'],23:['选诗句和动作','对照诗句播放','修改不合诗意的动作'],24:['安排四句诗的镜头','按顺序连起来看','调整镜头与字幕'],
 25:['定主角和故事结尾','逐段检查发生了什么','补上缺少的动作'],26:['带上四段剧本','对照角色和四格分镜','统一变化了的细节'],27:['每个镜头写一个动作','逐段播放四个镜头','重做没讲清的一段'],28:['按故事顺序排镜头','从开头看到结尾','替换接不上的片段'],
 29:['先看原资料','找依据或亲自试','说明能否下结论'],30:['写一道清楚的问题','给出资料和答案','请同学作答'],31:['挑选四类作品','翻页、播放和试玩','补齐打不开的作品'],32:['给作品安排地点','逐个进入再返回','修好不通的入口']
};
const projects=[
 {name:'从通知到邀请',numbers:[3,4],steps:['找准消息','发出邀请']},
 {name:'我的家乡设计',numbers:[5,6],steps:['今天的家乡','未来的点子']},
 {name:'给古诗配画',numbers:[7,8],steps:['一张诗卡','四格绘本']},
 {name:'游戏美术小项目',numbers:[11,12],steps:['主题海报','独立素材']},
 {name:'森林探险游戏',numbers:[17,18,19,20],steps:['玩法原型','主角本领','森林关卡','测试交付']},
 {name:'古诗动画',numbers:[23,24],steps:['一个镜头','完整动画诗']},
 {name:'《团团守护小河》短片',numbers:[25,26,27,28],steps:['四段剧本','角色与分镜','四个镜头','剪成短片']},
 {name:'AI小侦探',numbers:[29,30],steps:['找证据','出挑战题']},
 {name:'我的年度作品展',numbers:[31,32],steps:['互动纪念册','作品星球']}
];
const lessonId=n=>`${n<=16?'earth':'mars'}-${String(n).padStart(2,'0')}`;
export function projectTrail(l){
 const p=projects.find(p=>p.numbers.includes(l.globalNumber));if(!p)return '';
 return `<nav class="course-project-trail" aria-label="${e(p.name)}项目进程"><strong>${e(p.name)}</strong><ol>${p.numbers.map((n,i)=>`<li><a href="#lesson/${lessonId(n)}/m/0" ${n===l.globalNumber?'aria-current="step"':''}><span>${String(n).padStart(2,'0')}</span>${e(p.steps[i])}</a></li>`).join('')}</ol></nav>`;
}
export function lessonBrief(l){
 const outline=homeCourseOutline[l.globalNumber];
 return `<details class="cl-lesson-brief"><summary><span>本课作品</span><strong>${e(l.outcome)}</strong></summary><div><h3>这节课要做</h3><ul>${outline.points.map(x=>`<li>${e(x)}</li>`).join('')}</ul><p>${e(learningFocus[l.globalNumber])}</p></div></details>`;
}
export function courseStudioHeader(l){return `<header class="course-studio-head"><a class="course-back" href="#courses" aria-label="返回课程">←</a><div class="course-cover-stamp">${coverArtwork(l)}</div><div class="course-studio-title"><span>火星班 · 第 ${String(l.globalNumber).padStart(2,'0')} 课</span><h1>${e(l.title)}</h1></div><details class="course-info"><summary>本课信息</summary><p><b>本课作品</b><br>${e(l.outcome)}</p><p>${e(learningFocus[l.globalNumber])}</p><a href="#teacher/${l.id}">查看完整教案 ↗</a><small>课堂材料演示 · AI接口待接入</small></details></header>`;}
export function courseMission(l){const o=homeCourseOutline[l.globalNumber];return `${projectTrail(l)}<section class="course-mission"><div class="course-mission-intro"><span>本课作品</span><h3>${e(l.outcome)}</h3><p>${e(o.subtitle)}</p></div><div class="course-goal-list" aria-label="本课三个目标">${o.points.map((x,i)=>`<article><b>${String(i+1).padStart(2,'0')}</b><p>${e(x)}</p></article>`).join('')}</div><div class="course-finish"><h3>做到这样就完成了</h3><ul>${l.checks.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div><p class="course-discovery"><b>这次认识AI</b>${e(learningFocus[l.globalNumber])}</p></section>`;}
export function yearRoute(track){const parts=track==='low'?[[1,4,'写诗与表达'],[5,12,'画图与设计'],[13,16,'四款小游戏']]:[[17,20,'森林探险游戏'],[21,24,'让画面动起来'],[25,28,'拍一部完整短片'],[29,30,'AI小侦探'],[31,32,'年度作品展']];return `<nav class="year-route" aria-label="本学期作品路线">${parts.map(([start,end,name],i)=>`<a href="#lesson/${lessonId(start)}/m/0"><span>${String(start).padStart(2,'0')}—${String(end).padStart(2,'0')}</span><strong>${name}</strong><b aria-hidden="true">${i===parts.length-1?'✦':'→'}</b></a>`).join('')}</nav>`;}
