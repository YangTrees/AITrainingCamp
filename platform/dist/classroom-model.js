import {initialPoem,poemThemes,selectedPoem,validatePoem} from './poem-studio-model.js';

export const classroomIds=['earth-01','earth-13'];
export const classroomTasks={
 'earth-01':[
  ['读一读，选一句','哪一句让你想到自己的学校？点一句你喜欢的。'],
  ['把想法告诉 AI','选三样校园里的东西，把它们写进要求里。'],
  ['找一句想改的','读一遍。哪一句想换个说法？点一下那一句。'],
  ['接着说，改一句','告诉 AI 改哪一句，其他三句先留下。'],
  ['给小诗起个名字','起个名字，也可以署上你的昵称。']
 ],
 'earth-13':[
  ['先转一次','课间活动选什么？转一次，看看指针替你选了哪一项。'],
  ['换成你的六个选项','你想用转盘选什么？写六个你用得上的选项。'],
  ['说清转盘怎么动','把选项、按钮和结果要求一起告诉 AI。'],
  ['试试有没有问题','转一次。指针和下面写的结果，相同吗？'],
  ['加一个自己的想法','你还想怎么改？说一句，再试试效果。'],
  ['把转盘收好','给转盘起个名字，保存前再玩一次。']
 ]
};
export const defaultItems=['跳绳','画画','读书','踢球','下棋','听音乐'];
export const samplePoems=poemThemes.map(t=>({...t,prompt:`帮我写一首四行校园小诗，写到${t.objects.join('、')}。用小学生平时会说的话。`}));
export const poemRequest=t=>samplePoems.find(x=>x.id===t)?.prompt||samplePoems[0].prompt;
export function wheelRequest(items){return `帮我做一个课间活动转盘，里面有${items.join('、')}。上方放一个固定指针。点击“开始”，转盘转动后停下来，在下面写出指针指到的选项。转动时先不能再点开始。停下来以后可以再转一次。`;}
export function initialClassroom(id,draft={}){
 if(draft.classroom?.schema===1&&draft.classroom.lessonId===id)return structuredClone(draft.classroom);
 const base={schema:1,lessonId:id,step:0,done:[],history:[],selected:null,request:'',revision:'',picked:null,kept:null,savedId:null,author:'',title:'',choice:null,line:null,modified:false};
 if(id==='earth-01'){
  const old=initialPoem(draft),v=selectedPoem(old);
  return {...base,theme:old.theme,request:draft.prompt??draft.poemStudio?.prompt??poemRequest(old.theme),revision:'',title:old.title,author:old.author,palette:old.palette,history:old.versions.map(x=>({...x,kind:'poem'})),selected:v?.id||null,legacy:!!v};
 }
 const old=draft.gameStudio,settings={title:'我的课间转盘',items:[...defaultItems],color:'#397c9d',button:'开始',noRepeat:false,...draft.workspaces?.program,...old?.settings};
 return {...base,title:settings.title,items:[...settings.items],settings,request:old?.prompt||wheelRequest(settings.items),history:old?.versions.map(v=>({...v,kind:'wheel',source:'legacy',request:v.request||'从旧游戏草稿带入'}))||[],selected:old?.selected||null,tested:null,spins:[],problemFixed:false,legacy:!!old};
}
export const currentVersion=m=>m.history.find(v=>v.id===m.selected)||null;
export function pushVersion(m,v,id){return {...structuredClone(m),history:[...m.history,{...structuredClone(v),id}],selected:id,kept:null,savedId:null};}
export function poemRevision(v,text){
 if(!v)return {error:'先放入四行诗，再选一句来改。'};
 const match=text.trim().match(/^第([一二三四1234])(?:行|句)(?:改成|换成|改为)[“"「]([^”"」\r\n]+)[”"」][，,]?\s*其他三(?:行|句)(?:先保留|保留|保持原样|不变)[。！!]?$/);
 if(!match)return {error:'这次先试着换一句。点“用一句示范”，把双引号里的话换成你写的新句。'};
 const line='一二三四'.includes(match[1])?'一二三四'.indexOf(match[1]):Number(match[1])-1,replacement=match[2].trim();
 if(!replacement||replacement.length>60)return {error:'新的一句写 1—60 个字就好。'};
 if(v.lines[line]===replacement)return {error:'这句和原来一样。可以保留这版，或者换一句新话。'};
 const lines=[...v.lines];lines[line]=replacement;
 return {kind:'poem',lines,changedLine:line,theme:v.theme,source:v.source==='sample'||v.source==='sample-edited'?'sample-edited':v.source,request:text,label:'我换了一句'};
}
export function validateItems(items){if(items.length!==6||items.some(x=>!x.trim()))return '还没凑齐六个选项，每一格都写一点。';if(items.some(x=>x.trim().length>12))return '选项写短一点，每个最多 12 个字。';return '';}
export function wheelRevision(settings,text){
 if(!text.trim())return {error:'先说一句你想改什么。'};
 const next=structuredClone(settings),changes=[];let rest=text.trim();
 const consume=(re,fn)=>{rest=rest.replace(re,(...args)=>{fn(args);return '';});};
 consume(/(?:把)?(?:标题|名字)(?:改成|改为|换成)[“"「]([^”"」]{1,30})[”"」]/g,a=>{next.title=a[1];changes.push('转盘名字');});
 consume(/(?:把)?(?:按钮|开始按钮)(?:文字|上的字)?(?:改成|改为|换成)[“"「]([^”"」]{1,12})[”"」]/g,a=>{next.button=a[1];changes.push('按钮上的字');});
 consume(/(?:颜色|转盘颜色)(?:改成|改为|换成)(绿色|蓝色|橙色|紫色)/g,a=>{next.color={绿色:'#4b806b',蓝色:'#347a9c',橙色:'#bd713f',紫色:'#8d69a6'}[a[1]];changes.push('转盘颜色');});
 consume(/(?:抽中(?:的)?选项)?(?:本轮|这一轮)?不重复(?:抽取|出现)?|抽过(?:的)?(?:选项)?(?:本轮|这一轮)?(?:先)?不(?:再)?(?:参加|参与)/g,()=>{next.noRepeat=true;changes.push('本轮不重复');});
 consume(/(?:改成|恢复)?(?:每次独立抽取|允许重复)/g,()=>{next.noRepeat=false;changes.push('允许重复');});
 rest=rest.replace(/请|帮我|再|并且|同时|其他(?:地方|部分)?(?:先)?(?:保留|不变)|[\s，,。；;！!、]/g,'');
 if(rest||!changes.length)return {error:'这个改法暂时还不能试。先选“按钮文字”“换颜色”或“不重复”。'};
 if(JSON.stringify(next)===JSON.stringify(settings))return {error:'现在已经是这个设置了，可以直接保留，或换一个想法。'};
 return {settings:next,changes};
}
export function stepProblem(m,step){
 const v=currentVersion(m);
 if(m.lessonId==='earth-01'){
  if(step===0&&!m.choice)return '先选一句你喜欢的，也可以选“我想写别的”。';
  if(step===1&&(!v||validatePoem(v.lines.join('\n'))))return '先看一份示例结果，或带入自己的四行诗。';
  if(step===2&&!Number.isInteger(m.line))return '点一下你想换的那一句。';
  if(step===3&&!m.modified&&m.kept!==m.selected)return '试着换一句，或者点击“保留这一版”。';
 }else{
  if(step===0&&!m.demoSpun)return '先按转盘里的按钮，等它停下来。';
  if(step===1)return validateItems(m.items);
  if(step===2&&!v)return '先按这组要求做出课堂转盘。';
  if(step===3&&m.tested!==m.selected)return '按转盘里的按钮，等它停下来，再看看结果。';
  if(step===3&&!m.inspected)return '看一眼指针和结果，再选你观察到的情况。';
  if(step===4&&!m.modified&&m.kept!==m.selected)return '试一个修改，或者保留这版，继续收好它。';
 }
 return '';
}
export function saveProblem(m){const v=currentVersion(m);if(!v)return '还没有作品，先回到前面的任务做一版。';if(!m.title.trim())return '给作品起一个名字。';if(m.lessonId==='earth-01')return validatePoem(v.lines.join('\n'));if(m.tested!==m.selected)return '这版转盘还没试玩，先转一次再保存。';return '';}
export const sourceText=source=>({'sample':'课堂预置诗稿','sample-edited':'课堂诗稿 · 我改过句子','manual':'自己写的诗','external':'从其他工具带入','legacy':'从旧草稿带入','local-demo':'课堂程序 · 按我的设置调整'}[source]||'来源待确认');
export function validClassroomBackup(m,id){
 if(m?.schema!==1||m.lessonId!==id||!classroomIds.includes(id)||!Array.isArray(m.history)||!m.history.length||m.history.length>200||!Number.isInteger(m.step)||m.step<0||m.step>=classroomTasks[id].length||typeof m.title!=='string'||m.title.length>40||typeof m.author!=='string'||m.author.length>20||typeof m.request!=='string'||m.request.length>3000||typeof m.revision!=='string'||m.revision.length>1000||!Array.isArray(m.done)||m.done.some(x=>!Number.isInteger(x)||x<0||x>=classroomTasks[id].length))return false;
 if(!m.history.every(v=>typeof v.id==='string'&&v.id.length<100&&typeof v.request==='string'&&v.request.length<=3000&&(id==='earth-01'?Array.isArray(v.lines)&&v.lines.every(x=>typeof x==='string')&&!validatePoem(v.lines.join('\n')):v.settings&&Array.isArray(v.settings.items)&&v.settings.items.every(x=>typeof x==='string')&&!validateItems(v.settings.items)&&typeof v.settings.title==='string'&&v.settings.title.length<=40&&/^#[0-9a-fA-F]{6}$/.test(v.settings.color)&&(!v.settings.button||(typeof v.settings.button==='string'&&v.settings.button.length<=12)))))return false;
 return !!currentVersion(m);
}

// Pointer is fixed at the top. Every wedge begins at -90deg before rotation.
export const wheelIndex=(rotation,count=6)=>Math.floor((((360-rotation%360)%360)+1e-8)/(360/count))%count;
export function wheelRotation(rotation,index,count=6){const target=360-(index+.5)*360/count;return rotation+1800+((target-rotation)%360+360)%360;}
