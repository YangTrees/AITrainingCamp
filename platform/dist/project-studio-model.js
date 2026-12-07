import {brandSample,brandCharacter,brandGamePieces} from './brand-assets.js';
export const projectPhases=['课程目标','参考示例','操作引导','实践动手','结果呈现'];
export const projectLesson=l=>l.track==='low'&&l.globalNumber>=5&&l.globalNumber<=16;
const sample=(src,rect,label)=>({src:'./assets/'+src,rect,label,source:'sample'});
const crop=(file,i,c=[760,776,504,520])=>sample(file,[i%2?c[1]:0,i>1?c[3]:0,i%2?1536-c[1]:c[0],i>1?1024-c[3]:c[2]],'课堂插画');
const role='low-03-clay-kit-v7.png',game='annual-games-clay.png';
const hero=()=>sample(role,[950,60,400,410],'团团'),monster=()=>sample(game,[1110,530,200,220],'纸团怪'),star=()=>sample(game,[1070,810,155,150],'星光宝石');
export const poems={moon:{title:'静夜思',author:'李白',lines:['床前明月光','疑是地上霜','举头望明月','低头思故乡']},spring:{title:'春晓',author:'孟浩然',lines:['春眠不觉晓','处处闻啼鸟','夜来风雨声','花落知多少']}};
export const imageSpecs={
5:{tag:'三个景物，都要找得到',lead:'做一枚能认出家乡的冰箱贴。',title:'深圳 · 我的家乡',labels:['冰箱贴画面'],captions:['莲花山、市民中心、海边栈道'],samples:[sample('hometown-magnet.png',null,'深圳云朵冰箱贴')],fields:[['city','我的城市','深圳'],['shape','冰箱贴外形','云朵'],['left','左边的公共景物','莲花山'],['middle','中间的公共景物','市民中心'],['right','右边的公共景物','海边栈道']],steps:[['选景物','写城市和三个公共景物，安排左、中、右的位置。'],['找齐再加字','载入深圳样例，或上传你自己的图。放大找齐三个景物。'],['排成作品卡','城市名用文字框添加，图与文字分开。']],question:'右边只有海水，算画出栈道了吗？',answer:'不算。栈道还要看得到木板和栏杆。'},
6:{tag:'给家乡添一个新点子',lead:'发明一处未来设施，说说它能帮什么忙。',title:'未来深圳',labels:['未来家乡设计图'],captions:['未来想象设计'],samples:[crop('annual-future-clay.png',0,[760,776,503,520])],fields:[['landmark','保留的真实地标','市民中心'],['facility','我发明的新设施','空中公交'],['position','设施放在哪里','两座建筑之间'],['purpose','它能帮什么忙','让大家少绕路'],['shape','冰箱贴外形','云朵']],steps:[['接着家乡想','带入第05课已保存的设计，再选一个保留的地标。'],['说清新点子','说明设施放在哪里、怎样使用。课堂样图不随提示词自动改变。'],['图和说明一起看','配一句用途，标明“未来想象设计”。']],question:'未来设计可以当成真实城市介绍吗？',answer:'这是自己的想象。介绍时，说清哪些是真实地标，哪些是发明。'},
7:{tag:'先读诗，再看画',lead:'把一句诗，做成一张有画面的古诗卡。',title:'静夜思',labels:['举头望明月'],captions:['抬头看月亮的诗人'],samples:[crop('course-v10-text-poem.png',3)],fields:[['line','我想画的诗句','举头望明月'],['action','人物在做什么','抬头看月亮'],['scene','周围是什么样子','安静的月夜'],['mood','想要的感觉','安静、想家']],steps:[['选一句','读《静夜思》，用自己的话说出画面。'],['图要对得上','看人物动作和月夜；课堂样例对应“举头望明月”。'],['把原诗放图外','插图不写字，排版时加入核对过的诗文和作者。']],question:'诗里是“明月”，画面却有太阳，怎么改？',answer:'请AI保留人物，把太阳换成月亮，改成夜晚。再自己看图。'},
8:{tag:'一句诗，一格画',lead:'把《春晓》排成四格，讲清清晨和昨夜。',title:'春晓 · 四格绘本',labels:['春日醒来','听见鸟鸣','回忆昨夜','清晨落花'],captions:['小诗人刚刚醒来','窗前听见鸟儿叫','想起昨晚的风雨','低头看院中的落花'],samples:[0,1,2,3].map(i=>crop('annual-spring-clay.png',i,[746,790,485,528])),fields:[['character','四格里的同一个人','蓝衣小诗人'],['style','画风','水彩绘本插画']],steps:[['分四个画面','按醒来、听鸟、回忆风雨、看落花安排四格。'],['一格一格看','分别放入图片，第三格加回忆边框。'],['连起来读','四句诗按顺序放图外，再看人物是否还是同一个。']],question:'第三格下雨，前后却是晴天，为什么？',answer:'第三格在回想昨夜。加上回忆提示，就不会误以为突然换了时间。'},
9:{tag:'换心情，还是同一个团团',lead:'给团团做四张一眼能认出的表情。',title:'团团的四种心情',labels:['开心','困惑','自豪','困倦'],captions:['开心举手','困惑摸头','自豪挺胸','困倦打哈欠'],samples:[[20,0,350,250],[390,0,360,250],[20,270,350,230],[390,270,360,230]].map((r,i)=>sample(role,r,['开心','困惑','自豪','困倦'][i])),fields:[['body','团团不变的样子','黑色短发、橙色上衣、蓝色背带裤']],steps:[['记住团团','看参考图，记住发型、上衣和背带裤。'],['一次做一种心情','每张都能单独换图，分别检查动作。'],['排成一套','标签放图外，放大对比角色有没有变样。']],question:'只是换成困惑，上衣却变蓝、头发变长，还算同一个团团吗？',answer:'请AI保留困惑动作，补回黑色短发、橙色上衣和蓝色背带裤。'},
10:{tag:'三个格子，装三个好点子',lead:'发明一个能帮上忙的神奇背包。',title:'团团的神奇背包',labels:['背包全貌','工具一','工具二','工具三'],captions:['三个格子，各有用途','小伞：下雨时挡雨','口袋图书馆：随时读书','分类盒：收好纸屑'],samples:[sample('course-v10-magic-backpack.png',null,'背包全貌'),...[[540,250,320,510],[825,260,310,510],[1120,240,330,510]].map((r,i)=>sample('course-v10-magic-backpack.png',r,['小伞','口袋图书馆','分类盒'][i]))],fields:[['appearance','背包颜色和外形','橙色，三个能打开的格子'],['tool1','第一件工具','折叠小伞'],['use1','它能做什么','下雨时挡雨'],['tool2','第二件工具','口袋图书馆'],['use2','它能做什么','随时借一本书'],['tool3','第三件工具','分类小盒'],['use3','它能做什么','收好纸屑']],steps:[['先想需要','校园里，什么时候希望有人帮忙？选三件工具。'],['安排三个格子','说清每件放在哪儿，看图里是否各有位置。'],['讲用途','在图外写一句用途，新工具要配自己的图片。']],question:'工具堆在一起，就算三个格子了吗？',answer:'要分别看清小伞、书和分类盒，才知道每件放在哪里。'},
11:{tag:'一眼看懂这款游戏',lead:'给《团团守护者》做一张游戏海报。',title:'团团守护者',labels:['基地场景','守护者团团','纸团怪'],captions:['守住森林里的森林基地','守护者','从小路来的纸团怪'],samples:[crop(game,0),hero(),monster()],fields:[['base','基地在哪里','森林'],['direction','纸团怪从哪里来','弯曲的小路'],['style','画风','水彩绘本插画'],['slogan','一句游戏介绍','守住森林里的森林基地']],steps:[['定世界和任务','选择基地环境，说清团团要守护什么。'],['放角色和场景','分别放入基地、团团和纸团怪，看是否互相遮挡。'],['自己加游戏名','标题放在留白处，试试上方和下方两种排法。']],question:'标题盖住团团，还能看清主角吗？',answer:'给文字留空白，让主角和基地都看清。'},
12:{tag:'一张卡，一个对象',lead:'把角色和道具，做成独立素材卡。',title:'团团守护者 · 素材卡',labels:['团团','纸团怪','星光宝石'],captions:['守护基地的主角','沿小路靠近基地','收集后增加能量'],samples:[hero(),monster(),star()],fields:[['style','沿用的画风','水彩绘本插画']],steps:[['接着海报做','带入第11课保存的海报，作为画风参考。'],['一次只画一个','分别准备团团、纸团怪、宝石三张独立图片。'],['加一句用途','写清它在游戏中做什么，再单独下载图片。']],question:'整张海报能直接当成一颗宝石吗？',answer:'程序需要单独的对象图片。画宝石时，只保留宝石。'}
};
for(const n of [5,6,7])imageSpecs[n].samples=[brandSample(n,imageSpecs[n].labels[0])];
for(const n of [8,9])imageSpecs[n].samples=imageSpecs[n].labels.map((label,i)=>brandSample(n,label,i));
imageSpecs[10].samples=[brandSample(10,'背包全貌'),...[['小伞',[1110,170,160,160]],['口袋图书馆',[1090,300,190,100]],['分类盒',[1035,390,260,110]]].map(([label,rect])=>({src:'./assets/brand/course-09-12.webp',rect,label,source:'sample'}))];
imageSpecs[10].fields[0][2]='棕色，三个能打开的格子';
imageSpecs[9].question='只是换成困惑，怎么连人都变成蓝色方块了？';
imageSpecs[9].answer='请AI保留困惑动作，把主角换回黑色短发、橙色上衣、蓝色背带裤的团团。';
// Teaching artwork is independent of the course covers. Each panel has an ivory gutter.
const lessonPanel=(file,i,label)=>({src:'./assets/brand/'+file,rect:[i%2?784:0,i>1?524:0,752,500],size:[1536,1024],label,source:'sample'});
const scene=(i,label)=>lessonPanel('lesson-design-scenes-v2.png',i,label);
const tool=(i,label)=>lessonPanel('lesson-backpack-tools-v2.png',i,label);
export const lessonGamePieces={
 monster:{src:'./assets/brand/lesson-game-pieces-v2.png',rect:[0,180,760,700],size:[1536,1024],label:'纸团怪',source:'sample'},
 star:{src:'./assets/brand/lesson-game-pieces-v2.png',rect:[850,180,680,700],size:[1536,1024],label:'星光宝石',source:'sample'}
};
imageSpecs[5].samples=[scene(0,'深圳云朵冰箱贴')];
imageSpecs[6].samples=[scene(1,'未来深圳：空中公交')];
imageSpecs[7].samples=[scene(2,'举头望明月：独立诗意插图')];
imageSpecs[8].samples=imageSpecs[8].labels.map((label,i)=>lessonPanel('lesson-spring-scenes-v2.png',i,label));
imageSpecs[10].samples=[tool(0,'神奇背包全貌'),tool(1,'独立小伞'),tool(2,'口袋图书馆'),tool(3,'纸屑回收盒')];
imageSpecs[10].fields[0][2]='橙棕色，三个能打开的格子';
imageSpecs[10].fields[5][2]='纸屑回收盒';
imageSpecs[10].captions=['三个格子，各有用途','小伞：下雨时挡雨','口袋图书馆：随时读书','回收盒：收好纸屑'];
imageSpecs[11].labels[0]='森林基地场景';
imageSpecs[11].captions=['弯曲小路通向森林基地','守护森林的主角','沿小路靠近的纸团怪'];
imageSpecs[11].fields.find(x=>x[0]==='slogan')[2]='守住森林基地';
imageSpecs[11].samples=[scene(3,'独立森林基地背景'),brandCharacter,lessonGamePieces.monster];
imageSpecs[12].samples=[brandCharacter,lessonGamePieces.monster,lessonGamePieces.star];
imageSpecs[18]={tag:'给探险队画出自己的样子',lead:'说清外形，一次画一个角色。',title:'森林探险 · 角色设计图',labels:['团团角色图','小飞鸟角色图'],captions:['黑色短发、橙色上衣、蓝色背带裤，完整身体','蓝色羽毛、白色腹部、黄色嘴巴，完整身体'],samples:[{src:'./assets/lesson-quality/forest-sprites.webp',rect:[35,35,340,500],size:[1536,1024],label:'团团角色参考',source:'sample'},{src:'./assets/lesson-quality/forest-sprites.webp',rect:[420,195,335,315],size:[1536,1024],label:'小飞鸟角色参考',source:'sample'}],fields:[['hero','团团的外形','黑色短发、橙色上衣、蓝色背带裤'],['bird','小飞鸟的外形','蓝色羽毛、白色腹部、黄色嘴巴'],['style','两张图共同的画风','温暖的水彩绘本插画']],steps:[['先说长什么样','挑选衣服、颜色和容易记住的特征。'],['一次画一位','选团团或小飞鸟，请AI画出完整身体，背景简单。'],['只改一处','想换配色或动作，用话说清楚要改哪里，其他外形保留。']],question:'角色的脚或翅膀被裁掉了，怎么办？',answer:'请AI把完整身体画出来，四周留一点空白，其他外形保留。'};
imageSpecs[112]={tag:'一张海报，说清一个发明',lead:'把节水提醒牌画清楚，再配上短说明。',title:'教室节水提醒牌',labels:['海报主图','装置细节'],captions:['洗手池上方装着提醒牌，感应孔和提示灯都看得见','放大看：云朵提示灯、水滴感应孔和说明区'],samples:[{src:'./assets/lesson-quality/invention-poster-main.webp',label:'节水提醒牌海报主图',source:'sample'},{src:'./assets/lesson-quality/invention-poster-detail.webp',label:'节水提醒牌装置细节',source:'sample'}],fields:[['user','要帮助谁','洗手后忘记关水龙头的同学'],['problem','要解决什么问题','水一直滴，浪费水'],['device','发明是什么','节水提醒牌'],['place','装在哪里','洗手池上方'],['way','怎样提醒','水滴落下时亮灯，并提示关紧水龙头']],steps:[['先找问题','教室里哪里在浪费水？写清帮助谁、解决什么。'],['画清装置','说明装置外形、放在哪里、怎样提醒，关键部件要看得见。'],['排成海报','把标题、用途和“概念设计”说明放在图外，检查图能支持文字。']],question:'海报画得漂亮，就说明这个发明已经做出来了吗？',answer:'还没有。画的是概念设计，要写清放在哪里、怎样提醒，效果数据不能编。'};
export const imageSpecNumber=l=>l.contentKey==='invention-poster'?112:(l.sourceNumber||l.globalNumber);
// Keep an explicit description of fixed sample pictures so edited text cannot silently mislabel them.
for(const n of [5,6,7,8,9,10,11,12,18,112])for(const image of imageSpecs[n].samples)image.sampleValues=Object.fromEntries(imageSpecs[n].fields.map(([key,,value])=>[key,value]));
function brandDraftSamples(model,n){const m=structuredClone(model),defaults=imageSpecs[n].samples;let changed=false;for(const [i,slot]of(m.slots||[]).entries()){if(slot.image&&!slot.image.ref&&slot.image.source==='sample'&&slot.image.src!==defaults[i]?.src){slot.image=structuredClone(defaults[i]);changed=true;}}if(changed){m.selected=null;m.checked=[];}return m;}
export const gameSpecs={
13:{tag:'让指针和结果说同一件事',lead:'把六个选项，做成一个真的能转的转盘。',example:'名单换成小树、小花、小草、小鸟、小鱼、小鹿。标题改为“森林幸运转盘”。',supported:'六个选项、标题、绿色／蓝色／紫色／粉色',steps:[['写清六项','只用活动名或虚构昵称，六项要不同。'],['亲自转一次','看固定指针和结果文字，应该是同一项。'],['用文字改','改名单、标题或颜色，再转一次。']],checks:['六个选项是我想要的','指针和结果对得上','可以再次转动'],challenge:'连续转几次，同一项会不会再次出现？基础转盘允许重复。'},
14:{tag:'一颗星，一次试玩',lead:'请AI帮你做太空贪吃蛇，再自己试试。',example:'移动慢一点，颜色换成蓝色。',supported:'移动慢一点／快一点、标题、四种主题颜色',steps:[['说清玩法','箭头移动，吃食物加分变长，碰边或自己结束。'],['吃一次，碰一次','试试箭头，再重开，看分数和位置是否重置。'],['换个速度','写“移动慢一点”，比较是否更容易控制。']],checks:['箭头能改变方向','吃食物和碰撞按规则发生','重开回到起点'],challenge:'先用原速度试，再改慢一点。哪一版更适合初学者？'},
15:{tag:'先找球，再开门',lead:'带团团走迷宫，收齐三颗能量球。',example:'标题改为“我的星门迷宫”，颜色换成蓝色。',supported:'标题、绿色／蓝色／紫色／粉色',steps:[['说清怎样赢','收齐三颗能量球，走到星门才获胜。'],['先去门口试','没找齐时门应该关着，撞墙不能穿过去。'],['找到球再回来','看计数和星门变化，再检查重开。']],checks:['墙能挡住团团','收齐三球后门才开','到星门获胜并能重开'],challenge:'先去右下角看看门，再找球。比较收齐前后的变化。'},
16:{tag:'选塔、升级，守住整片森林',lead:'把三种塔放到合适的位置，看子弹命中，再赚金币升级。',example:'初始金币改成300，怪物慢一点。',supported:'标题、主题颜色、开局金币140–600、基地3–20颗心、3–6波、怪物快慢',steps:[['选塔和位置','七处圆台能建塔。豌豆塔连射、冰晶塔减速、星光塔范围攻击。'],['打怪赚金币','按怪物出发，看子弹命中和血条变化。选已建的塔，试试升级或收回。'],['守住六波','怪到基地扣心，守完全部波次才赢。还能暂停、加速或使用星光支援。']],checks:['子弹命中后，怪物血量减少','金币可以建塔、升级和收回','波次、扣心、胜负和重开正常'],challenge:'同样的金币，你会多建一座塔，还是先升级？各试一次。'}
};
export const activeImageVersion=m=>m.versions.find(v=>v.id===m.selected)||null;
export function initialImage(l,draft={}){if(draft.imageStudio?.schema===1)return brandDraftSamples(draft.imageStudio,l.globalNumber);const s=imageSpecs[l.globalNumber],old=draft.templateDesign;return {schema:1,lessonId:l.id,title:old?.title||s.title,author:old?.author||'',palette:'leaf',values:Object.fromEntries(s.fields.map(([k,,v])=>[k,v])),slots:s.labels.map((label,i)=>({label,caption:old?.text?.[i]||s.captions[i],image:old?.files?.[i]?{ref:old.files[i],label:old.files[i].name,source:'external'}:l.globalNumber===112?structuredClone(s.samples[i]):null})),prompt:draft.prompt||l.prompt,revision:l.follow,versions:[],selected:null,recall:true,titlePosition:'top',checked:[],reference:null,legacyText:old?.text?.join('\n')||''};}
export function imagePrompt(l,m){const v=m.values;switch(l.globalNumber){
case 5:return '画'+v.city+'的'+v.shape+'冰箱贴，左边'+v.left+'、中间'+v.middle+'、右边'+v.right+'，都要看清。不写字，城市名我最后手动加。';
case 6:return '保留真实地标'+v.landmark+'，加入想象的'+v.facility+'，在'+v.position+'，能'+v.purpose+'。做成'+v.shape+'冰箱贴，不写字，这是未来想象。';
case 7:return '为李白《静夜思》的“'+v.line+'”配图。人物'+v.action+'，周围'+v.scene+'，感觉'+v.mood+'。不写诗文，最后排版时添加。';
case 8:return '把孟浩然《春晓》画成四格：'+m.slots.map((s,i)=>(i+1)+'.'+s.label+'（'+s.caption+'）').join('；')+'。同一个'+v.character+'，'+v.style+'，第三格用回忆边框表现昨夜，逐格画，不写字。';
case 9:return '团团四种表情：'+m.slots.map(s=>s.caption).join('、')+'，一次一张。保留'+v.body+'，画风统一，不写字。';
case 10:return '团团神奇背包：'+v.appearance+'。三个格子分别放'+v.tool1+'（'+v.use1+'）、'+v.tool2+'（'+v.use2+'）、'+v.tool3+'（'+v.use3+'）。工具各有位置，不写字。';
case 11:return '为《'+m.title+'》画海报：团团守护'+v.base+'基地，纸团怪从'+v.direction+'来。'+v.style+'，主体清楚，给标题留空白，不写字。';
case 18:return '为森林探险分别设计团团和小飞鸟的独立角色图。团团：'+v.hero+'；小飞鸟：'+v.bird+'。共同画风：'+v.style+'。一次画一个角色，完整身体，背景简单，不写字。';
case 112:return '为教室节水提醒牌画一张概念设计海报：帮助'+v.user+'解决'+v.problem+'。装置是'+v.device+'，装在'+v.place+'，用'+v.way+'提醒。画面要看清装置位置和提醒灯，顶部和说明区留白；画面里不要出现任何文字、字母、数字或标签，标题和用途说明由我最后自己排上去；不写已经量产或节水效果数据。';
case 12:return '沿用参考海报的'+v.style+'，分别画团团、纸团怪、星光宝石，一次一个，背景简单，不写字。用途：'+m.slots.map(s=>s.label+'：'+s.caption).join('；')+'。';}}
export function imageSlotPrompt(l,m,index=0){
 const n=l.globalNumber,v=m.values,slot=m.slots[index];if(!slot)return '';
 if(n===112)return index===0?imagePrompt(l,m)+'只画海报主图：装置和洗手池的位置清楚，人物不挡住装置。':'只画提醒牌的正面细节：浅绿色圆角外壳、云朵形提示灯、水滴形感应孔和一块空白说明区。沿用海报主图的画风和装置设计，背景简单，不画人物，不写字。';
 if(n===18)return `请画森林探险的${index===0?'团团':'小飞鸟'}角色图。外形：${index===0?v.hero:v.bird}。${v.style}，${slot.caption}。只画这一个角色，完整身体，四周留白，背景简单或透明，不写字，不画游戏界面，不拼两位角色。`;
 if(n<8)return imagePrompt(l,m);
 if(n===8)return `只画《春晓》的第${index+1}格：“${poems.spring.lines[index]}”。画面是${slot.label}：${slot.caption}。人物保持${v.character}，沿用${v.style}。${index===2?'这是回忆昨夜的风雨，要与清晨的画面区分开。':''}只给一张完整插图，不拼四格，不写诗句。`;
 if(n===9)return `只画团团的“${slot.label}”表情：${slot.caption}。保留${v.body}，画风与参考图一致。只画一个团团，背景简单，不拼表情表，不写字。`;
 if(n===10){if(index===0)return imagePrompt(l,m)+'只画背包全貌，三个格子都能看清。';return `单独画神奇背包里的${v['tool'+index]}，用途是${v['use'+index]}。沿用背包参考图的画风，展示完整工具，背景简单。只画这件工具，不画整个背包，不写字。`;}
 if(n===11){const subject=index===0?`${v.base}基地背景，怪物的来路是${v.direction}，画出通向基地的道路；留出放主角和标题的位置，不画角色`:index===1?'守护者团团，黑色短发、橙色上衣、蓝色背带裤，完整身体，透明背景':'一个纸团怪，完整身体，透明背景';return `为《${m.title}》准备一张独立素材：${subject}。${v.style}，只画这一张素材，不拼海报，不写字。`;}
 return `沿用参考海报的${v.style}，单独画${slot.label}。游戏用途：${slot.caption}。只保留这一个对象，完整身体或外形，透明背景，不拼素材表，不写字。`;
}
export const currentImageSlotPrompt=(l,m,index=0)=>m.slotPrompts?.[index]??imageSlotPrompt(l,m,index);
export function imageSnapshot(m,label,id){const v={id,label,title:m.title,author:m.author,palette:m.palette,values:structuredClone(m.values),slots:structuredClone(m.slots),slotPrompts:structuredClone(m.slotPrompts||{}),recall:m.recall,titlePosition:m.titlePosition,prompt:m.prompt};return {...m,versions:[...m.versions,v],selected:id,checked:[]};}
export function useImageVersion(m,id){const v=m.versions.find(v=>v.id===id);return v?{...m,...structuredClone(v),slotPrompts:structuredClone(v.slotPrompts||{}),schema:1,lessonId:m.lessonId,selected:id,versions:m.versions,checked:[]}:m;}
export function imageProblem(m){if(!m.title.trim())return '给作品起个名字。';if(m.slots.some(s=>!s.image))return '还有图片没放进作品，请先补齐。';if(m.slots.some(s=>!s.caption.trim()))return '每张图配一句文字，别人才能看懂。';if(m.lessonId==='earth-08'&&!m.recall)return '第三格是昨夜的回忆，请加上回忆提示。';if(m.checked.length!==3)return '对照作品，把核对过的三项勾上。';return '';}
export function relatedImage(l,state){const id=l.globalNumber===6?'earth-05':l.globalNumber===12?'earth-11':null;return id?state.artifacts.find(a=>a.lessonId===id&&a.imageStudio):null;}
export const imageSource=i=>i?.source==='bailian'?'AI生成的图片':i?.source==='sample'?'课堂参考插画':i?.source==='manual'?'自己画的图片':'从其他工具带入 · 未核验来源';
export function initialGame(l,draft={}){if(draft.gameStudio?.schema===1)return structuredClone(draft.gameStudio);const settings={title:l.outcome,items:['小芽','小星','小河','小林','小月','小云'],color:'#4a8c71',delay:280,...draft.workspaces?.program};const v={id:'initial',label:draft.workspaces?.program?'原来的程序':'课堂初始程序',settings:structuredClone(settings)};return {schema:1,lessonId:l.id,title:settings.title,prompt:draft.prompt||l.prompt,request:settings.request||gameSpecs[l.globalNumber].example,settings,versions:[v],selected:v.id,tested:null,checked:[]};}
export function gameRequest(l,text,current){
 const next=structuredClone(current),changes=[],clauses=text.trim().split(/[。；\n]+/).map(x=>x.trim()).filter(Boolean);
 if(!clauses.length)return {error:'先写一句想改什么。'};
 for(const clause of clauses){let rest=clause;
  const title=rest.match(/标题(?:改为|改成|换成)[：:]?[“"]([^”"]{1,40})[”"]/);if(title){next.title=title[1];changes.push('标题');rest=rest.replace(title[0],'');}
  const color=rest.match(/(?:颜色(?:换成|改成|改为)|换成)(绿色|蓝色|紫色|粉色)/);if(color){next.color={绿色:'#4a8c71',蓝色:'#568da8',紫色:'#9c82b5',粉色:'#c98992'}[color[1]];changes.push('颜色');rest=rest.replace(color[0],'');}
  const speed=rest.match(/(?:移动)?(慢一点|快一点)/);if(speed&&l.programMode==='snake'){next.delay=speed[1]==='慢一点'?500:180;changes.push('速度');rest=rest.replace(speed[0],'');}
  if(l.programMode==='tower'||l.programMode==='towerPlus'){
   const numberRules=[[/把?(?:初始|开局)金币(?:改成|改为|增加到|换成)(\d+)/,'startingCoins',140,600,'开局金币'],[/把?基地(?:心数|生命|颗心)(?:改成|改为|换成)(\d+)(?:颗心)?/,'baseLives',3,20,'基地心数'],[/把?波数(?:改成|改为|换成)(\d+)(?:波)?/,'waveCount',3,6,'波次']];
   for(const [pattern,key,min,max,label]of numberRules){const found=rest.match(pattern);if(found){const value=Number(found[1]);if(value<min||value>max)return {error:label+'可以选 '+min+'–'+max+'。'};next[key]=value;changes.push(label);rest=rest.replace(found[0],'');}}
   const pace=rest.match(/(?:让)?怪物(?:移动)?(慢一点|快一点)/);if(pace){next.monsterSpeed=pace[1]==='慢一点'?.75:1.2;changes.push('怪物速度');rest=rest.replace(pace[0],'');}
  }
  const list=rest.match(/(?:名单|选项)(?:换成|改成|改为)[：:]?(.+)/);if(list&&l.programMode==='wheel'){const items=list[1].split(/[、，,]/).map(x=>x.trim());if(items.length!==6||new Set(items).size!==6||items.some(x=>!x||x.length>12))return {error:'写六个不同选项，用顿号分开，每项不超过12字。'};next.items=items;changes.push('六个选项');rest=rest.replace(list[0],'');}
  if(rest.replace(/[，,、\s再并且]/g,''))return {error:'这项自由要求已保存，课堂演示暂不能执行。先试本页列出的改动，自由生成待AI接入。'};
 }
 return changes.length?{settings:next,changes:[...new Set(changes)]}:{error:'请按本页示例写一项改动。'};
}
