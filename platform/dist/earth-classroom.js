import {escapeHtml as e,draftFor,patchDraft,readState,changeState} from './state.js';
import {storeFile,readFile} from './local-files.js';
import {blessings,notices,getNotice,latestNotice,textPrompt,withVersion,currentText,noticeVersion,invitationVersion,factFields} from './text-studio-model.js';
import {applyQuotedRevision,validatePoem} from './poem-studio-model.js';
import {imageSpecs,imagePrompt,imageSlotPrompt,currentImageSlotPrompt,imageSnapshot,useImageVersion,relatedImage,gameSpecs,gameRequest} from './project-studio-model.js';
import {hydrateMedia,uploadImage,mountZoom,imageCache,downloadProject,projectBackup,validateProject,restoreProject,imageData,imageView} from './project-media.js';
import {imageHTML} from './image-studio.js';
import {paperDocument} from './classroom-art.js';
import {earthGameDocument} from './earth-game-document.js';
import {ecTextPaper,ecImagePaper,ecImageMatch,ecFilmstrip} from './earth-classroom-view.js';
import {earthKind,earthTasks,earthStepProblem,earthSaveProblem,noticeRevision,invitationTone,textBuildProblem,earthGamePrompt,restoreImageReferenceChoices} from './earth-classroom-model.js';
import {validTextModel} from './text-studio.js';
import {mountImageDemo} from './image-demo.js';

const route=(l,step)=>`lesson/${l.id}/task/${step}`;
const key=l=>earthKind(l)+'Studio';
const textExtraCSS='.ec-acrostic b{display:inline-block;background:#f2e2b8;padding:0 7px;margin-right:5px;border-radius:5px}.ec-spelling{display:flex;gap:8px;margin:20px 0 0}.ec-spelling span{padding:3px 9px;background:#f3e7cb;border-radius:5px}.ec-wrong{background:#f2c8b9!important}.ec-facts>div{padding:12px 0;border-bottom:1px solid #e5d7bd}.ec-facts dt{font-size:13px;color:#536575}.ec-facts dd{font-size:20px;margin:3px 0}.ec-invitation{white-space:pre-wrap;line-height:2;font-size:19px}.ec-envelope-mark{text-align:right;font-size:32px;color:#a77937}.ec-recipient{font-size:15px}';
export async function earthOutput(l,m){const kind=earthKind(l);if(kind==='text')return paperDocument(m.title,ecTextPaper(m),'团团点点 AIGC 训练营 · '+(currentText(m)?.source==='manual'?'自己写的文字':currentText(m)?.source==='external'?'从其他工具带入':'课堂示例与排版练习')).replace('</style>',textExtraCSS+'</style>');if(kind==='image')return (await imageHTML(l,m)).replace('</style>','body{background:#f7f0e1;color:#263e50}.project-paper{background:#fffdf6;border-color:#e0cfad}.project-paper-head span,.project-paper footer{color:#536575;font-size:13px}</style>');return earthGameDocument(l,m);}

