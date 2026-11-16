import {teachingContent} from './teaching-content.js';
import {aiUseCourses} from './ai-use-courses.js';
export const tracks={low:{id:'low',name:'地球班',audience:'9–14岁 / 第1–16课',tagline:'文字、图像与四款小游戏',description:'先写诗、找通知重点、发邀请，再画冰箱贴和绘本，最后用提示词做四款独立小游戏。'},high:{id:'high',name:'火星班',audience:'12–16岁 / 第17–32课',tagline:'森林游戏与守护小河短片',description:'连续完成一款森林探险游戏和一部守护小河短片，再做AI侦探与互动纪念册。'}};
const artworks={'low-00':'./assets/low-00-clay-kit.png',magnet:'./assets/hometown-magnet.png',future:'./assets/annual-future-clay.png','low-02':'./assets/low-02-clay-kit.png',spring:'./assets/annual-spring-clay.png','low-03':'./assets/low-03-clay-kit-v7.png',games:'./assets/annual-games-clay.png','low-05':'./assets/low-05-clay-kit.png','high-01':'./assets/high-01-clay-kit.png','high-04':'./assets/high-04-clay-kit.png','studio-01':'./assets/studio-01-clay-kit.png','studio-02':'./assets/studio-02-clay-kit.png','high-06':'./assets/course-v11-ai-detective.png','low-06':'./assets/low-06-scrapbook-kit.png'};
export const assetPaths={};
export const lessons=Object.values(aiUseCourses).map(c=>{
 const teaching=teachingContent[c.id];
 assetPaths[c.artwork]=artworks[c.artwork];
 return {...c,elective:false,art:c.artwork,asset:artworks[c.artwork],summary:c.task,sourceId:`${tracks[c.track].name} 第${String(c.globalNumber).padStart(2,'0')}课`,prompt:c.prompt,standardPrompt:c.prompt,teaching,workspaces:c.kind==='program'?['program']:c.kind==='recognition'?['verify']:[],primaryWorkspace:c.kind==='program'?'program':null,checks:c.checks,boundary:'看实际结果，按自己的要求检查；不确定的内容要找依据。',cards:c.guide.map((text,i)=>({id:c.id+'-'+i,title:['说清我的想法','亲自看与试','保存我的作品'][i],text})),contentVersion:c.globalNumber>=5&&![13,16].includes(c.globalNumber)?'14.0.0':c.id==='earth-16'?'13.0.0':['earth-01','earth-13'].includes(c.id)?'11.0.0':'12.0.0',assetsMode:'teaching-sample'};
});
export const lessonById=id=>lessons.find(l=>l.id===id);
export const workspaceNames={program:'打开程序体验',verify:'AI侦探练习',image:'历史图像练习',poem:'历史古诗练习',storybook:'历史绘本记录',stickers:'历史表情练习',tour:'历史路线记录',wordplay:'历史文字记录',spinner:'历史活动转盘',snake:'历史贪吃蛇',portfolio:'历史纪念册',code:'历史程序记录',agent:'历史故事助手',study:'历史学习提示',pve:'历史收星游戏',map:'历史课程回顾'};
export const legacyRoutes={'low-00':'earth-01','low-01':'earth-05','low-02':'earth-07','low-03':'earth-09','low-04':'earth-11','low-05':'earth-13','low-06':'mars-31','high-01':'earth-14','high-02':'mars-20','high-03':'mars-27','high-04':'mars-20','high-05':'mars-17','high-06':'mars-29','studio-01':'mars-25','studio-02':'mars-26','studio-03':'mars-27'};
