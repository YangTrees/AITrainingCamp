export const noticeSource='校园科技展快开幕了！这几天，各班同学正在准备自己的小发明，老师们也在帮忙布置展台。正式开放时间是10月30日14:00，地点在科学教室。参观时，请每位同学带上纸和笔，可以把感兴趣的问题记下来。走廊里贴着往届作品的照片，路过时也可以看看。关于报名和纪念品，这份通知还没有说明，有问题请问老师。';
export const campusPlaces=[{id:'library',name:'图书馆',condition:'先开放'},{id:'garden',name:'校园花园',condition:'参观中间可以休息'},{id:'science',name:'科学教室',condition:'后开放'}];
// 第21课：四张课堂资料卡。S4 是「同学凭印象写的、未经老师核对」的补充说明，
// 与 S1 在无光照能否持续运行上说法相反，用来真实演示「资料冲突」这一情形。
// 资料是外部给的材料，不是模型记住的知识；换掉资料，助手的结论就要跟着变。
export const exhibitionSources=[
 {id:'S1',title:'太阳能小车',text:'太阳能小车把光照获得的能量用于驱动车轮。课堂模型需要明亮光照；在没有光照、也没有其他供电的情况下不能持续运行。'},
 {id:'S2',title:'叶片分类器',text:'这个课堂分类器用带标签的叶片插画训练，根据图像特征比较相似性。它不是通用植物鉴定工具，遇到新背景或未见过的形状可能认错。'},
 {id:'S3',title:'森林守护塔',text:'森林守护塔按程序规则自动瞄准与射击。子弹飞行后命中才扣血。这个游戏运行时没有训练塔的学习模型。'},
 {id:'S4',title:'太阳能小车·补充说明（未核对）',text:'这张卡是同学凭印象写的，还没有经老师核对。它说小车装了储电盒，阴天和没有光照时也能一直跑，不需要明亮光照。'}
];
// 三种情形各配一个能干净区分的示例问题：命中单张 / 命中冲突对 / 查不到。
export const retrievalCases=[
 {key:'found',label:'① 资料里有原句',question:'叶片分类器是用什么材料训练的',verdict:'查到能支持回答的原句。第 2 步：把原句改写成同学听得懂的话，并写上资料编号。',model:'S2 写的是「用带标签的叶片插画训练，根据图像特征比较相似性」。所以它是按图像特征比较，不是通用植物鉴定工具。—— 依据：S2'},
 {key:'conflict',label:'② 两处说法不一致',question:'太阳能小车没有光照时能持续运行吗',verdict:'查到两处说法不一致。第 2 步：把两句都列出来，写「需要老师确认」，不要自己挑一个，也不要凭常识判断谁对。',model:'S1 说没有光照且无其他供电时不能持续运行；S4 说装了储电盒、没有光照也能一直跑。两处说法不一致，我先请老师确认哪一份已核对，不自己选一个。—— 依据：S1、S4'},
 {key:'missing',label:'③ 资料里没提',question:'展览几点闭馆，有纪念品吗',verdict:'现有资料里没有能支持回答的片段。第 2 步：写「资料里没有，请补充资料」，不能凭印象补答案。',model:'这四张资料卡里没有写闭馆时间，也没有写纪念品，需要补充展览安排的资料再回答。我不会猜一个时间。—— 依据：无'}
];
export const conflictSourcePairs=[['S1','S4']];
export function retrievalCase(hits){
 const ids=(hits||[]).map(s=>s.id);
 if(!ids.length)return 'missing';
 if(conflictSourcePairs.some(([a,b])=>ids.includes(a)&&ids.includes(b)))return 'conflict';
 return 'found';
}
export function retrievalCaseByKey(key){return retrievalCases.find(c=>c.key===key)||null;}
export const bookCatalogue=[
 {id:'B1',title:'科学的故事',author:'法布尔',topic:'自然',level:1,description:'可选蝴蝶、蜘蛛、花与蜂等章节，观察自然现象。',source:'https://www.gutenberg.org/ebooks/56795'},
 {id:'B2',title:'昆虫世界的生活',author:'法布尔',topic:'自然',level:2,description:'比较蝉、螳螂和蟋蟀等昆虫的行为。',source:'https://www.gutenberg.org/ebooks/18350'},
 {id:'B3',title:'从地球到月球',author:'儒勒·凡尔纳',topic:'太空',level:1,description:'先读发射计划的节选，分清科幻想象和现实。',source:'https://www.gutenberg.org/ebooks/83'},
 {id:'B4',title:'环游月球',author:'儒勒·凡尔纳',topic:'太空',level:2,description:'接着阅读月球旅行故事，追踪人物遇到的问题。',source:'https://www.gutenberg.org/ebooks/83'},
 {id:'B5',title:'海底两万里',author:'儒勒·凡尔纳',topic:'冒险',level:1,description:'先选一个海底探险章节，读潜艇与旅程。',source:'https://www.gutenberg.org/ebooks/164'},
 {id:'B6',title:'地心游记',author:'儒勒·凡尔纳',topic:'冒险',level:2,description:'连续阅读地下探险，记录线索与选择。',source:'https://www.gutenberg.org/ebooks/3748'},
 {id:'B7',title:'快乐王子及其他故事',author:'奥斯卡·王尔德',topic:'童话',level:1,description:'可选《快乐王子》一篇，读人物的选择。',source:'https://www.gutenberg.org/ebooks/30120'},
 {id:'B8',title:'爱丽丝梦游仙境',author:'刘易斯·卡罗尔',topic:'童话',level:2,description:'跟随爱丽丝进入奇异世界，比较规则和想象。',source:'https://www.gutenberg.org/ebooks/11'}
];
export const waterCSV='日期,用水量（升）\n周一,18\n周二,16\n周三,\n周四,13\n周五,12';
export function parseWaterCSV(text){
 const lines=String(text).trim().split(/\r?\n/).filter(x=>x.trim());if(lines.length<2)throw Error('至少写一行标题和一行记录。');if(lines.length>101)throw Error('一次最多比较100条记录。');
 if(!/升|L\b/i.test(lines[0]))throw Error('标题中请写清用水量单位“升”。');
 const seen=new Set();return lines.slice(1).map((line,i)=>{const cells=line.split(/[,，\t]/).map(x=>x.trim()),label=cells[0],raw=cells[1];if(cells.length!==2||!label||label.length>30)throw Error('第'+(i+2)+'行请按“日期,用水量”填写。');if(seen.has(label))throw Error('日期或记录名称重复：'+label);seen.add(label);if(raw==='')return {label,value:null};const value=Number(raw);if(!Number.isFinite(value)||value<0||value>100000)throw Error('第'+(i+2)+'行用水量需为0—100000的数字，缺失请留空。');return {label,value};});
}
export function waterSummary(rows){const known=rows.filter(r=>r.value!==null),total=known.reduce((s,r)=>s+r.value,0);return {known:known.length,missing:rows.length-known.length,total:Math.round(total*100)/100,average:known.length?Math.round(total/known.length*100)/100:null,min:known.length?Math.min(...known.map(r=>r.value)):null,max:known.length?Math.max(...known.map(r=>r.value)):null};}
export function sourceSearch(question,sources){
 const q=String(question).replace(/[\s，。？！?]/g,'');if(q.length<2)return [];
 const grams=new Set(Array.from({length:q.length-1},(_,i)=>q.slice(i,i+2)));
 const ranked=sources.map(s=>{const hay=s.title+s.text;let score=0;for(const g of grams)if(hay.includes(g))score++;if(s.title&&q.includes(s.title))score+=3;return {...s,score};}).filter(s=>s.score>=2).sort((a,b)=>b.score-a.score);
 return ranked.filter(s=>s.score>=Math.max(2,(ranked[0]?.score||0)*.5)).slice(0,2);
}
export function recommendBooks({topic='自然',level=1,diverse=true}={},catalogue=bookCatalogue){
 const eligible=catalogue.filter(b=>b.level<=Number(level)),primary=eligible.filter(b=>b.topic===topic),other=eligible.filter(b=>b.topic!==topic);
 const selected=diverse?[...primary.slice(0,2),...other.slice(0,3-Math.min(primary.length,2))]:[...primary,...other].slice(0,3);
 return selected.slice(0,3).map(b=>({...b,reason:b.topic===topic?'书目主题是“'+topic+'”，按所选篇幅推荐。':'作为不同主题的尝试；篇幅安排符合所选条件。'}));
}
export function observationFlow(text){
 const records=String(text).split(/\r?\n/).map(x=>x.trim()).filter(Boolean).slice(0,30);if(!records.length)throw Error('先写下至少一条实际观察。');
 const facts=[],pending=[];for(const line of records)(/可能|大概|看不清|不确定|也许|猜/.test(line)?pending:facts).push(line);
 return {input:records,facts,pending,report:['校园观察日报','', '已记录的观察：',...facts.map(x=>'• '+x),'','还需要确认：',...(pending.length?pending.map(x=>'• '+x):['暂无标为不确定的记录；仍请对照原材料。']),'','下一次继续观察：','我还想观察：____'].join('\n')};
}
export const paperExamples={
 29:{title:'三份AI侦探记录',text:'案例一：通知\n原资料：10月30日14:00，在科学教室开放。\n说法：展览在操场。\n判断：与原资料冲突。\n依据：原文写的是科学教室。\n\n案例二：图片\n说法：一张看起来真实的图片，证明事情发生了。\n判断：仅凭画面还不能确定。\n还要找：原始来源、发布时间和其他可信记录。\n\n案例三：程序\n说法：程序已经完成。\n我要实际做：打开、点击开始、操作并重开。\n我实际看见：〔试玩后自己填写〕\n我的判断与理由：〔自己填写〕'},
 1:{title:'校园的早晨',text:'小树伸个懒腰\n书包陪我走进学校\n铃声叮叮叫我早\n新的一天在招手'},
 2:{title:'游园会提醒卡',text:'集合：11月14日13:30，在本班教室集合，老师带队\n活动：13:40–15:20\n地点：科学楼二楼 科学教室（操场不再设展台）\n要带：铅笔、小本子、水杯；彩纸剪刀胶水不用带\n费用：免费，不用报名\n结束：跟带队老师回本班教室\n礼物：还没定，别写“会送纪念品”'},
 3:{title:'失物招领',text:'这只蓝色水杯是谁的？杯盖是白色的，上面有一个提环。\n水杯已经交给老师保管，丢了水杯的同学请找老师认领。'},
 5:{title:'我的提示式练习',text:'题目：书签活动第二批，24名同学和2位老师每人做3张；彩纸20张一包8元，只能整包买；彩笔每盒6元，每4人1盒（老师也算）；流苏每卷3元，每4人一组1卷；班费100元。最后问：剩下的钱够不够再给每组买1张1元的贴纸？\n我卡住的地方：人数里有没有老师、包数和盒数要不要进位，一时分不清。\n一个提示：先把总人数算出来，再一类一类往上加。\n我的解法：26×3＝78（张）；78÷20＝3……18，买4包，4×8＝32（元）；26÷4＝6……2，要7盒，7×6＝42（元）；7组流苏，7×3＝21（元）；32＋42＋21＝95（元）。\n核对：95＜100，三样够，还剩5元；贴纸7张要7元，5元不够，差2元。'},
 6:{title:'校园参观计划',text:'1. 先到图书馆，看图书角。\n2. 到校园花园休息。\n3. 科学教室开放后，再参观科技展。\n需要老师确认：当天的实际开放安排与无障碍路线。'},
 7:{title:'校园广播稿',text:'校园科技展将在十月三十日下午两点，在科学教室开放。请带好纸和笔。欢迎来看看同学们的作品。'},
 8:{title:'我的广播片头',text:'用途：校园广播开场。\n希望的声音：轻快、无歌词，结尾留出接人声的位置。\n选择理由：音乐不盖过广播。\n实际来源：请填写使用的工具或自己的创作。'},
 24:{title:'校园观察记录',text:'图书角窗边有三盆植物。\n花盆旁有一张浇水记录卡。\n叶片上可能有一只小虫，图片看不清。'},
 30:{title:'我的作品说明卡',text:'作品名称：\n原材料与来源：\n使用的AI或其他工具：\n我自己作出的选择：\n仍未验证的部分：\n需要询问或替换的材料：'}
};