export function mountEarthClassroom(root,l,initial,initialUI,step,{go,toast}){
 let m=initial,ui=initialUI,closed=false,busy=false,frame=null,frameVersion=null,frameToken='',renderId=0;
 const kind=earthKind(l),n=l.globalNumber,urls=[],zoom=mountZoom(root),imageDemoCleanup=kind==='image'&&step===0?mountImageDemo(root,l,m):()=>{};ui.step=step;
 const note=text=>{if(!closed)root.querySelector('[data-feedback]').textContent=text;};
 const persist=()=>{const result=patchDraft(l.id,{[key(l)]:m,earthClassroom:ui,prompt:m.prompt});const label=root.querySelector('[data-save-state]');if(label)label.textContent=result.persisted?'已保存到本设备':'页面暂存，请下载备份';return result;};
 const rerender=(showWork=false)=>{if(showWork)ui.mobilePane='work';persist();go(route(l,step));};
 const dirty=()=>{if(kind==='image')m.selected=null;m.checked=[];ui.kept=null;ui.revised=null;};
 const keepImage=label=>{if(m.versions.length>=100){note('先下载一份编辑备份，再继续。');return false;}m=imageSnapshot(m,label,crypto.randomUUID());m.versions.at(-1).request=m.revision||m.prompt;return true;};
 const addText=v=>{if(m.versions.length>=100){note('先下载一份编辑备份，再继续。');return false;}m=withVersion(m,v,crypto.randomUUID());ui.kept=null;return true;};
 const hydrate=async()=>{await hydrateMedia({slots:m.slots,reference:m.reference},urls);if(closed){for(const url of urls){URL.revokeObjectURL(url);for(const [k,v]of imageCache)if(v===url)imageCache.delete(k);}return;}const holder=root.querySelector('[data-ec-live-image]');if(holder)holder.innerHTML=ecImagePaper(l,m);const single=root.querySelector('[data-ec-current-image]');if(single)single.innerHTML=imageView(m.slots[ui.slot].image,m.slots[ui.slot].label);const strip=root.querySelector('[data-ec-filmstrip]');if(strip)strip.innerHTML=ecFilmstrip(m,ui);};
 const mountGame=async()=>{const holder=root.querySelector('[data-ec-game]');if(!holder)return;const current=++renderId,token=crypto.randomUUID(),model=step===0?{...m,title:l.outcome,settings:{...m.settings,color:'#326e91',delay:280}}:m;frameVersion=step===0?'example':m.selected;const html=await earthGameDocument(l,model,token);if(closed||renderId!==current)return;frameToken=token;frame=document.createElement('iframe');frame.title=step===0?'先试玩本课游戏':'我的实际游戏';frame.sandbox='allow-scripts';frame.srcdoc=html;holder.replaceChildren(frame);};
 const focusGame=open=>{root.querySelector('.cl-app').classList.toggle('ec-game-focus',open);const b=root.querySelector('[data-ec-action="game-focus"] span');if(b)b.textContent=open?'回到课堂':'放大试玩';};
 const gameMessage=ev=>{if(closed||ev.source!==frame?.contentWindow||ev.data?.token!==frameToken)return;if(ev.data.type==='earth-game-focus'){focusGame(true);return;}if(ev.data.type==='earth-game-unfocus'){focusGame(false);return;}if(ev.data.type!=='earth-game-used')return;if(frameVersion==='example')ui.demoPlayed=true;else if(m.selected===frameVersion)m.tested=frameVersion;persist();};
 const escapeGame=ev=>{if(ev.key==='Escape')focusGame(false);};window.addEventListener('keydown',escapeGame);
 window.addEventListener('message',gameMessage);
 const move=next=>{if(busy){note('请等当前操作完成。');return;}if(next>step){const error=earthStepProblem(l,m,ui,step);if(error){note(error);return;}if(!ui.done.includes(step))ui.done.push(step);}ui.step=next;ui.mobilePane=next===0?'work':'request';persist();go(route(l,next));};
 const refreshWork=()=>{if(kind==='image'){const target=root.querySelector('[data-ec-live-image]');if(target)target.innerHTML=ecImagePaper(l,m);root.querySelectorAll('[data-ec-plan]').forEach(el=>el.textContent=m.values[el.dataset.ecPlan]||'');const match=root.querySelector('[data-ec-image-match]');if(match)match.innerHTML=ecImageMatch(l,m,ui);const prompt=root.querySelector('[data-ec-field="slotPrompt"]');if(prompt&&document.activeElement!==prompt)prompt.value=currentImageSlotPrompt(l,m,ui.slot);}if(kind==='text'){const target=root.querySelector('[data-ec-live-text]');if(target)target.innerHTML=ecTextPaper(m);}root.querySelectorAll('[data-ec-live-title]').forEach(el=>el.textContent=m.title);};
 const copyText=async(text,selector)=>{if(!text.trim()){note('先写下你的要求。');return;}try{await navigator.clipboard.writeText(text);note('已复制。');}catch{const field=root.querySelector(selector);field?.focus();field?.select();note('请选择输入框里的要求，手动复制。');}};
 const fieldChange=ev=>{const el=ev.target,path=el.dataset.ecField;if(!path)return;
  if(path==='ui.slot'){ui.slot=Number(el.value);rerender();return;}
  if(path==='notice'){m.context={...getNotice(el.value),origin:'课堂通知'};m.selected=null;m.title=m.kind==='invite'?'一起参加'+m.context.event:m.context.event+'重点卡';m.prompt=textPrompt(m);ui.focus='';ui.evidence=[];m.checked=[];rerender();return;}
  const oldPrompt=kind==='text'?textPrompt(m):kind==='image'?imagePrompt(l,m):'';
  if(path==='slotPrompt'&&kind==='image'){m.slotPrompts={...(m.slotPrompts||{}),[ui.slot]:el.value};}
  else if(path.startsWith('values.')){const name=path.slice(7);if(!imageSpecs[n].fields.some(([k])=>k===name))return;m.values[name]=el.value;dirty();}
  else if(path.startsWith('ui.'))ui[path.slice(3)]=el.value;
  else if(path==='caption'){m.slots[ui.slot].caption=el.value;dirty();}
  else if(['title','author','prompt','revision','request','recipient','tone','blessing','titlePosition'].includes(path)){m[path]=el.value;if(['recipient','tone','blessing'].includes(path)){m.selected=null;dirty();}else if(!['prompt','revision','request'].includes(path))dirty();if(n===3&&path==='revision')ui.noticeRequest=el.value;}
  if(kind==='text'&&['recipient','tone','blessing'].includes(path)&&m.prompt===oldPrompt)m.prompt=textPrompt(m);
  if(n===2&&path==='blessing'){const b=blessings.find(x=>x.words===m.blessing);m.revision=b?`第二行改成“${b.revision}”，其他三行保持原样。`:'';}
  if(kind==='image'&&path.startsWith('values.')&&m.prompt===oldPrompt)m.prompt=imagePrompt(l,m);
  const promptField=root.querySelector('[data-ec-field="prompt"]');if(promptField&&promptField!==el&&m.prompt!==oldPrompt&&el.dataset.ecField!=='prompt')promptField.value=m.prompt;
  if(kind==='game'&&path==='title')frame?.contentWindow.postMessage({type:'earth-game-title',token:frameToken,title:m.title},'*');
  persist();refreshWork();
 };
 root.addEventListener('input',fieldChange);
 const change=ev=>{const el=ev.target;if(el.tagName==='SELECT'&&el.dataset.ecField)fieldChange(ev);
  if(el.dataset.ecVersion!==undefined){const id=el.value;if(id==='current')return;if(kind==='image')m=useImageVersion(m,id);else{m.selected=id;const v=m.versions.find(x=>x.id===id);if(!v)return;if(kind==='game'){m.settings=structuredClone(v.settings);m.title=v.settings.title;m.tested=null;}else if(v.context)m.context=structuredClone(v.context);}m.checked=[];ui.kept=null;ui.revised=null;rerender();}
  if(el.dataset.ecCheck!==undefined){const value=kind==='text'?el.dataset.ecCheck:Number(el.dataset.ecCheck);m.checked=el.checked?[...new Set([...m.checked,value])]:m.checked.filter(x=>x!==value);persist();}
  if(el.dataset.ecRecall!==undefined){m.recall=el.checked;dirty();persist();refreshWork();}
  if(el.dataset.ecUpload!==undefined)void upload(el);
 };
 root.addEventListener('change',change);
 const upload=async input=>{if(busy)return;const file=input.files[0];if(!file)return;const slot=Number(input.dataset.ecUploadSlot??ui.slot);if(!Number.isInteger(slot)||!m.slots[slot])return;busy=true;try{const image=await uploadImage(file,ui.uploadSource||'external');if(closed)return;m.slots[slot].image=image;ui.slot=slot;keepImage('换入'+m.slots[slot].label);rerender(true);}catch(error){note(error.message);}finally{busy=false;input.value='';}};
 const save=async()=>{if(busy)return;const error=earthSaveProblem(l,m);if(error){note(error);return;}busy=true;const button=root.querySelector('[data-ec-action="save"]');button.disabled=true;try{const html=await earthOutput(l,m);if(closed)return;const file=await storeFile(new File([html],m.title+'.html',{type:'text/html'}));if(closed)return;if(!ui.done.includes(step))ui.done.push(step);const a={id:crypto.randomUUID(),lessonId:l.id,track:l.track,title:m.title,createdAt:new Date().toISOString(),prompt:m.prompt,[key(l)]:structuredClone(m),earthClassroom:structuredClone(ui),files:[file],workspaces:{},checks:[...m.checked],reflection:'',recordKind:kind+'-task-classroom',contentVersion:l.contentVersion,provenance:kind==='text'?currentText(m)?.source:kind==='image'?'image-composition':'local-classroom-demo'};persist();const result=changeState(s=>{s.artifacts.unshift(a);s.progress[l.id]={status:'completed',completedAt:a.createdAt,contentVersion:l.contentVersion,completionMode:'task-classroom'};s.lastLesson=l.id;});go('work/'+a.id);toast(result.persisted?'已保存。':'页面暂存，请下载作品和备份。');}catch(error){note(error.message);if(!closed)button.disabled=false;}finally{busy=false;}};
 const actions={
  'game-focus':()=>focusGame(!root.querySelector('.cl-app').classList.contains('ec-game-focus')),
  answer:b=>{ui.answer=b.dataset.value;rerender();},
  blessing:b=>{m.blessing=b.dataset.value;m.selected=null;m.prompt=textPrompt(m);m.revision=`第二行改成“${blessings.find(x=>x.words===m.blessing).revision}”，其他三行保持原样。`;dirty();rerender();},
  'text-build':()=>{const problem=textBuildProblem(m);if(problem){note(problem);return;}let v;if(m.kind==='acrostic'){const b=blessings.find(x=>x.words===m.blessing);v={kind:'acrostic',lines:b.lines,blessing:b.words,recipient:m.recipient,source:'sample',label:b.words,request:textPrompt(m)};}else if(m.kind==='notice'){if(m.prompt.trim()!==textPrompt(m)){note('先用示例要求打开这份待核对练习卡。其他要求可以复制到自己的工具使用。');return;}v=noticeVersion(m.context);}else{if(m.prompt.trim()!==textPrompt(m)){note('这次按收件人和语气排版。点“用示例要求”再试。');return;}v=invitationVersion(m);}if(addText(v))rerender(true);},
  'text-import':()=>{const text=ui.importText||'',error=validatePoem(text);if(error||!/^[\p{Script=Han}]{4}$/u.test(m.blessing)){note(error||'祝福写四个汉字。');return;}if(addText({kind:'acrostic',lines:text.trim().split(/\r?\n/).map(x=>x.trim()),blessing:m.blessing,recipient:m.recipient,source:ui.importSource||'external',label:'带入的诗',request:m.prompt}))rerender(true);},
  'text-revision-example':()=>{const b=blessings.find(x=>x.words===currentText(m)?.blessing);m.revision=`第二行改成“${b?.revision||'这里写以祝福第二字开头的一句'}”，其他三行保持原样。`;rerender();},
  'text-revise':()=>{const v=currentText(m),request=root.querySelector('[data-ec-field="revision"]').value,result=applyQuotedRevision(v,request);if(result.error){note('点“用一句示范”，再把双引号里的话换成自己的句子。');return;}if(addText({...v,...result,blessing:v.blessing,recipient:v.recipient})){ui.revised=m.selected;rerender(true);}},
  keep:()=>{if(!currentText(m)){note('先放入一份作品。');return;}ui.kept=m.selected;persist();note('已保留这一版。');},
  evidence:b=>{ui.focus=b.dataset.value;ui.evidence=[...new Set([...(ui.evidence||[]),ui.focus])];ui.flash=factFields.some(([key])=>key===ui.focus)?'原通知已标亮对应的消息。':'原通知没有说这条消息。';rerender();},
  'notice-clean':()=>{const request=root.querySelector('[data-ec-field="revision"]').value,result=noticeRevision(currentText(m),request);if(result.error){note(result.error);return;}ui.noticeRequest=request;if(addText(result))rerender(true);},
  'carry-notice':()=>{const c=latestNotice(readState());if(!c){note('第 3 课还没有保存的重点卡，可以先选课堂通知。');return;}m.context=c;m.selected=null;m.title='一起参加'+c.event;m.prompt=textPrompt(m);m.checked=[];rerender(true);},
  'tone-example':b=>{m.revision='语气改成'+b.dataset.value+'，活动消息不变。';rerender();},
  'invite-revise':()=>{const request=root.querySelector('[data-ec-field="revision"]').value,tone=invitationTone(request),v=currentText(m);if(!tone||!v){note('试着说“语气改成活泼，活动消息不变”。');return;}const next=invitationVersion({...m,context:structuredClone(v.context),recipient:v.recipient,tone});next.source='local-template';next.request=request;if(addText(next)){m.tone=tone;ui.revised=m.selected;rerender(true);}},
  'carry-image':()=>{const a=relatedImage(l,readState());if(!a){note('上一课还没有保存的作品，可以先用本课示例。');return;}const oldPrompt=imagePrompt(l,m);m.reference={title:a.title,artifactId:a.id,image:structuredClone(a.imageStudio.slots[0].image)};if(n===6){m.values.landmark=a.imageStudio.values.middle||a.imageStudio.values.left;m.title='未来'+a.imageStudio.values.city;}if(m.prompt===oldPrompt)m.prompt=imagePrompt(l,m);rerender();},
  'sample-image':()=>{const s=m.slots[ui.slot];if(s.image?.ref&&!confirm('换成示例图？已保存的版本不变。'))return;s.image=structuredClone(imageSpecs[n].samples[ui.slot]);keepImage('放入'+s.label+'示例');rerender(true);},
  'image-prompt':()=>{if(m.slotPrompts?.[ui.slot]!==undefined&&m.slotPrompts[ui.slot]!==imageSlotPrompt(l,m,ui.slot)){if(!keepImage('重新填写前的要求'))return;}if(m.slotPrompts)delete m.slotPrompts[ui.slot];rerender();},
  'reference-values':()=>{if(!keepImage('按参考练习前的想法'))return;m=restoreImageReferenceChoices(l,m);ui.flash='已按参考内容填写。原来的想法在“我的版本”里。';rerender();},
  'copy-prompt':()=>copyText(kind==='image'?currentImageSlotPrompt(l,m,ui.slot):m.prompt,kind==='image'?'[data-ec-field="slotPrompt"]':'[data-ec-field="prompt"]'),
  'copy-revision':()=>copyText(m.revision||'','[data-ec-field="revision"]'),
  'city-title':()=>{m.title=m.values.city+' · 我的家乡';dirty();rerender(true);},
  'tool-captions':()=>{for(let i=1;i<=3;i++)m.slots[i].caption=m.values['tool'+i]+'：'+m.values['use'+i];dirty();rerender(true);},
  'reset-prompt':()=>{m.prompt=kind==='text'?textPrompt(m):earthGamePrompt(l);rerender();},
  'game-build':()=>{if(m.prompt.trim()!==earthGamePrompt(l)){note('这段演示先用示例要求。回上一步点“用示例要求”再试。');return;}ui.built=true;rerender(true);},
  'game-example':b=>{m.request=b.dataset.value;rerender();},
  'game-revise':()=>{const result=gameRequest(l,m.request,m.settings);if(result.error){note('这个改法暂时还不能试。先用下面的修改示例。');return;}if(m.versions.length>=100){note('先下载一份编辑备份，再继续。');return;}const id=crypto.randomUUID();m.settings=result.settings;m.title=result.settings.title;m.versions.push({id,label:'改了'+result.changes.join('、'),settings:structuredClone(result.settings),request:m.request});m.selected=id;m.tested=null;m.checked=[];rerender(true);},
  save
 };
 const click=ev=>{const target=ev.target.closest('button,a');if(!target||!root.contains(target))return;
  if(target.dataset.pane){ui.mobilePane=target.dataset.pane;root.querySelector('.cl-app').dataset.mobilePane=ui.mobilePane;persist();return;}
  if(target.dataset.task!==undefined){const next=Number(target.dataset.task),max=Math.max(step,...ui.done.map(x=>x+1));if(next>max){note('先完成当前任务。');return;}if(next!==step)move(next);return;}
  if(target.dataset.action==='courses'){go('courses');return;}if(target.dataset.action==='next'){move(step+1);return;}if(target.dataset.action==='back'){move(step-1);return;}
  if(target.dataset.ecSlot!==undefined){ui.slot=Number(target.dataset.ecSlot);rerender();return;}
  const action=target.dataset.ecAction;if(action){if(busy){note('请等当前操作完成。');return;}Promise.resolve(actions[action]?.(target)).catch(error=>note(error.message));}
 };
 root.addEventListener('click',click);persist();if(ui.flash){note(ui.flash);delete ui.flash;persist();}if(kind==='image')void hydrate().catch(error=>note(error.message));if(kind==='game')void mountGame().catch(error=>note(error.message));
 return()=>{closed=true;renderId++;zoom();imageDemoCleanup();root.removeEventListener('click',click);root.removeEventListener('input',fieldChange);root.removeEventListener('change',change);window.removeEventListener('message',gameMessage);window.removeEventListener('keydown',escapeGame);frame?.remove();for(const url of urls){URL.revokeObjectURL(url);for(const [k,v]of imageCache)if(v===url)imageCache.delete(k);}};
}

