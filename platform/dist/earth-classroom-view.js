import {escapeHtml as e} from './state.js';
import {classroomFrame} from './classroom-frame.js';
import {classroomIcon as icon,lessonPortrait} from './classroom-art.js';
import {currentText,blessings,notices,factFields,noticeVersion,invitationVersion,acrosticCheck} from './text-studio-model.js';
import {imageSpecs,imageSource,gameSpecs,poems,currentImageSlotPrompt} from './project-studio-model.js';
import {imagePiece} from './image-studio.js';
import {imageView} from './project-media.js';
import {earthTasks,earthKind,sampleImageModel,imageChoiceIssues} from './earth-classroom-model.js';
import {imageDemo} from './image-demo.js';

export const ecButton=(text,action,primary=false,attrs='')=>`<button type="button" class="cl-button ${primary?'primary':''}" data-ec-action="${action}" ${attrs}>${icon(primary?'spark':action==='keep'?'heart':'pencil')}<span>${text}</span></button>`;
export function ecField(label,path,value,{area=false,rows=3,max=300}={}){return `<label class="cl-field"><span>${e(label)}</span>${area?`<textarea data-ec-field="${path}" rows="${rows}" maxlength="${max}">${e(value||'')}</textarea>`:`<input data-ec-field="${path}" maxlength="${max}" value="${e(value||'')}">`}</label>`;}
const ecSelect=(label,path,value,options)=>`<label class="cl-field"><span>${e(label)}</span><select data-ec-field="${path}">${options.map(([id,name])=>`<option value="${e(id)}" ${id===value?'selected':''}>${e(name)}</option>`).join('')}</select></label>`;
const choices=(items,selected,action='answer')=>`<div class="ec-choice-list">${items.map(x=>ecButton(x,action,false,`data-value="${e(x)}" aria-pressed="${selected===x}"`)).join('')}</div>`;
const versionPicker=(m,kind)=>m.versions.length?`<label class="cl-version"><span>我的版本</span><select data-ec-version aria-label="我的版本">${kind==='image'?'<option value="current">当前编辑</option>':!m.selected?'<option value="" selected disabled>选择保存过的版本</option>':''}${m.versions.map((v,i)=>`<option value="${e(v.id)}" ${m.selected===v.id?'selected':''}>第 ${i+1} 版 · ${e(v.label||'我的作品')}</option>`).join('')}</select></label>`:'';
const sourceLabel=v=>({'sample':'示例','sample-edited':'示例改写','local-template':'课堂排版','external':'带入的作品','manual':'自己写的'}[v?.source]||'我的作品');
const workHeading=(label,sub='')=>`<div class="cl-work-heading"><span class="cl-tag">${e(label)}</span>${sub?`<span class="cl-caption">${e(sub)}</span>`:''}</div>`;
const promptBox=m=>ecField('我想这样说','prompt',m.prompt,{area:true,rows:3,max:3000});
const checks=(items,checked)=>`<div class="ec-checks">${items.map(([value,label])=>`<label><input type="checkbox" data-ec-check="${e(value)}" ${checked.includes(value)?'checked':''}><span>${e(label)}</span></label>`).join('')}</div>`;
function naming(m){return ecField('作品名字','title',m.title,{max:30});}

