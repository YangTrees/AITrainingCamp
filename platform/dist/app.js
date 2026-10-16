import {projectLesson,initialImage,initialGame} from './project-studio-model.js';
import {renderImageLesson,mountImageLesson,imageThumbnail,renderImageWork,mountImageWork,mountImageThumbnails} from './image-studio.js';
import {renderGameLesson,mountGameLesson,gameThumbnail,renderGameWork,mountGameWork} from './game-studio.js';
import {lessonHero} from './course-ui.js';
import {renderPoemLesson,mountPoemLesson,poemThumbnail,renderPoemWork,mountPoemWork} from './poem-studio.js';
import {initialPoem} from './poem-studio-model.js';
import {textLessonIds,initialText} from './text-studio-model.js';
import {renderTextLesson,mountTextLesson,textThumbnail,renderTextWork,mountTextWork} from './text-studio.js';
import {mountPromptProgram} from './prompt-program-lab.js';
import {mountCurriculumLesson} from './ai-use-view.js';
import {oldDefaultPrompts} from './content-migration.js';
import {earthArt} from './earth-lessons.js';
import {earthAssets,earthCrop,earthRatio} from './earth-assets.js';
import {mountTemplate} from './work-template.js';
import {mountLessonImages} from './lesson-image-zoom.js';
import {mountMagnet} from './magnet-materials.js';
import {tracks,lessons,lessonById,workspaceNames,assetPaths,legacyRoutes} from './course-data.js';
import {readState,draftFor,patchDraft,saveWorkspace,saveArtifact,changeState,escapeHtml as e} from './state.js';
import {renderRoadmap,renderModule,moduleNames} from './lesson-view.js';
import {storeFile,readFile,displayFiles} from './local-files.js';
import {renderHome} from './home-view.js';
import {mountWorkshop} from './workshops.js';
let cleanup=()=>{},toastTimer;
const app=document.getElementById('app');
const go=path=>{if(location.hash==='#'+path)render();else location.hash=path;};
function toast(message){const n=document.getElementById('notice');n.textContent=message;n.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>n.classList.remove('visible'),3500);}
function shell(content,active='courses',crumb='我的课程',theme=''){
 document.body.classList.toggle('lesson-light',theme==='lesson');
 app.innerHTML=`<div class="shell"><aside class="sidebar"><a class="brand" href="#courses"><span class="brand-mark" aria-hidden="true"><span class="brand-core"></span></span><span>星芽 AI 创作营<small>MAKE · LEARN · DISCOVER</small></span></a><nav class="nav" aria-label="主要导航">${[['courses','▦','我的课程'],['works','▧','我的作品'],['guide','◇','学习指南']].map(([id,icon,label])=>`<a class="${active===id?'active':''}" ${active===id?'aria-current="page"':''} href="#${id}"><span class="nav-icon">${icon}</span>${label}</a>`).join('')}</nav><div class="sidebar-note"><p style="margin-top:14px"><a href="#teacher">查看完整教案 ↗</a></p></div></aside><div class="content"><header class="topbar"><span class="breadcrumb">学习空间 / ${e(crumb)}</span><div class="person"><span class="badge amber">课程体验版</span><span class="avatar">芽</span><span>小小创作者</span></div></header><main id="main" class="main" tabindex="-1">${content}</main></div></div>`;
 document.title=`${crumb} · 星芽 AI 创作营`;
}
function home(){
 const s=readState(),t=tracks[s.track],course=lessons.filter(l=>l.track===t.id&&!l.elective),done=course.filter(l=>s.progress[l.id]?.status==='completed'&&s.progress[l.id]?.contentVersion===l.contentVersion).length,next=course.find(l=>l.id===s.lastLesson)||course.find(l=>s.progress[l.id]?.status!=='completed')||course[0];
 shell(renderHome(s,t,course,done,next,tracks,assetPaths,e));
 app.querySelectorAll('[data-track]').forEach(b=>b.onclick=()=>{if(b.dataset.track===s.track)return;changeState(state=>state.track=b.dataset.track);home();});
 app.querySelectorAll('[data-scroll-route]').forEach(link=>link.onclick=event=>{event.preventDefault();app.querySelector('#course-route')?.scrollIntoView({behavior:'smooth'});});
}
function lessonPage(id,moduleIndex=0,requestedType){
 if(legacyRoutes[id]){go(`lesson/${legacyRoutes[id]}/m/${moduleIndex}`);return;}const l=lessonById(id);if(!l)return notFound();
 moduleIndex=moduleIndex===5?4:Number.isInteger(moduleIndex)&&moduleIndex>=0&&moduleIndex<5?moduleIndex:0;
 let d=draftFor(id);if(oldDefaultPrompts[id]?.includes(d.prompt)){patchDraft(id,{prompt:l.prompt});d=draftFor(id);}const type=l.workspaces.includes(requestedType)?requestedType:l.workspaces[0];
 if(id==='earth-01'){
  const model=initialPoem(d);
  shell(renderPoemLesson(l,model,moduleIndex),'courses',l.title,'lesson');
  cleanup=mountPoemLesson(app,l,model,moduleIndex,{go,toast});
  return;
 }
 if(textLessonIds.includes(id)){
  const model=initialText(id,d,readState());
  shell(renderTextLesson(l,model,moduleIndex),'courses',l.title,'lesson');
  cleanup=mountTextLesson(app,l,model,moduleIndex,{go,toast});
  return;
 }
 if(projectLesson(l)){
  const game=l.kind==='program',model=game?initialGame(l,d):initialImage(l,d);
  shell(game?renderGameLesson(l,model,moduleIndex):renderImageLesson(l,model,moduleIndex),'courses',l.title,'lesson');
  cleanup=game?mountGameLesson(app,l,model,moduleIndex,{go,toast}):mountImageLesson(app,l,model,moduleIndex,{go,toast});return;
 }
 const moduleName=moduleNames[moduleIndex];
 const body=renderModule(l,d,moduleIndex,type);
 shell(`<a class="small muted" href="#courses">← 返回课程</a>${lessonHero(l)}${renderRoadmap(l,moduleIndex)}<div class="lesson-layout ${'earth-lesson-layout'}"><aside class="card task-panel"><span class="eyebrow">本课成果</span>${l.track==='low'?'<div class="magnet-sidebar"><span>我的创作清单</span><p>① 准备材料</p><p>② 制作并检查</p><p>③ 收好自己的作品</p></div>':`<img class="task-thumbnail" src="${l.asset}" alt="本课创作示意">`}<h3>${e(l.outcome)}</h3><div class="boundary"><strong>现在进行</strong><p>模块 ${moduleIndex+1}：${e(moduleName)}</p></div><p style="margin-top:16px"><a class="small muted" href="#teacher/${id}">完整教案与陪伴建议 ↗</a></p></aside>${body}</div>`,'courses',l.title,'lesson');
 app.querySelectorAll('[data-module-note]').forEach(field=>field.oninput=()=>{const current=draftFor(id);patchDraft(id,{moduleNotes:{...current.moduleNotes,[moduleIndex]:field.value}});});
 if(moduleIndex===3){
  if(requestedType&&id!=='low-01'){const practice=app.querySelector('details:has(#workshop)');if(practice)practice.open=true;}
  if(d.prompt===undefined)patchDraft(id,{prompt:l.prompt});
  app.querySelector('#prompt').value=d.prompt??l.prompt;
  app.querySelector('#prompt').oninput=ev=>patchDraft(id,{prompt:ev.target.value});
  app.querySelectorAll('[data-workspace]').forEach(b=>b.onclick=()=>go(`lesson/${id}/m/3/${b.dataset.workspace}`));
  const workshopCleanup=l.workspaces.length?mountWorkshop(app.querySelector('#workshop'),type,l,d.workspaces?.[type]||{},value=>saveWorkspace(id,type,value)):()=>{};
  let fileView,closed=false;const refreshFiles=async()=>{fileView?.dispose();fileView=await displayFiles(app.querySelector('#draft-files'),draftFor(id).files||[],i=>{const files=[...(draftFor(id).files||[])];files.splice(i,1);patchDraft(id,{files});void refreshFiles();});if(closed)fileView.dispose();};void refreshFiles();let templateCleanup=()=>{};void mountTemplate(app,l).then(fn=>{if(closed)fn();else templateCleanup=fn;}).catch(error=>{const status=app.querySelector('[data-template-status]');if(status)status.textContent=error.message;});const attached=()=>void refreshFiles();app.addEventListener('template-attached',attached);
  cleanup=()=>{closed=true;templateCleanup();app.removeEventListener('template-attached',attached);workshopCleanup();fileView?.dispose();};
  app.querySelector('[data-creation-note]').oninput=ev=>patchDraft(id,{creationNote:ev.target.value});
  app.querySelectorAll('[data-prompt]').forEach(b=>b.onclick=()=>{const field=app.querySelector('#prompt'),value=b.dataset.prompt==='standard'?l.standardPrompt:b.dataset.prompt==='continuation'?l.teaching.continuation[1]:l.prompt;field.value=value;patchDraft(id,{prompt:value});app.querySelector('#prompt-status').textContent='模板已放入，请把〔〕换成自己的内容。';});
  app.querySelector('[data-copy-prompt]').onclick=async()=>{const field=app.querySelector('#prompt'),status=app.querySelector('#prompt-status');if(/〔[^〕]*〕/.test(field.value)){status.textContent='还有〔〕没填。先换成自己的选择，再复制。';field.focus();return;}try{await navigator.clipboard.writeText(field.value);status.textContent='已复制，可以粘贴到老师准备好的工具里。';}catch{field.focus();field.select();status.textContent='浏览器没有允许复制，文字已选中，请手动复制。';}};
  app.querySelector('#work-files').onchange=async ev=>{const status=app.querySelector('#file-status'),input=ev.target;input.disabled=true;for(const file of input.files){try{const ref=await storeFile(file);const current=draftFor(id);const result=patchDraft(id,{files:[...(current.files||[]),ref]});status.textContent=result.persisted?'文件已保存在这个设备。':'文件已存，但草稿无法保存；请保留原文件。';}catch(error){status.textContent=error.message;break;}}input.disabled=false;input.value='';if(!closed)void refreshFiles();};
 }
 mountCurriculumLesson(app,l);
 if(id==='low-01')mountMagnet(app,moduleIndex);
 mountLessonImages(app,l);
 if(moduleIndex===4){const boxes=[...app.querySelectorAll('[name=check]')];boxes.forEach(box=>box.onchange=()=>patchDraft(id,{checks:boxes.filter(x=>x.checked).map(x=>Number(x.value))}));}
 if(moduleIndex===4){let fileView,closed=false;const refresh=async()=>{fileView?.dispose();fileView=await displayFiles(app.querySelector('#draft-files'),draftFor(id).files||[]);if(closed)fileView.dispose();};void refresh();cleanup=()=>{closed=true;fileView?.dispose();};app.querySelector('#work-files').onchange=async ev=>{for(const file of ev.target.files){try{const ref=await storeFile(file);patchDraft(id,{files:[...(draftFor(id).files||[]),ref]});app.querySelector('#file-status').textContent='文件已收进本课作品。';}catch(error){app.querySelector('#file-status').textContent=error.message;break;}}ev.target.value='';if(!closed)void refresh();};}
 if(moduleIndex===4){const form=app.querySelector('#submit-work'),reflection=app.querySelector('#reflection'),kind=app.querySelector('#record-kind');kind.onchange=()=>patchDraft(id,{recordKind:kind.value});reflection.oninput=()=>patchDraft(id,{reflection:reflection.value});form.onsubmit=async ev=>{
  ev.preventDefault();const current=draftFor(id);
  const external=kind.value==='external';
  const message=!reflection.value.trim()?'写一句自己的发现，再保存。':external&&!current.files?.length?'回制作页收进真实作品文件。':external&&current.checks?.length!==3?'返回上一页，逐项实际检查作品。':external&&!current.creationNote?.trim()?'回制作页补上自己的制作或修改记录。':'';
  if(message){app.querySelector('#submit-error').textContent=message;return;}
  if(external){try{for(const ref of current.files){if(!(await readFile(ref.id))?.blob)throw new Error('作品文件缺失，请回制作页重新选择。');}}catch(error){app.querySelector('#submit-error').textContent=error.message;return;}}
  patchDraft(id,{reflection:reflection.value,recordKind:kind.value});const result=saveArtifact(l,reflection.value.trim(),current.checks||[]);go(`work/${result.artifact.id}`);toast(result.persisted?'记录已保存在当前设备':'暂存成功，但浏览器无法持久保存，请立即下载记录。');
 };}
 const extra=app.querySelector('#reference-program,#program-result');
 if(extra){extra.classList.add('program-display-only');const fn=mountPromptProgram(extra,l,d.workspaces?.program||{},value=>saveWorkspace(id,'program',value));const previous=cleanup;cleanup=()=>{previous();fn();};}
}
function download(name,text,type='text/plain;charset=utf-8'){const url=URL.createObjectURL(new Blob([text],{type})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function works(){const artifacts=readState().artifacts;shell(`<div class="intro"><div><span class="eyebrow">MADE BY ME</span><h1>我的作品</h1></div><span class="badge">${artifacts.length}件作品与记录</span></div><p class="note" style="margin:24px 0">作品仅保存在当前浏览器。换设备、清除浏览器数据后无法同步；可打开作品下载备份。</p>${artifacts.length?`<div class="artifact-grid">${artifacts.map(a=>`<article class="card"><div class="row between"><span class="badge">${tracks[a.track]?.name||'课程'}</span><span class="muted small">${new Date(a.createdAt).toLocaleDateString('zh-CN')}</span></div><h3 style="margin-top:14px">${e(a.title)}</h3>${a.imageStudio?`<div data-project-artifact="${a.id}">${imageThumbnail(a)}</div>`:a.gameStudio?gameThumbnail(a):a.textStudio?textThumbnail(a):a.poemStudio?poemThumbnail(a):`<p class="artifact-preview">${e(a.reflection)}</p>`}<a class="btn" href="#work/${a.id}">${a.imageStudio||a.gameStudio||a.textStudio?'打开作品':a.poemStudio?'打开诗卡':'打开作品记录'} →</a></article>`).join('')}</div>`:'<div class="card empty"><span class="eyebrow">YOUR FIRST CREATION</span><h2>第一件作品，等你来创造</h2><p class="muted">先选一节课，动手体验，再保存自己的发现。</p><a class="btn primary" href="#courses">去看看课程 →</a></div>'}`,'works','我的作品','lesson');let disposed=false,finish;void mountImageThumbnails(app,artifacts).then(fn=>{finish=fn;if(disposed)fn();});cleanup=()=>{disposed=true;finish?.();};}
const labels={idea:'画面要求',revision:'修改说明',title:'作品标题',page1:'第1页',page2:'第2页',page3:'第3页',page4:'第4页',change:'调整与问题',upper:'上联',lower:'下联',poem:'藏头诗',options:'候选活动',result:'操作结果',request:'修改任务',observation:'测试记录',name:'助手昵称',theme:'绘本主题',ending:'结局',plan:'计划',goal:'学习目标',style:'解释偏好',attempt:'我的尝试',independent:'独立解题',evidence:'查证理由',lastScore:'得分',delay:'移动间隔（毫秒）',color:'主题色',mode:'模式',duration:'时限（秒）',collected:'星星数量',hearts:'剩余生命'};
function workspaceRecord(w){let text=Object.entries(w).filter(([k,v])=>(labels[k]||k.startsWith('memory'))&&['string','number'].includes(typeof v)).map(([k,v])=>`${labels[k]||`第${Number(k.slice(6))+1}课回顾`}：${v}`).join('\n\n');if(w.plan?.rows)text+='\n\n'+w.plan.rows.map(r=>r.join('｜')).join('\n');if(w.report)text+='\n\n'+w.report.join('\n');if(w.versions?.length)text+='\n\n'+w.versions.map((v,i)=>`版本${i+1}：${v.request}\n测试记录：${v.observation}`).join('\n\n');return text||'已体验课堂互动；详细设置见下载的数据记录。';}
function workPage(id){const a=readState().artifacts.find(a=>a.id===id);if(!a)return notFound();if(a.imageStudio){shell(renderImageWork(a),'works','我的图像作品','lesson');cleanup=mountImageWork(app,a,{go});return;}if(a.gameStudio){shell(renderGameWork(a),'works','我的游戏','lesson');cleanup=mountGameWork(app,a,{go});return;}if(a.textStudio){shell(renderTextWork(a),'works','我的文字作品','lesson');cleanup=mountTextWork(app,a,{go});return;}if(a.poemStudio){shell(renderPoemWork(a),'works','我的诗卡','lesson');cleanup=mountPoemWork(app,a,{go});return;}const l=lessonById(a.lessonId)||{title:a.title},text=`${a.title}\n${tracks[a.track].name} · ${l.title}\n时间：${new Date(a.createdAt).toLocaleString('zh-CN')}\n\n创作说明\n${a.prompt}\n\n${Object.entries(a.workspaces).map(([type,w])=>`${workspaceNames[type]}\n${workspaceRecord(w)}`).join('\n\n')}\n\n我的发现\n${a.reflection}\n\n制作记录\n${a.creationNote||"未填写"}\n\n附件清单（须在作品页分别下载原文件）\n${(a.files||[]).map(f=>f.name).join("\n")||"无"}\n\n成果性质：${a.recordKind==="external"?"学生保存的实际作品；平台未核验制作过程。":"课堂练习记录或制作计划，未调用实时AI服务。"}\n内容版本：${a.contentVersion}`;
 shell(`<a class="small muted" href="#works">← 返回作品集</a><div class="intro" style="margin:16px 0 24px"><div><span class="eyebrow">MY CREATION RECORD</span><h1>${e(a.title)}</h1><p>${tracks[a.track].name} · ${e(l.title)}</p></div><div class="row"><button class="btn primary" data-download>下载学习记录</button><button class="btn" data-json>下载数据备份</button></div></div><section class="card"><span class="badge green">${a.recordKind==="external"?"学生保存的实际作品":"课堂练习记录 / 制作计划"}</span><h2 style="margin-top:16px">我的发现</h2><p class="result">${e(a.reflection)}</p><details style="margin-top:20px" open><summary>我的创作说明</summary><div class="result">${e(a.prompt)}</div></details>${Object.entries(a.workspaces).map(([type,w])=>`<details style="margin-top:20px" open><summary>${workspaceNames[type]}</summary>${w.sampleAsset?`<img class="sample-image" src="${assetPaths[w.sampleAsset]}" alt="预制教学样例">`:''}<div class="result">${e(workspaceRecord(w))}</div></details>`).join('')}<h3>制作与修改记录</h3><div class="result">${e(a.creationNote||"未填写")}</div><h3>我的作品文件</h3><div id="artifact-files"></div><p class="note warning" style="margin-top:24px">${a.recordKind==="external"?"这些文件由学生自行保存，平台没有核验实际制作过程。":"这是课堂练习或制作计划，没有在平台调用真实AI。"} 文字与数据备份仅包含文件清单，附件原文件请分别下载。</p><div class="row" style="margin-top:20px"><a class="btn" href="#lesson/${a.lessonId}/m/3">继续修改，另存新作品</a><a class="btn primary" href="#courses">回到课程路线 →</a></div></section>`,'works','作品记录');app.querySelector('[data-download]').onclick=()=>download(`星芽-${a.lessonId}-学习记录.txt`,text);app.querySelector('[data-json]').onclick=()=>download(`星芽-${a.lessonId}-备份.json`,JSON.stringify(a,null,2),'application/json');let disposed=false,fileView;void displayFiles(app.querySelector('#artifact-files'),a.files||[]).then(view=>{fileView=view;if(disposed)view.dispose();});cleanup=()=>{disposed=true;fileView?.dispose();};}
function guide(){shell('<div class="readable"><h1>用AI，把想法做出来</h1><p>先说想做什么，再看AI给了什么；不满意就继续告诉它想改哪里。</p><ol><li>课程目标：选一个具体任务，知道今天请AI帮什么忙。</li><li>参考示例：看看别人怎么问、得到什么、又怎么修改。</li><li>操作引导：学会找到工具入口、输入要求、打开结果。</li><li>实践动手：填自己的提示词，亲自操作，边看边改。</li><li>结果呈现：打开实际作品，介绍自己的选择和修改，再保存。</li></ol><h2>现在可以体验什么</h2><p>转盘和小游戏能实际运行，可用本页支持的文字要求更新课堂演示。图片、故事与学习提示有标明来源的课堂材料；作品模板可换自己的图和文字。真实AI入口待后期接入，不把预置演示说成实时生成。</p><h2>怎样提出修改</h2><p>说清“保留什么、把什么改成什么”。如果结果有问题，告诉AI自己怎么操作、实际看到什么、希望变成什么。孩子不用学会改代码。</p><h2>找回和保留作品</h2><p>草稿与文件只存本浏览器。重要作品下载另存；换设备、清除浏览器数据后不会自动同步。只有练习或样例时，请如实说明来源。</p><h2>大人怎么陪</h2><p>帮助孩子读要求、找入口，鼓励孩子自己选择和检查。不要代替孩子决定所有内容，也不要求背专业术语。不填写家庭地址、密码或同学隐私。</p></div>','guide','学习指南');}
async function teacher(id){shell(`<div class="readable"><span class="eyebrow">TEACHING NOTES</span><h1>完整教案与实施说明</h1><p style="margin:16px 0">地球班第1–16课，火星班第17–32课，共32节必修课。每课包含五个环节，按基础任务与创意升级任务组织。</p><div class="row" style="margin-bottom:20px">${lessons.map(l=>`<a class="pill" href="#teacher/${l.id}">${l.sourceId} ${l.title}</a>`).join('')}</div><div class="card" id="teacher-content">正在载入教案…</div></div>`,'guide','完整教案');const target=app.querySelector('#teacher-content');try{const response=await fetch('./teacher-notes.json');if(!response.ok)throw new Error('load');const data=await response.json();if(!target.isConnected)return;const chosen=lessonById(id)||lessons[0];target.innerHTML=`<h2>${chosen.title}</h2><p class="note warning" style="margin:18px 0">教案描述的是完整教学目标；生图、真实工具连接与AI反馈将在后续接入。本次练习显示其实际运行方式。</p><div class="teacher-notes">${e(data[chosen.id]||'该教案暂未载入，请查看项目内课程设计文件。')}</div><a class="btn primary" href="#lesson/${chosen.id}/m/0" style="margin-top:20px">进入本课体验 →</a>`;}catch{target.innerHTML='<p>教案暂时未能载入，请刷新重试；项目“课程设计”文件夹中保留了完整原稿。</p>';}}
function notFound(){shell('<div class="card empty"><h1>没有找到这个页面</h1><p>这份作品可能保存在其他设备，或地址不完整。</p><a class="btn primary" href="#courses">返回课程</a></div>');}
function render(){
 if(location.hash==='#main'){app.querySelector('#main')?.focus();return;}
 cleanup();cleanup=()=>{};
 const [page='courses',id,segment,part4,part5]=location.hash.replace(/^#/,'').split('/');
 if(page==='lesson'){
  const legacy={0:0,1:3,2:4};
  const index=segment==='m'?Number(part4):(legacy[Number(segment)]??0);
  lessonPage(id,index,segment==='m'?part5:part4);
 }else if(page==='works')works();
 else if(page==='work')workPage(id);
 else if(page==='workshops'){go('courses');return;}
 else if(page==='guide')guide();
 else if(page==='teacher')void teacher(id);
 else if(page==='courses'||page==='')home();
 else notFound();
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);window.addEventListener('camp-state',ev=>{const n=app.querySelector('#save-state');if(n)n.textContent=ev.detail.persisted?'草稿已保存到本设备。':'浏览器无法持久保存；离开页面前请提交并下载记录。';});render();
// These tools share the visible interface's state and actions.
const context=document.modelContext;
if(context?.registerTool){const lifecycle=new AbortController();const tools=[{name:'read_course_catalog',description:'读取两套课程及本设备完成状态，不改变数据。',inputSchema:{type:'object',properties:{},additionalProperties:false},annotations:{readOnlyHint:true},execute(input){if(!input||Object.keys(input).length)throw new Error('Expected empty object');const s=readState();return lessons.map(l=>({id:l.id,title:l.title,track:l.track,completed:s.progress[l.id]?.status==='completed'}));}},{name:'navigate_to_lesson',description:'打开指定课程与学习环节，不提交作品或标记完成。',inputSchema:{type:'object',properties:{lessonId:{type:'string',enum:lessons.map(l=>l.id)},phase:{type:'integer',minimum:0,maximum:2}},required:['lessonId'],additionalProperties:false},annotations:{readOnlyHint:false},async execute(input){if(!input||!lessonById(input.lessonId)||Object.keys(input).some(k=>!['lessonId','phase'].includes(k))||(input.phase!==undefined&&![0,1,2].includes(input.phase)))throw new Error('Invalid lesson or phase');go(`lesson/${input.lessonId}/m/${[0,3,4][input.phase??0]}`);await new Promise(resolve=>setTimeout(resolve,0));return {lessonId:input.lessonId,phase:input.phase??0,url:location.hash};}},{name:'save_creation_instruction_draft',description:'保存本设备课程创作说明并显示创作页；不会向AI发送，也不会提交作品。',inputSchema:{type:'object',properties:{lessonId:{type:'string',enum:lessons.map(l=>l.id)},text:{type:'string',maxLength:5000}},required:['lessonId','text'],additionalProperties:false},annotations:{readOnlyHint:false,untrustedContentHint:true},async execute(input){if(!input||!lessonById(input.lessonId)||typeof input.text!=='string'||input.text.length>5000||Object.keys(input).some(k=>!['lessonId','text'].includes(k)))throw new Error('Invalid draft');const result=patchDraft(input.lessonId,{prompt:input.text});go(`lesson/${input.lessonId}/m/3`);await new Promise(resolve=>setTimeout(resolve,0));return {lessonId:input.lessonId,savedLocally:result.persisted,text:draftFor(input.lessonId).prompt};}}];for(const tool of tools)try{Promise.resolve(context.registerTool(tool,{signal:lifecycle.signal})).catch(()=>{});}catch{}window.addEventListener('pagehide',()=>lifecycle.abort(),{once:true});}
