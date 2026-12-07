import {classroomFrame} from './classroom-frame.js';
import {classroomIcon as icon,lessonPortrait,deskFriends,paperDocument} from './classroom-art.js';
import {escapeHtml as e,draftFor,patchDraft,changeState,readState} from './state.js';
import {classroomTasks,currentVersion,samplePoems,poemRequest,pushVersion,poemRevision,validateItems,wheelRequest,wheelRevision,stepProblem,saveProblem,sourceText,validClassroomBackup} from './classroom-model.js';
import {storeFile} from './local-files.js';
import {validatePoem} from './poem-studio-model.js';
import {wheelDocument} from './classroom-wheel.js';

const isPoem=m=>m.lessonId==='earth-01';
const sourceLabel=source=>({'sample':'示例诗','sample-edited':'示例改写','manual':'自己写的诗','external':'带入的诗','legacy':'原来的作品','local-demo':'课堂转盘'}[source]||'来源待确认');
const url=(m,n)=>`lesson/${m.lessonId}/task/${n}`;
const actionIcon={next:'arrow',back:'back',other:'pencil','poem-load':'spark','poem-import':'book','poem-revise':'spark','revision-template':'chat','show-demo':'play',keep:'heart','wheel-build':'spark','wheel-revise':'spark','inspect-good':'check','inspect-bad':'eye',save:'folder',download:'download',card:'download',resume:'pencil',backup:'folder'};
const button=(text,action,kind='',extra='')=>`<button class="cl-button ${kind}" data-action="${action}" ${extra}>${actionIcon[action]?icon(actionIcon[action]):''}<span>${text}</span></button>`;
const field=(name,label,value,placeholder='',max=1000,rows=3)=>`<label class="cl-field"><span>${label}</span><textarea data-field="${name}" maxlength="${max}" rows="${rows}" placeholder="${e(placeholder)}">${e(value)}</textarea></label>`;
const input=(name,label,value,max=40)=>`<label class="cl-field"><span>${label}</span><input data-field="${name}" maxlength="${max}" value="${e(value)}"></label>`;
function requestBox(value,name='request'){return field(name,name==='revision'?'我想这样改':'我想这样说',value,name==='revision'?'写下你想改的地方':'',1000,name==='revision'?3:4);}
const theme=m=>samplePoems.find(t=>t.id===m.theme)||samplePoems[0];
function poemPaper(m,v,{selectable=false,before=false}={}){
 return `<article class="cl-paper ${before?'cl-before':''}" aria-label="${before?'修改前的诗':'当前小诗'}"><div class="cl-paper-top">${icon('book')}${before?'修改前':'我的校园诗集'}${icon('spark')}</div><h2 data-live-title>${e(m.title||'还没起名字的小诗')}</h2><div class="cl-lines">${v?v.lines.map((line,i)=>selectable?`<button class="cl-line ${m.line===i?'chosen':''}" data-line="${i}" aria-pressed="${m.line===i}"><small>${i+1}</small>${e(line)}${m.line===i?'<span class="cl-line-mark">想改这句</span>':''}</button>`:`<p class="${v.changedLine===i&&!before?'cl-changed':''}">${e(line)}${v.changedLine===i&&!before?'<small>这一句变了</small>':''}</p>`).join(''):'<div class="cl-empty-poem"><span aria-hidden="true">✎</span><p>你的四行小诗<br>会留在这里</p></div>'}</div><footer><span data-live-author>${e(m.author||'校园小诗')}</span><span aria-hidden="true">❋</span></footer></article>`;
}
function examplePoems(m){return `<div class="cl-example-pair">${[{name:'读一读',lines:['美丽校园风景好','快乐成长每一天','书包承载着梦想','我们一起向未来']},{name:'换一种说法',lines:samplePoems[0].lines}].map((v,j)=>`<article class="cl-example-poem"><span class="cl-tag">课堂示例 ${j+1}</span><h3>${v.name}</h3>${v.lines.map((line,i)=>`<button data-choice="${j}-${i}" aria-pressed="${m.choice===`${j}-${i}`}">${e(line)}${m.choice===`${j}-${i}`?'<span>✓</span>':''}</button>`).join('')}</article>`).join('')}</div>`;}
function stage(m,step){const v=currentVersion(m);
 if(isPoem(m)){
  if(step===0)return examplePoems(m);
  const prev=v?.changedLine!==undefined?m.history[Math.max(0,m.history.findIndex(x=>x.id===v.id)-1)]:null;
  return `<div class="cl-work-heading"><span class="cl-tag">${v?sourceLabel(v.source):'我的作品区'}</span>${v?`<span class="cl-caption">第 ${m.history.findIndex(x=>x.id===v.id)+1} 版</span>`:''}</div>${poemPaper(m,v,{selectable:step===2})}${step===3&&prev?`<details class="cl-compare" open><summary>刚才改了哪里？</summary><div class="cl-diff"><span>原来</span><p>${e(prev.lines[v.changedLine])}</p><span>现在</span><p>${e(v.lines[v.changedLine])}</p></div></details>`:''}${v&&step>=3?versionPicker(m):''}`;
 }
 const demo=step===0,settings=demo?{title:'课间活动选什么',items:['跳绳','画画','读书','踢球','下棋','听音乐'],color:'#397c9d',button:'开始',noRepeat:false}:v?.settings;
 return `<div class="cl-work-heading"><span class="cl-tag">${demo?'先玩一遍 · 课堂示例':v?'我的转盘':'我的作品区'}</span></div>${settings?'<div class="cl-wheel-holder" data-wheel-holder></div>':`<div class="cl-empty-work"><div class="cl-mini-wheel" aria-hidden="true">✦</div><h2>这六个选项，会变成你的转盘</h2><div class="cl-item-chips">${m.items.map(x=>`<span>${e(x||'待填写')}</span>`).join('')}</div><p>在左边说清要求，再把它做出来。</p></div>`}${!demo&&v?`${versionPicker(m)}<p class="cl-stage-caption" data-test-state>${m.tested===m.selected?'已试玩':'先转一次'}</p>`:''}<div class="cl-spin-log" data-spin-log>${m.spins?.filter(x=>x.version===m.selected).slice(-3).map(x=>`<span>${e(x.label)}</span>`).join('')||''}</div>`;
}
function versionPicker(m){return `<label class="cl-version"><span>我的版本</span><select data-version aria-label="我的版本">${m.history.map((v,i)=>`<option value="${e(v.id)}" ${v.id===m.selected?'selected':''}>第 ${i+1} 版 · ${e(v.label||'保留的作品')}</option>`).join('')}</select></label>`;}
function hints(m,step){const all=isPoem(m)?[
 null,
 ['看个例子','“写四行，写到小树、书包和铃声。”'],
 ['不知道改哪句？','比如“书包承载着梦想”，可以换成书包里真的装着的东西。'],
 ['看看怎么说','第三行改成“书包里装着我的新画笔”，其他三行保留。'],
 ['想不到名字？','从诗里挑几个词试试：《铃声响了》《书包里的早晨》。']
 ]:[
 null,
 ['选项可以写什么？','跳绳、画画、读书，也可以换成故事名或游戏角色。'],
 ['还要说清什么？','点哪个按钮开始？停下来显示什么？转动时能不能再点？'],
 null,
 ['试个新规则','说“本轮不重复”，再连续转两次，看看抽过的选项还会不会出现。'],
 null
 ];const hint=all[step];return hint?`<details class="cl-hint"><summary>${hint[0]}</summary><p>${hint[1]}</p></details>`:'';}
