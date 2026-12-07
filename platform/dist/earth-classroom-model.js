import {initialText,currentText,blessings,acrosticCheck,textProblem,factFields,textPrompt} from './text-studio-model.js';
import {initialImage,initialGame,imageSpecs,imageProblem,imagePrompt} from './project-studio-model.js';

export const earthClassroomIds=Array.from({length:16},(_,i)=>`earth-${String(i+1).padStart(2,'0')}`).filter(id=>!['earth-01','earth-13'].includes(id));
export const earthTasks={
 2:[['读出藏起来的祝福','从上往下读每行第一个字，藏着哪句话？'],['选祝福，送给谁','挑四个字，再写一位朋友的昵称。'],['换一句自己的话','首字先留下，把第二行换个说法。'],['再读一遍首字','换了句子，四个字还是原来的祝福吗？'],['保存祝福诗卡','给这份祝福起个名字。']],
 3:[['读通知，找活动时间','通知说什么时候开始？在右边找一找。'],['请 AI 整理三条重点','选一份通知，说清只要时间、地点和要带的东西。'],['回原通知找出处','点一条消息，看看原通知有没有说。'],['删掉多加的消息','礼物和报名在原文里吗？把要删的内容告诉 AI。'],['保存通知重点卡','只留下能在原通知里找到的三条消息。']],
 4:[['看看邀请少了什么','收到这封邀请，你知道什么时候去吗？'],['带上核对过的消息','用第 3 课的重点卡，也可以选一份课堂通知。'],['邀请一位同学','写昵称，选语气，把邀请排出来。'],['换一种说法','试试亲切、活泼或简洁，活动消息要保持不变。'],['核对消息，保存邀请','对照原通知检查时间、地点和要带的东西。']],
 5:[['找三个家乡景物','点开图片，找找莲花山、市民中心和海边栈道。'],['选城市和景物位置','你想介绍哪座城市？三个景物分别放在哪里？'],['放入冰箱贴画面','读读你的要求，再放入示例图或自己的图。'],['检查景物，补上城市名','放大找齐景物，城市名用文字补上。'],['保存我的冰箱贴','看看图和城市名，再保存。']],
 6:[['看看未来城市','哪一处是真实地标，哪一处是新发明？'],['添一处自己的发明','选一个地标，再想一处能帮上忙的新设施。'],['放入未来设计图','把想法写清楚，再放入对应的图片。'],['写清设施的用途','它放在哪里？能帮大家做什么？'],['保存未来家乡','把你的发明和用途一起留下。']],
 7:[['读一句，看一幅画','画里的人在做什么？和“举头望明月”对得上吗？'],['选一句《静夜思》','用自己的话，说清人物、动作和月夜。'],['放入诗句的插图','示例画的是“举头望明月”，也可以换自己的图。'],['把原诗排到图外','读读诗句和作者，看看文字有没有挡住画面。'],['保存古诗卡','图和诗都看清楚了，就保存。']],
 8:[['读懂四格《春晓》','醒来、听鸟、回想风雨、看落花，按顺序读一遍。'],['定下同一个小诗人','四幅画里，人物和画风要认得出来。'],['一格一格放图片','每次选一格，再放入这一格的图片。'],['给昨夜加回忆边框','第三格在回想昨夜，试试加上回忆提示。'],['连起来读，保存绘本','按四句诗的顺序，看看四幅画。']],
 9:[['认一认四种心情','哪张是困惑？哪张是自豪？点开看看动作。'],['记住团团的样子','头发、上衣、背带裤，换表情时要留下什么？'],['四张表情分别做','每次选一种心情，放入对应的图。'],['放大比一比','四张还是同一个团团吗？动作能认出来吗？'],['保存这套表情','给这套表情起个名字。']],
 10:[['看看背包能做什么','找找小伞、书和分类盒，它们各自放在哪里？'],['挑三件需要的工具','校园里什么时候需要帮忙？选三件工具。'],['安排背包和三个格子','放入背包全貌，再分别放入三件工具。'],['给工具配上用途','每件工具写一句：它能帮我做什么？'],['保存我的发明','三个格子、三件工具，都能看清吗？']],
 11:[['一眼看懂游戏海报','团团守着哪里？纸团怪从哪儿来？'],['定基地和守护任务','选基地环境，再给游戏写一句介绍。'],['放进场景、团团和怪物','三张素材分别放好，别挡住主角。'],['让标题别挡住主角','试试标题放上方或下方，选清楚的一版。'],['保存游戏海报','游戏名、主角和基地，都看清了吗？']],
 12:[['看清一张素材卡','团团、纸团怪和宝石，每张只放一个对象。'],['接着海报定画风','可以带入第 11 课海报，照着它统一画风。'],['分别放入三个对象','三张图分别选，别把整张海报放进宝石卡。'],['给每个对象写用途','团团、纸团怪和宝石，在游戏里分别做什么？'],['保存素材卡','三张素材能各自看清，也能单独下载。']],
 14:[['先玩太空贪吃蛇','按开始，再用箭头转个弯。'],['说清蛇怎样动','箭头移动、吃星星变长，碰到哪里会结束？'],['用要求做出一版','读读这组要求，再打开你的课堂程序。'],['换个速度，再试一次','用一句话把速度改慢，比较是否更好控制。'],['检查并保存贪吃蛇','吃一次、碰一次，再重开试试。']],
 15:[['先去看看星门','按开始，用箭头走一走，没找齐球能过门吗？'],['说清怎样才能获胜','先收齐三颗能量球，再走到星门。'],['用要求做出一版','打开你的迷宫，试试墙和星门。'],['换个名字和颜色','说清要改哪里，再打开新的一版。'],['走通迷宫，保存游戏','看看墙、能量球、星门和重开按钮。']],
 16:[['先打一场保卫战','选一种塔，点圆台建造，再按“怪物出发”。看看子弹怎样打中怪物。'],['把想玩的塔防说清楚','三种塔各有什么本领？打怪赚的金币能做什么？'],['打开自己的保卫战','建塔、迎敌、升级，试试自己的布置。'],['换个玩法，再守一次','开局多点金币，或让怪物慢一点。说一句，试试有什么不同。'],['检查并保存保卫战','子弹、升级、扣心和胜负，都按你想的那样发生吗？']]
};
export const earthKind=l=>l.globalNumber<5?'text':l.globalNumber<13?'image':'game';
export function earthGamePrompt(l){return ({14:'帮我做一个太空贪吃蛇。用箭头移动，吃到星星就加分、变长，碰到边界或自己就结束。要能开始和重新开始，重开后分数回到 0。',15:'帮我做一个星门迷宫。用箭头带团团走路，墙不能穿过。收齐三颗能量球，星门才打开；走到星门就赢。重新开始能回到起点。',16:'帮我做一款森林基地保卫战。地图上有七处建塔点，豌豆塔连射、冰晶塔减速、星光塔范围攻击。要能看见子弹飞行、命中和怪物血条。开局240金币、基地10颗心，打怪赚金币，塔能升级和收回。六波怪物中有跑得快的、穿盔甲的和最后的大王。怪到基地扣心，守住全部波次就赢。加上暂停、加速、星光支援和重新开始，不需要我改代码。'})[l.globalNumber];}
export function initialEarth(l,draft={},state={artifacts:[]}){
 const kind=earthKind(l),model=kind==='text'?initialText(l.id,draft,state):kind==='image'?initialImage(l,draft):initialGame(l,draft);
 if(kind==='image'&&(!draft.imageStudio&&!draft.prompt||model.prompt===l.prompt))model.prompt=imagePrompt(l,model);
 if(l.globalNumber===8&&!draft.imageStudio&&!draft.templateDesign)model.recall=false;
 if(kind==='game'&&(!draft.gameStudio&&!draft.prompt||model.prompt===l.prompt))model.prompt=earthGamePrompt(l);
 if(l.globalNumber===16&&model.towerEdition!==2){if(model.prompt==='帮我做一款基地保卫战。有三个建塔位置，最多放两座塔。纸团怪沿小路分两波走来，走到基地就扣心。守住两波算赢，心扣完就结束，可以重新开始。'||model.prompt==='从头做一款《森林基地保卫战》塔防小游戏：三处固定位置，最多放两座守护塔，纸团怪沿小路分两波靠近基地，基地初始三颗心。塔会自动阻挡；怪走到基地扣心，两波结束且还有心则赢，心用完则输。能重开，给我可试玩预览，不要求我写代码。')model.prompt=earthGamePrompt(l);model.towerEdition=2;model.tested=null;model.checked=[];}
 const newAdventure=[14,15].includes(l.globalNumber)&&model.adventureEdition!==3;if(newAdventure){model.adventureEdition=3;model.tested=null;model.checked=[];}
 const old=draft.earthClassroom,ui={schema:1,step:0,done:[],slot:0,mobilePane:'work',...structuredClone(old||{})};
 ui.step=Number.isInteger(ui.step)?Math.max(0,Math.min(earthTasks[l.globalNumber].length-1,ui.step)):0;
 ui.slot=Number.isInteger(ui.slot)?Math.max(0,Math.min((model.slots?.length||1)-1,ui.slot)):0;
 ui.done=Array.isArray(ui.done)?ui.done.filter(n=>Number.isInteger(n)&&n>=0&&n<earthTasks[l.globalNumber].length):[];
 if(newAdventure)ui.demoPlayed=false;
 return {model,ui};
}
export function sampleImageModel(l,m){const s=imageSpecs[l.globalNumber];return {...structuredClone(m),title:s.title,author:'',values:Object.fromEntries(s.fields.map(([key,,value])=>[key,value])),slots:s.labels.map((label,i)=>({label,caption:s.captions[i],image:structuredClone(s.samples[i])})),recall:true,titlePosition:'top'};}
export function imageChoiceIssues(l,m,prospective=false){
 const n=l.globalNumber,physical={5:['city','shape','left','middle','right'],6:['landmark','facility','position','shape'],7:['line','action','scene'],8:['character','style'],9:['body'],10:['appearance','tool1','tool2','tool3'],11:['base','direction','style'],12:['style'],112:['device','place','way']}[n]||[];
 return m.slots.flatMap((slot,index)=>{if(slot.image?.source!=='sample'&&!(prospective&&!slot.image))return [];
  const keys=n===18?['style',index===0?'hero':'bird']:n===10&&index>0?['tool'+index]:n===11&&index>0?['style']:physical;
  const changes=keys.flatMap(key=>{const field=imageSpecs[n].fields.find(([k])=>k===key),expected=slot.image?.sampleValues?.[key]??field?.[2];return expected!==undefined&&m.values[key]?.trim()!==String(expected).trim()?[{key,label:field?.[1]||'画面内容',expected:String(expected),actual:m.values[key]||''}]:[];});
  return changes.length?[{slot:index,label:slot.label,changes,message:`“${slot.label}”参考图里的${changes[0].label}是“${changes[0].expected}”，你写的是“${changes[0].actual}”。`}]:[];
 });
}
export function restoreImageReferenceChoices(l,m){const next=structuredClone(m),issues=imageChoiceIssues(l,m,true);for(const issue of issues){for(const change of issue.changes)next.values[change.key]=change.expected;if(next.slotPrompts)delete next.slotPrompts[issue.slot];}next.prompt=imagePrompt(l,next);next.selected=null;next.checked=[];return next;}
export function imageChoiceProblem(l,m){const issue=imageChoiceIssues(l,m)[0];return issue?issue.message+'换入对应的图片，或按参考内容练习。':'';}
export function earthStepProblem(l,m,ui,step){const n=l.globalNumber,kind=earthKind(l),v=kind==='text'?currentText(m):null;
 if(kind==='text'){
  if(step===0&&n===2&&ui.answer!=='快乐学习')return '从上往下读首字，再选一次。';
  if(step===0&&n===3&&ui.answer!=='10月10日14:00')return '在原通知里找找开始时间。';
  if(step===0&&n===4&&ui.answer!=='时间')return '这封邀请没有说什么时候开始。再看看。';
  if(n===2&&step===1&&(!v||v.blessing!==m.blessing))return '先看这句祝福的示例诗，或放入自己的四行诗。';
  if(n===2&&step===2&&(!v||ui.kept!==m.selected&&ui.revised!==m.selected))return '换一句试试，或保留这一版。';
  if(n===2&&step===3&&(!v||acrosticCheck(v.lines,v.blessing).some(x=>!x.ok)))return '有一行的首字变了，先改回祝福里的字。';
  if(n===3&&step===1&&!v)return '先打开待核对的重点卡。';
  if(n===3&&step===2&&(!ui.evidence?.length||(v?.facts||[]).some(f=>f.keep&&!factFields.some(([key])=>key===f.key)&&!ui.evidence.includes(f.key))))return '点开礼物和报名，分别回原通知找找出处。';
  if(n===3&&step===3)return textProblem({...m,title:m.title||'重点卡'});
  if(n===4&&step===2&&!v)return '先把邀请排出来。';
  if(n===4&&step===3&&(!v||ui.kept!==m.selected&&ui.revised!==m.selected))return '试一种新语气，或保留这一版。';
 }else if(kind==='image'){
  if(step===1&&imageSpecs[n].fields.some(([key])=>!m.values[key]?.trim()))return '把这一步的想法写完整。';
  if(step===2&&m.slots.some(s=>!s.image))return '还有画面没放图，选中空着的那一张再放入。';
  if(step===2)return imageChoiceProblem(l,m);
  if(step===3&&n===8&&!m.recall)return '第三格在回想昨夜，给它加上回忆提示。';
 }else{
  if(step===0&&!ui.demoPlayed)return '先按开始，再用箭头或建塔按钮试一试。';
  if(step===2&&!ui.built)return '先打开这一版课堂程序。';
  if(step===3&&m.tested!==m.selected)return '改过以后，按开始再玩一次。';
 }
 return '';
}
export function earthSaveProblem(l,m){const kind=earthKind(l);if(kind==='text')return textProblem(m);if(kind==='image')return imageChoiceProblem(l,m)||imageProblem(m);if(!m.title.trim())return '给游戏起个名字。';if(m.tested!==m.selected)return '先按开始，试玩当前这一版。';if(m.checked.length!==3)return '把实际检查过的三项勾上。';return '';}
export function noticeRevision(v,request){
 if(!v)return {error:'先打开重点卡。'};
 if(!/^(?:请)?删(?:去|掉)(?:原文(?:没说|没有说)的)?(?:礼物(?:和|、|与)报名|礼物|报名)(?:[，,]只保留(?:时间、地点和要带的东西|三条重点))?[。！!]?$/u.test(request.trim()))return {error:'这次试着说“删掉礼物和报名，只保留三条重点”。'};
 const remove=['gift','signup'].filter(key=>request.includes(key==='gift'?'礼物':'报名'));
 return {...structuredClone(v),facts:v.facts.map(f=>({...f,keep:remove.includes(f.key)?false:f.keep})),source:'sample-edited',request,label:'删去多加的消息'};
}
export function invitationTone(request){const m=request.trim().match(/^(?:请)?(?:语气)?(?:改成|换成|写得)(亲切|活泼|简洁)(?:一点)?(?:[，,](?:时间、地点和要带的东西|活动消息)(?:保持)?不变)?[。！!]?$/);return m?m[1]:null;}
export const textBuildProblem=m=>m.kind==='acrostic'?!blessings.some(b=>b.words===m.blessing)?'这句祝福还没有示例诗。可以复制要求到自己的工具，再放入四行诗。':m.prompt.trim()!==textPrompt(m)?'这份示例按上面的祝福和昵称准备。点“按选择填写要求”，或把自己的结果放进来。':'':'';