export function ecNotice(context,highlight=''){
 let text=e(context.text);if(highlight&&context[highlight])text=text.replace(e(context[highlight]),`<mark>${e(context[highlight])}</mark>`);
 return `<article class="ec-source"><span class="cl-tag">${context.artifactId?'第 3 课的消息':'课堂通知'}</span><h3>${e(context.event)}</h3><p>${text}</p></article>`;
}
export function ecTextPaper(m,v=currentText(m)){
 let body='<div class="cl-empty-poem"><span aria-hidden="true">✎</span><p>你的作品会放在这里</p></div>';
 if(v?.kind==='acrostic')body=`<p class="ec-recipient">送给 ${e(v.recipient||'我的朋友')}</p><div class="cl-lines ec-acrostic">${v.lines.map((line,i)=>`<p><b class="${acrosticCheck(v.lines,v.blessing)[i]?.ok?'':'ec-wrong'}">${e(Array.from(line)[0]||'？')}</b>${e(Array.from(line).slice(1).join(''))}</p>`).join('')}</div><div class="ec-spelling" aria-label="四行首字">${acrosticCheck(v.lines,v.blessing).map(x=>`<span class="${x.ok?'':'ec-wrong'}">${e(x.actual||'？')}</span>`).join('')}</div>`;
 if(v?.kind==='notice')body=`<dl class="ec-facts">${v.facts.filter(f=>f.keep).map(f=>`<div><dt>${e(f.label)}</dt><dd>${e(f.text)}</dd></div>`).join('')}</dl>`;
 if(v?.kind==='invite')body=`<div class="ec-invitation">${e(v.body)}</div><div class="ec-envelope-mark" aria-hidden="true">✉</div>`;
 return `<article class="cl-paper ec-text-paper"><div class="cl-paper-top">${icon('book')}${{acrostic:'祝福诗卡',notice:'通知重点卡',invite:'活动邀请卡'}[m.kind]}${icon('spark')}</div><h2 data-ec-live-title>${e(m.title)}</h2>${body}</article>`;
}
function textDemo(l,m){if(l.globalNumber===2){const b=blessings[0];return ecTextPaper({...m,title:'藏在开头的祝福'},{kind:'acrostic',lines:b.lines,blessing:b.words,recipient:'小星',source:'sample'});}if(l.globalNumber===3)return ecNotice(notices[0]);const v=invitationVersion({...m,context:notices[0],recipient:'小星',tone:'亲切'});v.body=v.body.replace('活动在'+notices[0].time+'开始，','');return ecTextPaper({...m,title:'给小星的邀请'},v);}
function textControls(l,m,ui,step){const n=l.globalNumber,v=currentText(m);
 if(step===0)return choices(n===2?['快乐学习','生日快乐','天天向上']:n===3?['10月10日14:00','10月10日10:00','10月11日14:00']:['时间','地点','要带的东西'],ui.answer);
 if(n===2){
  if(step===1)return choices(blessings.map(x=>x.words),m.blessing,'blessing')+ecField('四字祝福','blessing',m.blessing,{max:4})+ecField('送给谁？写昵称','recipient',m.recipient,{max:20})+promptBox(m)+`<div class="cl-actions">${ecButton('复制要求','copy-prompt')}${ecButton('按选择填写要求','reset-prompt')}</div>`+ecButton('看示例诗','text-build',true)+`<details class="cl-import"><summary>我有自己的四行诗</summary>${ecField('每句单独一行','ui.importText',ui.importText,{area:true,rows:4,max:244})}${ecSelect('诗的来源','ui.importSource',ui.importSource||'external',[['external','从其他工具带入'],['manual','自己写的']])}${ecButton('放入诗卡','text-import')}</details>`;
  if(step===2)return ecField('我想这样改','revision',m.revision,{area:true,max:500})+`<div class="cl-actions">${ecButton('用一句示范','text-revision-example')}${ecButton('改好看看','text-revise',true)}</div>`+ecButton('保留这一版','keep');
  if(step===3)return `<div class="ec-blessing-check">${(v?acrosticCheck(v.lines,v.blessing):[]).map(x=>`<span class="${x.ok?'':'ec-wrong'}">${e(x.actual||'？')}</span>`).join('')}</div><p>读出来，是“${e(v?.blessing||m.blessing)}”吗？</p>`;
 }else if(n===3){
  if(step===1)return ecSelect('选一份通知','notice',m.context.id,notices.map(x=>[x.id,x.event]))+promptBox(m)+ecButton('看待核对的重点卡','text-build',true)+ecButton('用示例要求','reset-prompt');
  if(step===2)return `<div class="ec-evidence-list">${(v?.facts||[]).filter(f=>f.keep).map(f=>ecButton(f.label+'：'+f.text,'evidence',false,`data-value="${e(f.key)}" aria-pressed="${ui.focus===f.key}"`)).join('')}</div>`;
  if(step===3)return ecField('我想这样改','revision',ui.noticeRequest||'删掉礼物和报名，只保留三条重点。',{area:true,max:500})+ecButton('删好看看','notice-clean',true);
 }else{
  if(step===1)return ecButton('带入第 3 课重点卡','carry-notice',true)+ecSelect('也可以选课堂通知','notice',m.context.id,notices.map(x=>[x.id,x.event]));
  if(step===2)return ecField('邀请谁？写昵称','recipient',m.recipient,{max:20})+ecSelect('想怎么说？','tone',m.tone,['亲切','活泼','简洁'].map(x=>[x,x]))+promptBox(m)+ecButton('排出邀请卡','text-build',true)+ecButton('用示例要求','reset-prompt');
  if(step===3)return ecField('我想这样改','revision',m.revision?.startsWith('语气')?m.revision:'语气改成活泼，活动消息不变。',{area:true,max:500})+choices(['亲切','活泼','简洁'],v?.tone,'tone-example')+`<div class="cl-actions">${ecButton('改好看看','invite-revise',true)}${ecButton('保留这一版','keep')}</div>`;
 }
 return naming(m)+(n===4?checks(factFields.map(([key,label])=>[key,`${label}：${v?.context[key]||''}`]),m.checked):'')+ecButton('保存作品','save',true);
}
const liveText=m=>`<div data-ec-live-text>${ecTextPaper(m)}</div>`;
function textWork(l,m,ui,step){if(step===0)return workHeading('先看一个例子')+textDemo(l,m);const v=currentText(m);
 if(l.globalNumber===4&&step===1)return workHeading(m.context.artifactId?'已带入重点卡':'课堂通知')+ecNotice(m.context);
 if(l.globalNumber===3&&(step===0||step===1))return workHeading('原通知与整理结果')+`<div class="ec-source-pair">${ecNotice(m.context)}<div>${liveText(m)}</div></div>`;
 if(l.globalNumber===3&&step===2)return workHeading('对照原通知')+`<div class="ec-source-pair">${ecNotice(v?.context||m.context,ui.focus)}<div>${liveText(m)}</div></div>`;
 return workHeading(m.kind==='notice'&&v?.source==='sample'?'待核对示例':sourceLabel(v))+liveText(m)+(l.globalNumber===4&&step===4?ecNotice(v?.context||m.context):'')+versionPicker(m,'text');
}