export function mountEarthWork(root,l,a,{go}){
 const kind=earthKind(l);let m=structuredClone(a[key(l)]),closed=false,busy=false,frame;const urls=[],zoom=mountZoom(root),note=text=>{if(!closed)root.querySelector('[data-feedback]').textContent=text;};
 root.querySelector('[data-ec-local-state]').textContent=readState().artifacts.some(x=>x.id===a.id)?'已保存到本设备':'页面暂存，请下载作品';
 const output=async()=>{const file=a.files?.[0]&&await readFile(a.files[0].id);return file?.blob?file.blob:earthOutput(l,m);};
 if(kind==='image')void hydrateMedia({slots:m.slots},urls).then(()=>{if(!closed)root.querySelector('[data-ec-saved-preview]').innerHTML=ecImagePaper(l,m);}).catch(error=>note(error.message));
 if(kind==='game')void output().then(async data=>{const html=typeof data==='string'?data:await data.text();if(closed)return;frame=document.createElement('iframe');frame.title='已保存的实际游戏';frame.sandbox='allow-scripts';frame.srcdoc=await earthGameDocument(l,m,'',html);if(!closed)root.querySelector('[data-ec-game]').replaceChildren(frame);}).catch(error=>note(error.message));
 const resume=model=>{const draft=draftFor(l.id)[key(l)];if(draft&&JSON.stringify(draft)!==JSON.stringify(model)&&!confirm('用这份作品继续编辑？未保存的草稿会被替换。'))return;patchDraft(l.id,{[key(l)]:model,prompt:model.prompt,earthClassroom:{...(a.earthClassroom||{}),schema:1,step:2,done:[0,1],slot:0,mobilePane:'request',built:kind==='game'}});go(route(l,2));};
 const click=async ev=>{const button=ev.target.closest('[data-ec-action]');if(!button||busy)return;busy=true;try{const action=button.dataset.ecAction;if(action==='download')downloadProject(m.title+'.html',await output());if(action==='backup')downloadProject(m.title+'-编辑备份.json',JSON.stringify(kind==='text'?{format:'xingya-text-task-1',model:m}:await projectBackup(m)), 'application/json');if(action==='resume')resume(m);if(action==='download-image'){const j=Number(button.dataset.index),data=await imageData(m.slots[j].image);const link=document.createElement('a');link.href=data;link.download=m.slots[j].label+'.png';link.click();}}catch(error){note(error.message);}finally{busy=false;}};
 root.addEventListener('click',click);
 const restore=root.querySelector('[data-ec-restore]');restore.onchange=async()=>{const file=restore.files[0];if(!file)return;try{if(file.size>35*1024*1024)throw Error('备份文件超过 35MB。');const data=JSON.parse(await file.text());let model;if(kind==='text'){if(data.format!=='xingya-text-task-1'||!validTextModel(data.model,m.kind))throw Error('这不是本课的完整备份。');model=data.model;}else{if(!validateProject(data,l.id))throw Error('这不是本课的完整备份。');model=await restoreProject(data);}if(!closed)resume(model);}catch(error){note(error instanceof SyntaxError?'文件读不懂，请选择下载的编辑备份。':error.message);}restore.value='';};
 return()=>{closed=true;zoom();frame?.remove();root.removeEventListener('click',click);for(const url of urls){URL.revokeObjectURL(url);for(const [k,v]of imageCache)if(v===url)imageCache.delete(k);}};
}