function poemControls(m,step){const t=theme(m),v=currentVersion(m);
 if(step===0)return `${button('我想写别的','other')}<div class="cl-goals"><strong>这节课要做</strong><ul><li>写一首四行诗</li><li>换一句自己想说的话</li><li>做成一张诗卡</li></ul></div>`;
 if(step===1)return `<div class="cl-theme-list">${samplePoems.map(x=>`<button data-theme="${x.id}" aria-pressed="${x.id===m.theme}"><span>${e(x.mark)}</span><strong>${x.name}</strong><small>${x.objects.join(' · ')}</small></button>`).join('')}</div>${requestBox(m.request)}${button('看示例诗','poem-load','primary')}${m.request!==poemRequest(m.theme)?button('用示例要求','poem-template'):''}<details class="cl-import"><summary>我有自己的四行诗</summary>${field('importText','粘贴四行，每句单独一行',m.importText||'','',244,4)}<label class="cl-field"><span>这首诗从哪里来？</span><select data-field="importSource"><option value="external" ${m.importSource!=='manual'?'selected':''}>从其他工具带入</option><option value="manual" ${m.importSource==='manual'?'selected':''}>我自己写的</option></select></label>${button('放进我的作品区','poem-import')}</details>`;
 if(step===2)return `<div class="cl-quote"><span>我选的是</span><p data-line-text>${e(v?.lines[m.line]||'')}</p></div>${field('reason','想怎么改？（选填）',m.reason||'','比如：我想写我书包里的画笔',180)}${button('看一句示范','show-demo')}<div data-inline-demo ${m.showDemo?'':'hidden'}><div class="cl-demo-pair"><p><small>原来</small>书包承载着梦想</p><p><small>接着说</small>第三行改成“书包里装着我的新画笔”，其他三行先保留。</p><p><small>改后</small>书包里装着我的新画笔</p></div></div>`;
 if(step===3)return `${requestBox(m.revision,'revision')}<div class="cl-actions">${button('用一句示范','revision-template')}${button('改好看看','poem-revise','primary')}</div>${button('保留这一版','keep')}`;
 return `${input('title','诗的名字',m.title,30)}${input('author','你的昵称（选填）',m.author,20)}${button('保存诗卡','save','primary')}`;
}
function wheelControls(m,step){
 if(step===0)return `<div class="cl-goals"><strong>这节课要做</strong><ul><li>做一个六格转盘</li><li>试玩，核对指针和结果</li><li>改改颜色或抽取规则</li></ul></div>`;
 if(step===1)return `${input('title','转盘叫什么？',m.title,30)}<div class="cl-six">${m.items.map((x,i)=>`<label class="cl-field"><span>选项 ${i+1}</span><input data-item="${i}" value="${e(x)}" maxlength="12"></label>`).join('')}</div>${new Set(m.items).size<6?'<p class="cl-caption">相同选项会占两格。</p>':''}<p class="cl-caption">选项写活动名或昵称。</p>`;
 if(step===2)return `${requestBox(m.request)}${button('制作转盘','wheel-build','primary')}<details class="cl-import"><summary>查看演示规则</summary><p>这次先做六格转盘。后面可以改按钮、颜色和抽取规则。</p>${button('用示例要求','wheel-template')}</details>`;
 if(step===3)return `<div class="cl-actions">${button('结果对得上','inspect-good',m.inspected==='same'?'selected':'')}${button('结果没对上','inspect-bad',m.inspected==='different'?'selected':'')}</div><details class="cl-import" ${m.problemFixed?'open':''}><summary>试着改一个出错的例子</summary><div class="cl-problem"><span class="cl-tag">出错示例</span><p>指针指着 <b>跳绳</b></p><p>屏幕却写 <b>${m.problemFixed?'跳绳':'画画'}</b></p></div>${field('problemRequest','怎么告诉 AI？',m.problemRequest||'','我点了……，看到……，希望……',500)}<div class="cl-actions">${button('用一句示范','problem-template')}${button('看修改后的示例','fix-problem')}</div></details>`;
 if(step===4)return `${requestBox(m.revision,'revision')}<div class="cl-prompt-chips">${[['按钮改成“帮我选一个”','按钮文字'],['颜色换成蓝色','换颜色'],['本轮不重复','不重复']].map(([text,label])=>`<button data-fill="${e(text)}">${label}<span>＋</span></button>`).join('')}</div><div class="cl-actions">${button('看看效果','wheel-revise','primary')}${button('保留这一版','keep')}</div>`;
 return `${input('title','作品名字',m.title,30)}${button('保存我的转盘','save','primary')}`;
}
export function renderClassroom(l,m,step){
 const tasks=classroomTasks[l.id];
 return classroomFrame(l,m,tasks,step,`${isPoem(m)?poemControls(m,step):wheelControls(m,step)}${hints(m,step)}`,stage(m,step),{game:!isPoem(m)});
}
export function mountClassroom(root,l,initial,step,{go,toast}){
 let m=initial,closed=false,frame=null,token=crypto.randomUUID(),frameVersion=m.selected,spinning=false,saving=false;
 m.step=step;const poem=isPoem(m),tasks=classroomTasks[l.id];
 const note=text=>{if(!closed)root.querySelector('[data-feedback]').textContent=text;};
 const persist=()=>{const r=patchDraft(l.id,{classroom:m});const el=root.querySelector('[data-save-state]');if(el)el.textContent=r.persisted?'已保存到本设备':'暂存于本页面，请下载备份';return r;};
 const repaint=(showWork=false)=>{if(showWork)m.mobilePane='work';persist();go(url(m,step));};
 const mark=()=>{if(!m.done.includes(step))m.done.push(step);};
 const add=v=>{m=pushVersion(m,v,crypto.randomUUID());persist();};
 const mountWheel=()=>{if(poem)return;const settings=step===0?{title:'课间活动选什么',items:['跳绳','画画','读书','踢球','下棋','听音乐'],color:'#397c9d',button:'开始',noRepeat:false}:currentVersion(m)?.settings;
  const holder=root.querySelector('[data-wheel-holder]');if(!holder||!settings)return;frameVersion=m.selected;frame=document.createElement('iframe');frame.title=step===0?'先试玩课间活动转盘':'我的转盘实际程序';frame.setAttribute('sandbox','allow-scripts');frame.srcdoc=wheelDocument(settings,token);holder.append(frame);
 };
 const listener=ev=>{if(closed||!frame||ev.source!==frame.contentWindow||ev.data?.token!==token)return;
  if(ev.data.type==='wheel-start')spinning=true;
  if(ev.data.type==='wheel-result'){
   spinning=false;if(step===0)m.demoSpun=true;else{m.tested=frameVersion;m.spins=[...(m.spins||[]),{version:frameVersion,label:String(ev.data.label),index:ev.data.index,rotation:ev.data.rotation}].slice(-60);const el=root.querySelector('[data-test-state]');if(el)el.textContent='已试玩';}
   persist();note(step===0?'接下来，做一个自己的转盘。':`这次选中“${ev.data.label}”。看看指针，也停在这一格吗？`);
   const log=root.querySelector('[data-spin-log]');if(log&&step!==0)log.innerHTML=m.spins.filter(x=>x.version===m.selected).slice(-3).map(x=>`<span>${e(x.label)}</span>`).join('');
  }
  if(ev.data.type==='wheel-reset')spinning=false;
 };
 window.addEventListener('message',listener);mountWheel();
 root.querySelectorAll('[data-field]').forEach(el=>el.addEventListener('input',()=>{m[el.dataset.field]=el.value;if(el.dataset.field==='title'){root.querySelectorAll('[data-live-title]').forEach(x=>x.textContent=m.title||'还没起名字的小诗');frame?.contentWindow.postMessage({type:'wheel-title',token,title:m.title},'*');}if(el.dataset.field==='author')root.querySelectorAll('[data-live-author]').forEach(x=>x.textContent=m.author||'校园小诗');persist();}));
 root.querySelectorAll('[data-item]').forEach(el=>el.addEventListener('input',()=>{m.items[Number(el.dataset.item)]=el.value;m.request=wheelRequest(m.items);persist();const chip=root.querySelectorAll('.cl-item-chips span')[Number(el.dataset.item)];if(chip)chip.textContent=el.value||'待填写';}));
 root.querySelectorAll('[data-pane]').forEach(el=>el.onclick=()=>{m.mobilePane=el.dataset.pane;root.querySelector('.cl-app').dataset.mobilePane=m.mobilePane;persist();});
 root.querySelectorAll('[data-choice]').forEach(el=>el.onclick=()=>{m.choice=el.dataset.choice;repaint();});
 root.querySelectorAll('[data-theme]').forEach(el=>el.onclick=()=>{m.theme=el.dataset.theme;m.request=poemRequest(m.theme);if(!currentVersion(m))m.title=theme(m).name;repaint();});
 root.querySelectorAll('[data-line]').forEach(el=>el.onclick=()=>{m.line=Number(el.dataset.line);m.revision='';repaint();});
 root.querySelectorAll('[data-fill]').forEach(el=>el.onclick=()=>{m.revision=el.dataset.fill;repaint();});
 root.querySelector('[data-version]')?.addEventListener('change',ev=>{m.selected=ev.target.value;m.kept=null;if(!poem){m.settings=structuredClone(currentVersion(m).settings);m.title=m.settings.title;m.tested=m.spins?.some(x=>x.version===m.selected)?m.selected:null;}repaint();});
 const move=n=>{if(spinning){note('等转盘停下来，再换任务。');return;}if(n>step){const error=stepProblem(m,step);if(error){note(error);return;}mark();}m.step=n;m.mobilePane=n===0?'work':'request';persist();go(url(m,n));};
 root.querySelectorAll('[data-task]').forEach(el=>el.onclick=()=>{const n=Number(el.dataset.task),max=Math.max(step,...m.done.map(x=>x+1));if(n>max){note('先完成当前任务。');return;}if(n===step)return;move(n);});
 const handlers={
  next:()=>move(step+1),back:()=>move(step-1),courses:()=>go('courses'),other:()=>{m.choice='own';repaint();},
  'poem-template':()=>{m.request=poemRequest(m.theme);repaint();},
  'show-demo':()=>{m.showDemo=true;root.querySelector('[data-inline-demo]').hidden=false;persist();},
  'poem-load':()=>{const t=theme(m);if(m.request.trim()!==t.prompt){persist();note('这次只能看选中主题的示例。点“用示例要求”再试，或在下方放入自己的四行诗。');return;}add({kind:'poem',lines:[...t.lines],theme:t.id,source:'sample',label:t.name,request:m.request});m.title=t.name;repaint(true);},
  'poem-import':()=>{const err=validatePoem(m.importText);if(err){note(err);return;}add({kind:'poem',lines:m.importText.trim().split(/\r?\n/).map(x=>x.trim()),source:m.importSource||'external',label:'我带入的诗',request:m.request});repaint(true);},
  'revision-template':()=>{const n=['一','二','三','四'][Number.isInteger(m.line)?m.line:2],replacement=m.reason?.trim()||theme(m).replacement;m.revision=`第${n}行改成“${replacement}”，其他三行先保留。`;repaint();},
  'poem-revise':()=>{const v=poemRevision(currentVersion(m),m.revision);if(v.error){note(v.error);return;}add(v);m.modified=true;repaint(true);},
  keep:()=>{m.kept=m.selected;persist();note('已保留这一版。');},
  'wheel-template':()=>{m.request=wheelRequest(m.items);repaint();},
  'wheel-build':()=>{const err=validateItems(m.items);if(err){note(err);return;}if(m.request.trim()!==wheelRequest(m.items)){persist();note('你编辑的要求已保存。当前课堂程序只执行标准提示词中的规则，点击“用示例要求”可试做；自由生成尚未接入。');return;}const settings={title:m.title.trim()||'我的课间转盘',items:m.items.map(x=>x.trim()),color:'#397c9d',button:'开始',noRepeat:false};add({kind:'wheel',settings,source:'local-demo',label:'我的六个选项',request:m.request});m.settings=settings;m.title=settings.title;m.tested=null;m.inspected=null;repaint(true);},
  'inspect-good':()=>{if(m.tested!==m.selected){note('先转一次，等它停下来再观察。');return;}m.inspected='same';persist();note('指针和结果相同。');},
  'inspect-bad':()=>{if(m.tested!==m.selected){note('先实际转一次再观察。');return;}m.inspected='different';persist();note('再转一次确认，或打开下面的出错示例。');},
  'problem-template':()=>{m.problemRequest='我点了“开始”，指针指着“跳绳”，结果却写“画画”。请让结果和指针指到的选项相同。';repaint();},
  'fix-problem':()=>{if(!m.problemRequest?.includes('指针')||!m.problemRequest?.includes('结果')){note('说清指针停在哪里、结果写了什么，再说希望怎样。');return;}m.problemFixed=true;persist();repaint();},
  'wheel-revise':()=>{if(spinning){note('等转盘停下来再改。');return;}const v=currentVersion(m);if(!v){note('先做出转盘。');return;}const result=wheelRevision(v.settings,m.revision);if(result.error){persist();note(result.error);return;}add({kind:'wheel',settings:result.settings,source:'local-demo',request:m.revision,label:result.changes.join('、')});m.settings=result.settings;m.title=result.settings.title;m.tested=null;m.inspected=null;m.modified=true;repaint(true);},
  save:async()=>{if(saving)return;if(spinning){note('等转盘停下来再保存。');return;}const err=saveProblem(m);if(err){note(err);return;}saving=true;const submit=root.querySelector('[data-action="save"]');submit.disabled=true;let file;try{const content=poem?currentVersion(m).lines.join('\n'):wheelDocument({...currentVersion(m).settings,title:m.title});file=await storeFile(new File([content],m.title+(poem?'.txt':'.html'),{type:poem?'text/plain':'text/html'}));}catch(error){note('作品文件未能保存：'+error.message);saving=false;submit.disabled=false;return;}if(closed)return;mark();const v=currentVersion(m),createdAt=new Date().toISOString(),id=crypto.randomUUID();m.savedId=id;persist();const artifact={id,lessonId:l.id,track:l.track,title:m.title,createdAt,prompt:m.request,classroom:structuredClone(m),recordKind:'classroom-project',files:[file],templateDesign:{schema:3,title:m.title,author:m.author,text:[poem?v.lines.join('\n'):v.settings.items.join('、')],labels:[poem?'我的小诗':'我的转盘'],files:{},sources:{0:sourceText(v.source)}},workspaces:{},checks:[],reflection:'',contentVersion:l.contentVersion,provenance:v.source};if(poem)artifact.poemStudio={schema:1,title:m.title,author:m.author,palette:'leaf',theme:m.theme,prompt:m.request,revision:m.revision,versions:structuredClone(m.history),selected:m.selected,checks:[]};else artifact.gameStudio={schema:1,lessonId:l.id,title:m.title,prompt:m.request,request:m.revision,settings:structuredClone(v.settings),versions:structuredClone(m.history),selected:m.selected,tested:m.tested,checked:[]};patchDraft(l.id,{templateDesign:artifact.templateDesign,files:[...(draftFor(l.id).files||[]),file]});const r=changeState(s=>{s.artifacts.unshift(artifact);s.progress[l.id]={status:'completed',completedAt:createdAt,contentVersion:l.contentVersion,completionMode:'classroom-practice',source:v.source};s.lastLesson=l.id;});go(`work/${id}`);toast(r.persisted?'已保存。':'浏览器只暂存了作品，请立即下载。');}
 };
 root.querySelectorAll('[data-action]').forEach(el=>el.onclick=()=>handlers[el.dataset.action]?.());
 persist();return()=>{closed=true;window.removeEventListener('message',listener);frame?.remove();};
}
export function classroomThumbnail(a){const m=a.classroom,v=currentVersion(m);return `<div class="cl-thumbnail">${isPoem(m)?`<span>✎</span><p>${e(v?.lines[0]||'校园小诗')}</p>`:`<span class="cl-mini-wheel">✦</span><p>${e(v?.settings.items.slice(0,3).join(' · '))}</p>`}<small>${e(sourceLabel(v?.source))}</small></div>`;}
export function renderClassroomWork(a){
 const m=a.classroom,v=currentVersion(m),poem=isPoem(m);
 return `<div class="cl-saved"><a class="cl-saved-back" href="#works">${icon('back')} 我的作品</a>
 <header class="cl-saved-header">${lessonPortrait(m)}<div class="cl-saved-heading"><span class="cl-tag">第 ${poem?'01':'13'} 课 · ${e(sourceLabel(v?.source))}</span><h1>${e(a.title)}</h1><p data-local-state></p></div><img class="cl-saved-friend" src="./assets/brand/diandian.webp" alt="点点"></header>
 <div class="cl-saved-grid"><section class="cl-saved-stage">${poem?poemPaper(m,v):'<div class="cl-wheel-holder" data-saved-wheel></div>'}</section>
 <aside class="cl-saved-tools"><div class="cl-saved-tools-mark">${icon('folder')}</div><h2>下载作品</h2>
 ${poem?button('下载诗卡','card','primary'):button('下载转盘','download','primary')}${button('继续编辑','resume')}
 <details class="cl-history"><summary>更多保存方式</summary>${poem?button('下载文字','download'):''}${button('下载编辑备份','backup')}
 <p>换设备时，下载这份备份，再到另一台设备打开本课、导入备份。</p><label class="cl-backup-label">导入编辑备份<input type="file" data-restore accept=".json,application/json"></label><p data-restore-status role="status"></p></details>
 <details class="cl-history"><summary>修改记录</summary><ol>${m.history.map((x,i)=>`<li><b>第 ${i+1} 版 · ${e(x.label)}</b><p>${e(x.request||'从旧草稿带入')}</p><small>${e(sourceText(x.source))}</small></li>`).join('')}</ol></details>
 </aside></div></div>`;
}
function download(name,text,type='text/plain;charset=utf-8'){const blob=new Blob([text],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
export function mountClassroomWork(root,a,{go}){const m=a.classroom,v=currentVersion(m),poem=isPoem(m);let frame;
 const stored=readState().artifacts.some(x=>x.id===a.id);root.querySelector('[data-local-state]').textContent=stored?'已保存到当前设备':'仅在本页面暂存，请立即下载作品和备份';
 if(!poem){frame=document.createElement('iframe');frame.title='已保存的独立转盘程序';frame.sandbox='allow-scripts';frame.srcdoc=wheelDocument({...v.settings,title:m.title},'saved-work');root.querySelector('[data-saved-wheel]').append(frame);}
 const resume=model=>{const existing=draftFor(a.lessonId).classroom;if(existing&&JSON.stringify(existing.history)!==JSON.stringify(model.history)&&!confirm('用这份作品继续编辑？未保存的改动会被替换，已经保存到作品集的版本不受影响。'))return;patchDraft(a.lessonId,{classroom:structuredClone(model)});go(url(model,model.step));};
 root.querySelector('[data-action="download"]').onclick=()=>download(poem?m.title+'.txt':m.title+'.html',poem?`${m.title}\n${v.lines.join('\n')}\n${m.author||''}\n\n来源：${sourceText(v.source)}`:wheelDocument({...v.settings,title:m.title}),poem?'text/plain;charset=utf-8':'text/html;charset=utf-8');
 root.querySelector('[data-action="card"]')?.addEventListener('click',()=>download(m.title+'.html',paperDocument(m.title,poemPaper(m,v),sourceText(v.source)),'text/html;charset=utf-8'));
 root.querySelector('[data-action="resume"]').onclick=()=>resume(m);
 root.querySelector('[data-action="backup"]').onclick=()=>download(m.title+'-编辑备份.json',JSON.stringify({format:'tuantuan-classroom-1',model:m},null,2),'application/json');
 root.querySelector('[data-restore]').onchange=async ev=>{const file=ev.target.files[0],status=root.querySelector('[data-restore-status]');if(!file)return;try{if(file.size>512000)throw Error('请选择小于 500KB 的编辑备份。');const data=JSON.parse(await file.text()),x=data.model;if(data.format!=='tuantuan-classroom-1'||!validClassroomBackup(x,a.lessonId))throw Error('这不是本课的完整编辑备份，当前草稿未改变。');const v=currentVersion(x);if(!v||(poem?validatePoem(v.lines?.join('\n')):validateItems(v.settings?.items||[])))throw Error('备份里缺少完整作品，当前草稿未改变。');resume(x);}catch(error){status.textContent=error instanceof SyntaxError?'文件读不懂，请选择下载的 JSON 编辑备份。':error.message;}ev.target.value='';};
 return()=>frame?.remove();
}