function imagePlanner(l,m){const s=imageSpecs[l.globalNumber];return `<article class="ec-plan"><span class="cl-tag">我的想法</span><h2 data-ec-live-title>${e(m.title)}</h2><div class="ec-plan-grid">${s.fields.map(([key,label],i)=>`<section><span>${String(i+1).padStart(2,'0')} · ${e(label)}</span><strong data-ec-plan="${key}">${e(m.values[key])}</strong></section>`).join('')}</div></article>`;}
export function ecImagePaper(l,m){return imagePiece(l,m).replace('<small>未来想象设计，画面仅供参考</small>','').replace('<footer>我的AI创作练习</footer>','');}
const imageUpload=(label,index)=>`<label class="cl-button">${icon('folder')}<span>${e(label)}</span><input type="file" data-ec-upload data-ec-upload-slot="${index}" accept="image/png,image/jpeg,image/webp,image/gif" hidden></label>`;
export function ecImageMatch(l,m,ui){const issues=imageChoiceIssues(l,m,true),issue=issues.find(x=>x.slot===ui.slot)||issues[0];return issue?`<aside class="ec-reference-warning" role="status"><strong>这张参考图和你的想法不同</strong><p>${e(issue.message)}</p><div class="cl-actions">${imageUpload('换入'+issue.label,issue.slot)}${ecButton('按参考内容练习','reference-values')}</div></aside>`:'';}
function imageControls(l,m,ui,step){const n=l.globalNumber,s=imageSpecs[n],j=ui.slot,slot=m.slots[j];
 if(step===0)return `<div class="cl-goals"><strong>这节课要做</strong><ul>${s.steps.map(([title])=>`<li>${e(title)}</li>`).join('')}</ul></div>`;
 if(step===1)return (n===6||n===12?ecButton(`带入第 ${n===6?'5':'11'} 课作品参考`,'carry-image'):'')+s.fields.map(([key,label])=>ecField(label,'values.'+key,m.values[key],{max:80})).join('')+`<div data-ec-image-match>${ecImageMatch(l,m,ui)}</div>`;
 if(step===2)return ecSelect('现在做哪一张？','ui.slot',String(j),m.slots.map((x,i)=>[String(i),x.label]))+ecField('这张图的要求','slotPrompt',currentImageSlotPrompt(l,m,j),{area:true,rows:4,max:3000})+`<div class="cl-actions">${ecButton('复制这张图的要求','copy-prompt')}${ecButton('按选择填写要求','image-prompt')}</div><div class="cl-actions">${ecButton('用这张示例图','sample-image',true)}${imageUpload('换我的图',j)}</div><div data-ec-image-match>${ecImageMatch(l,m,ui)}</div>`+`<details class="cl-hint"><summary>整套要求与图片来源</summary>${promptBox(m)}${ecSelect('我的图片从哪里来？','ui.uploadSource',ui.uploadSource||'external',[['external','从其他工具带入'],['manual','自己画的']])}</details>`;
 if(step===3)return (n===5?ecButton('把城市名加到标题','city-title'):n===8?`<label class="ec-toggle"><input type="checkbox" data-ec-recall ${m.recall?'checked':''}>第三格加“回忆 · 昨夜”边框</label>`:n===11?ecSelect('标题放哪里？','titlePosition',m.titlePosition,[['top','画面上方'],['bottom','画面下方']]):'')+ecSelect('看看这一张','ui.slot',String(j),m.slots.map((x,i)=>[String(i),x.label]))+ecField(n===12?'它在游戏里做什么？':'这张图配什么话？','caption',slot.caption,{area:true,rows:2,max:300})+(n===10?ecButton('填入工具和用途','tool-captions'):'')+`<details class="cl-import"><summary>这张图还想怎样改？</summary>${ecField('我想这样改','revision',m.revision,{area:true,max:1000})}${ecButton('复制修改要求','copy-revision')}${imageUpload('放入改好的图',j)}</details><div data-ec-image-match>${ecImageMatch(l,m,ui)}</div>`;
 return naming(m)+ecField('你的昵称（选填）','author',m.author,{max:20})+checks(l.checks.map((x,i)=>[String(i),x]),m.checked.map(String))+ecButton('保存作品','save',true);
}
export function ecFilmstrip(m,ui){return m.slots.map((x,i)=>`<button type="button" class="ec-frame-thumb" data-ec-slot="${i}" aria-label="第${i+1}张 ${e(x.label)}，${x.image?'已放图':'待放图'}" aria-pressed="${i===ui.slot}"><span class="ec-thumb-image" aria-hidden="true">${x.image?imageView(x.image,x.label,false).replace(/<div\b/g,'<span').replace(/<\/div>/g,'</span>'):'<span class="ec-thumb-empty">＋</span>'}</span><span class="ec-thumb-caption"><b>${i+1}</b><span>${e(x.label)}</span>${x.image?icon('check'):''}</span></button>`).join('');}
function imageWork(l,m,ui,step){if(step===0)return workHeading('本课示例')+imageDemo(l,m);if(step===1)return imagePlanner(l,m)+(m.reference?`<details class="cl-import" open><summary>${e(m.reference.title)}</summary>${imageView(m.reference.image,'上一课作品参考')}</details>`:'');
 if(step===2){const s=m.slots[ui.slot];return workHeading(s.image?imageSource(s.image):'我的画面')+`<div class="ec-slot-stage"><div class="ec-slot-main" data-ec-current-image>${imageView(s.image,s.label)}</div><div class="ec-filmstrip" data-ec-filmstrip>${ecFilmstrip(m,ui)}</div></div>`;}
 return workHeading(m.slots.some(s=>s.image?.source==='sample')?'含课堂示例图':'我的图片作品')+(step===3?`<details class="cl-hint ec-review-hint"><summary>${e(imageSpecs[l.globalNumber].question)}</summary><p>${e(imageSpecs[l.globalNumber].answer)}</p></details>`:'')+`<div data-ec-live-image>${ecImagePaper(l,m)}</div>`+versionPicker(m,'image');
}
function gameControls(l,m,ui,step){const s=gameSpecs[l.globalNumber];if(step===0)return `<div class="cl-goals"><strong>试试这些规则</strong><ul>${s.checks.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div>`;
 if(step===1)return promptBox(m)+ecButton('用示例要求','reset-prompt');
 if(step===2)return ecButton('打开我的课堂程序','game-build',true);
 if(step===3){const presets=l.globalNumber===14?['移动慢一点','移动快一点','颜色换成蓝色']:l.globalNumber===15?['标题改为“我的星门迷宫”','颜色换成蓝色']:['初始金币改成300','怪物慢一点','波数改成4'],labels=l.globalNumber===14?['慢一点','快一点','换蓝色']:l.globalNumber===15?['换名字','换颜色']:['多些金币','怪物慢些','改成4波'];return ecField('我想这样改','request',m.request,{area:true,max:1000})+`<div class="cl-prompt-chips">${presets.map((x,i)=>`<button data-ec-action="game-example" data-value="${e(x)}">${e(labels[i])} ＋</button>`).join('')}</div>`+ecButton('看看效果','game-revise',true);}
 return naming(m)+checks(s.checks.map((x,i)=>[String(i),x]),m.checked.map(String))+ecButton('保存游戏','save',true);
}
function gameWork(l,m,ui,step){if(step===1)return `<article class="ec-plan"><span class="cl-tag">游戏规则</span><h2>${e(l.title)}</h2><div class="ec-rule-map">${gameSpecs[l.globalNumber].steps.map(([title,text],i)=>`<section><b>${i+1}</b><h3>${e(title)}</h3><p>${e(text)}</p></section>`).join('')}</div></article>`;
 if(step===2&&!ui.built)return `<div class="cl-empty-work"><span class="cl-mini-wheel" aria-hidden="true">${l.globalNumber===14?'✦':l.globalNumber===15?'⌘':'♜'}</span><h2>${e(l.outcome)}</h2><p>按左边按钮，打开这一版。</p></div>`;
 return `<div class="ec-game-heading">${workHeading(step===0?'先试玩 · 课堂示例':'我的课堂程序')}${ecButton('放大试玩','game-focus')}</div>`+'<div class="ec-game-holder" data-ec-game></div>'+(step!==0?versionPicker(m,'game'):'');
}
export function renderEarthClassroom(l,m,ui,step){const kind=earthKind(l),controls=kind==='text'?textControls(l,m,ui,step):kind==='image'?imageControls(l,m,ui,step):gameControls(l,m,ui,step),work=kind==='text'?textWork(l,m,ui,step):kind==='image'?imageWork(l,m,ui,step):gameWork(l,m,ui,step);return classroomFrame(l,ui,earthTasks[l.globalNumber],step,controls,work,{game:kind==='game',extraClass:'ec-app ec-'+kind});}

