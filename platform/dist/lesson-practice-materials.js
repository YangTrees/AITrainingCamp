import {escapeHtml as e} from './state.js';

export const practiceMaterialsText={
5:'班级书签活动要做第二批。这次是24名同学和2位老师一起做，每人做3张，老师也要做。\n\n每张书签用1张彩纸。彩纸每包20张，每包8元，只能整包买。\n\n彩笔每盒6元，每4人共用1盒，老师也算在内。\n\n每组再配1卷流苏做穗子。每4人一组，流苏每卷3元。\n\n班费还是100元。买齐彩纸、彩笔、流苏，钱够不够？还剩多少？\n\n最后还有一件事：如果用剩下的钱，再给每组买1张1元的装饰贴纸，够不够？',
6:'课堂模拟参观：先参观图书馆，科学教室稍后开放；中间可以去校园花园休息。新朋友走路容易累，需要安排两次花园休息，最后回到图书馆。请安排一条包含这些要求的参观路线，不编造开放时间。',
7:'嗯，我说一下这次旧书交换会的事。之前说十一月十八日办，现在改了，确定是十一月二十日下午两点开始，三点结束，别把旧日期记进去。地点也换了，不在操场了，在图书馆门前的长廊；要是下雨，就进图书馆一楼。每位同学带一到三本自己愿意交换的课外书，书要干净，页码完整。练习册和教辅书这次不交换。哦，对，每本书里面夹一张小纸条，写一句推荐这本书的话，不用写姓名。交换会不用交钱。大家先在本班教室集合，再跟老师一起过去。集合几点，老师还没有通知，别自己写一个时间。大概就是这些，广播的时候帮我说清楚点。'
};

export function practiceMaterials(l){
 const n=l.globalNumber;
 if(n===5)return `<article class="pf-task-material"><span class="pf-label">你的题目</span><h4>书签活动第二批 · 材料与价格</h4><p class="nc-paper-text">${e(practiceMaterialsText[5])}</p><p class="pf-task-start">可以先告诉点点：“条件有点多，我不知道从哪儿开始。”</p></article>`;
 if(n===6)return `<figure class="pf-visit-task"><button type="button" class="project-image" data-project-zoom aria-label="放大本次校园参观任务图"><img src="./assets/lesson-quality/campus-visit.webp" alt="校园参观任务图：左边是图书馆，中间是花园，右边是科学教室，步道相连"></button><figcaption><span>图书馆<br><b>从这里出发，最后回到这里</b></span><span>校园花园<br><b>安排两次休息</b></span><span>科学教室<br><b>开放后再参观</b></span></figcaption><p>同一处花园可以经过两次。请点点帮忙排一排，看看有没有漏掉条件。</p></figure>`;
 if(n===7)return `<article class="pf-task-material"><span class="pf-label">你的材料 · 课堂模拟口述</span><h4>把旧书交换会的消息播清楚</h4><p class="nc-paper-text">${e(practiceMaterialsText[7])}</p><ol class="pf-radio-steps"><li>照着这段话录音，上传后选“把录音变成文字”。</li><li>选“写文字”，请点点整理成广播稿，核对改过的日期和地点。</li><li>选“把稿子读出来”，将核对好的正文放进输入框，生成配音并听一遍。</li></ol><p class="nc-source">暂时没有录音（比如机房没有麦克风），也可以直接选“写文字”，整理这段课堂口述。</p></article>`;
 return '';
}