export function renderEarthWork(l,a){const kind=earthKind(l),m=a[kind+'Studio'];return `<div class="cl-saved ec-saved ec-${kind}"><a class="cl-saved-back" href="#works">${icon('back')}我的作品</a><header class="cl-saved-header">${lessonPortrait({lessonId:l.id})}<div class="cl-saved-heading"><span class="cl-tag">地球班 · 第 ${String(l.globalNumber).padStart(2,'0')} 课</span><h1>${e(a.title)}</h1><p data-ec-local-state></p></div><img class="cl-saved-friend" src="./assets/brand/diandian.webp" alt="点点"></header><div class="cl-saved-grid"><section class="cl-saved-stage" data-ec-saved-preview>${kind==='text'?ecTextPaper(m):kind==='image'?ecImagePaper(l,m):'<div class="ec-game-holder" data-ec-game></div>'}</section><aside class="cl-saved-tools"><div class="cl-saved-tools-mark">${icon('folder')}</div><h2>下载作品</h2>${ecButton('下载完整作品','download',true)}${ecButton('继续编辑','resume')}<details class="cl-history"><summary>更多保存方式</summary>${ecButton('下载编辑备份','backup')}${kind==='image'?m.slots.map((s,i)=>ecButton('下载'+s.label,'download-image',false,`data-index="${i}"`)).join(''):''}<label class="cl-backup-label">导入本课编辑备份<input type="file" data-ec-restore accept=".json,application/json"></label></details><details class="cl-history"><summary>修改记录</summary><ol>${m.versions.map(v=>`<li><b>${e(v.label||'我的版本')}</b><p>${e(v.request||v.prompt||'')}</p></li>`).join('')}</ol></details><p class="cl-feedback" data-feedback role="status" aria-live="polite"></p></aside></div></div>`;}
