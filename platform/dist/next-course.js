import {examplePrompt,storyboardExample} from './practice-flow.js';
import {escapeHtml as e,readState,draftFor,patchDraft,changeState} from './state.js';
import {storeFile,readFile,displayFiles,playableMediaDuration} from './local-files.js';
import {initialNextModel,paper,paperFor,sourceLesson,renderNextWork} from './next-course-view.js';
import {explorationScene,explorationAnswer} from './next-exploration.js';
import {mountStorybook,storyNarration} from './next-storybook.js';
import {nextLessonById} from './next-course-data.js';
import {paperExamples,parseWaterCSV,waterSummary,sourceSearch,exhibitionSources,recommendBooks,observationFlow,retrievalCase,retrievalCaseByKey,retrievalCases} from './next-practice-model.js';
import {mountClassifier,classifierDocument,fillClassifierReview} from './next-classifier.js';
import {annualProgramSource} from './annual-programs.js';
const blobDataURL=blob=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>no(Error('角色图读取失败，请重新放入。'));r.readAsDataURL(blob);});
import {wheelDocument} from './classroom-wheel.js';
import {mountAnnualProgram,readDemoRequest} from './annual-program-lab.js';
import {mountForestLab} from './forest-labs.js';
import {notebookProgram} from './next-programs.js';
import {initialImage,imageSpecs,imageSlotPrompt} from './project-studio-model.js';
import {imageChoiceIssues} from './earth-classroom-model.js';
import {imagePiece,imageHTML} from './image-studio.js';
import {hydrateMedia,uploadImage,mountZoom,downloadProject,imageCache,imageView} from './project-media.js';
import {mountTemplate} from './work-template.js';
import {mountRichCourseDemo} from './rich-course-demos.js';
import {mountCourseResult,safeResultDocument} from './course-result.js';
import {fileReferences,remapFiles,validateBackup} from './next-backup.js';
import {mountPoemLesson,poemHTML} from './poem-studio.js';
import {initialPoem,selectedPoem,sourceLabel,addPoemVersion,validatePoem} from './poem-studio-model.js';
import {currentVersion} from './classroom-model.js';
if(typeof window!=='undefined')addEventListener('message',event=>{if(event.data?.type!=='cr-height')return;const frame=[...document.querySelectorAll('iframe')].find(item=>item.contentWindow===event.source);if(!frame)return;const height=Math.round(Number(event.data.height));if(!(height>200))return;const current=Math.round(parseFloat(frame.style.height||'0'))||0;if(Math.abs(height+2-current)<10)return;frame.style.height=Math.min(height+2,5200)+'px';});
import {currentText} from './text-studio-model.js';
import {mountBailian,aiProgramSignature,selectedAINote,creationDetails} from './bailian-client.js';

const htmlDocument=(title,body)=>`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(title)}</title><style>body{margin:0;padding:30px;font:17px/1.9 system-ui,'Microsoft YaHei',sans-serif;background:#f3f1e5;color:#294958}main{max-width:920px;margin:auto;padding:32px;background:#fffdf4;border:1px solid #d8d8c1;border-radius:16px}h1{font-size:28px;color:#355c60}p,pre{font:inherit;white-space:pre-wrap;overflow-wrap:anywhere}small{color:#64765c}figure.card-art{margin:0 0 18px}figure.card-art img{display:block;max-width:100%;max-height:330px;width:auto;border-radius:12px;border:1px solid #d8d8c1}figure.card-art figcaption{font-size:13px;color:#64765c;margin-top:8px;line-height:1.7}img,svg,audio,video{max-width:100%;height:auto}table{width:100%;border-collapse:collapse}td,th{border:1px solid #d5dbc7;padding:9px;text-align:left}blockquote{padding:15px;border-left:3px solid #8ca781;background:#eff3e5}@media(max-width:600px){body{padding:10px}main{padding:19px}h1{font-size:23px}}</style><main><h1>${e(title)}</h1>${body}</main></html>`;
export function programSignature(settings={}){return JSON.stringify(Object.fromEntries(['title','items','color','seconds','role','scene','startingCoins','baseLives','waveCount','monsterSpeed','tasks','fractions','button','noRepeat'].filter(k=>settings[k]!==undefined).map(k=>[k,settings[k]])));}
const defaultSettings=l=>({title:l.outcome,color:'#56876a',seconds:60,items:['跳绳','画画','读书','踢球','下棋','听音乐']});
function currentProgram(l,d,m){return l.programMode==='fractions'||l.programMode==='tasks'?m.localProgram||defaultSettings(l):d.workspaces?.program||defaultSettings(l);}
function programSource(l,settings){return l.programMode==='wheel'?wheelDocument(settings):['fractions','tasks'].includes(l.programMode)?notebookProgram(l.programMode,settings):annualProgramSource(l.programMode,settings);}
function chartSVG(rows){const max=Math.max(1,...rows.map(r=>r.value||0)),w=760,h=330,step=640/Math.max(rows.length,1);return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="按原记录绘制的用水量柱状图"><rect width="760" height="330" fill="#fffdf4"/><text x="30" y="32" fill="#31535e" font-family="sans-serif" font-size="19">课堂用水记录（升）</text>${[0,1,2,3,4].map(i=>{const y=260-i*48;return `<line x1="66" x2="735" y1="${y}" y2="${y}" stroke="#dfe5d4"/><text x="50" y="${y+5}" text-anchor="end" fill="#6a7d65" font-size="12">${Math.round(max*i/4*10)/10}</text>`;}).join('')}${rows.map((r,i)=>{const x=80+i*step,bw=Math.min(step*.62,72),bh=r.value===null?0:r.value/max*192;return `<g><rect x="${x}" y="${260-bh}" width="${bw}" height="${bh}" rx="5" fill="${i%2?'#80a39b':'#719577'}"/><text x="${x+bw/2}" y="${r.value===null?240:250-bh}" text-anchor="middle" fill="#3f6153" font-size="13">${r.value===null?'缺失':r.value}</text><text x="${x+bw/2}" y="290" text-anchor="middle" fill="#536e64" font-size="12">${e(r.label)}</text></g>`;}).join('')}</svg>`;}
export function nextCompletionProblem(l,m,d){
 if(!m.title?.trim())return '先给作品起个名字。';
 if(m.checks?.length!==3)return '打开作品，把三项检查逐一做完。';
 if(!m.reflection?.trim())return '写一句自己的选择或发现。';
 if(m.recordKind==='external'){
  const files=d.files||[];if(!files.length)return '先把实际工具完成的文件放入本课。';
  if((l.practiceType==='program'||l.globalNumber>=31)&&!files.some(f=>f.mime==='text/html'))return '这里需要能实际打开的网页程序，截图或说明文件不能代替。';
  if(l.practiceType==='classifier'&&!files.some(f=>f.mime==='text/html'))return '分类器要带入能打开使用的网页文件，只有截图还不能测试。';
  if(['audio','music'].includes(l.practiceType)&&!files.some(f=>f.mime.startsWith('audio/')))return '先放入能播放的实际音频。';
  if(['audio','music'].includes(l.practiceType)&&!m.text?.trim())return l.practiceType==='audio'?'把校对后的广播稿也放进本课。':'写下片头的用途、选择理由和来源。';
  if([27,28].includes(l.globalNumber)&&files.filter(f=>f.mime.startsWith('video/')).length<(l.globalNumber===27?4:1))return l.globalNumber===27?'请带入四段能独立播放的镜头。':'先放入实际导出的完整视频。';
  return '';
 }
 if(l.practiceType==='classifier')return !m.classifier?.model?'先训练分类器。':new Set((m.classifier.records||[]).filter(r=>r.modelTime===m.classifier.trainedAt).map(r=>r.sourceId||r.source)).size<2?'这次训练后，再用两张不同的新图考一考。':'';
 if(l.practiceType==='program')return m.programProof!==(m.ai?.programHtml?aiProgramSignature(m.ai.programHtml):programSignature(currentProgram(l,d,m)))?'这版还没有实际操作记录：回实践页，在作品框里点几下、把分数涂一涂试玩一遍，再回来保存。':'';
 if(l.practiceType==='image'){
  if(!m.image?.slots?.length||m.image.slots.some(s=>!s.image))return '还有图片没放进作品。';
  if(l.sourceNumber===8&&!m.image.recall)return '第三格是回忆昨夜，请加回忆提示。';
  const issues=imageChoiceIssues(sourceLesson(l),m.image,true);if(issues.length)return '参考图与当前要求还不一致，请换入自己的对应图片，或选择按参考条件练习。';
 }
 if(l.practiceType==='data'){try{const rows=parseWaterCSV(m.data?.csv||'');if(!waterSummary(rows).known)return '至少需要一条已记录的数据。';}catch(err){return err.message;}}
 if(l.practiceType==='retrieval'&&!m.retrieval?.searched)return '先提一个问题，实际查找资料。';
 if(l.practiceType==='retrieval'&&!m.retrieval?.reply?.trim())return '找到资料后，再写一句带资料编号的回答。';
 if(l.practiceType==='recommend'&&!m.recommend?.seen)return '先选择读者条件，查看并核对三本书。';
 if(l.practiceType==='workflow'&&(!m.workflow?.confirmed||!m.workflow?.report))return '先核对观察记录，再整理日报。';
 if(l.practiceType==='template'){
  const t=d.templateDesign;if(!t)return '先回实践页制作作品。';
  if(l.globalNumber===25&&t.text?.some(x=>!x.trim()))return '四段剧本需要各有动作和短旁白。';
  if(l.globalNumber===26&&Object.keys(t.files||{}).length<6)return '角色、场景与四格分镜还没放齐。';
  if([25,26].includes(l.globalNumber)&&!d.files?.some(f=>f.mime==='text/html'))return '先点“收进本课作品”，再打开完整作品检查。';
  if(l.globalNumber===27&&[0,1,2,3].some(i=>!t.files?.[i]?.mime.startsWith('video/')))return '还缺可播放的镜头，四段都要放入。';
  if(l.globalNumber===28&&!d.files?.some(f=>f.mime.startsWith('video/')))return '先导出完整视频，再打开检查。';
  if(l.globalNumber>=31&&!d.files?.some(f=>f.mime==='text/html'))return '先把完整互动作品收进本课。';
 }
 if(['audio','music'].includes(l.practiceType)&&!d.files?.some(f=>f.mime.startsWith('audio/')))return '先放入实际可播放的音频，只有文字要求还不是音频作品。';
 if(['poem','notice','observation','hints','plan','detective','credits'].includes(l.practiceType)&&!m.text?.trim())return '先把实际作品内容写好或带入。';
 if(l.practiceType==='poem'&&m.text.trim().split(/\r?\n/).filter(x=>x.trim()).length!==4)return '小诗需要四行，每行单独一行。';
 if(l.practiceType==='detective'&&/〔试玩后自己填写〕|〔自己填写〕/.test(m.text))return '程序案例还没有自己的试玩记录，先补好再保存。';
 if(l.practiceType==='credits'&&m.text.split(/\r?\n/).filter(x=>/[：:]\s*\S+/.test(x)).length<3)return '至少补好作品名、材料来源和自己的选择，不只保留格式。';
 return '';
}
let bottleCardUri;
async function bottleCard(){
 if(bottleCardUri)return bottleCardUri;
 const img=new Image();img.src='./assets/lesson-quality/blue-bottle.webp';
 await new Promise((ok,no)=>{img.onload=ok;img.onerror=()=>no(Error('水杯参考图没有载入。'));});
 const w=Math.min(680,img.naturalWidth||680),h=Math.round((img.naturalHeight||680)*w/(img.naturalWidth||680));
 const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);
 bottleCardUri=c.toDataURL('image/jpeg',0.82);
 return bottleCardUri;
}
let campusCardUri;
async function campusCard(){
 if(campusCardUri)return campusCardUri;
 const img=new Image();img.src='./assets/lesson-quality/campus-visit.webp';
 await new Promise((ok,no)=>{img.onload=ok;img.onerror=()=>no(Error('校园参观图没有载入。'));});
 const w=Math.min(720,img.naturalWidth||720),h=Math.round((img.naturalHeight||720)*w/(img.naturalWidth||720));
 const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);
 campusCardUri=c.toDataURL('image/jpeg',0.82);
 return campusCardUri;
}
export async function exportCurrent(l,m,d){
 if(l.practiceType==='classifier'&&!m.classifier?.model)throw Error('先到实践页训练分类器，再用新图片考一考。');
 if(l.practiceType==='data'&&!m.data?.csv)throw Error('先到实践页放入用水记录，再来看看图表。');
 if(l.practiceType==='retrieval'&&!m.retrieval?.searched)throw Error('先到实践页提一个问题，看看资料里能找到什么。');
 if(l.practiceType==='retrieval'&&!m.retrieval?.reply?.trim())throw Error('先到实践页写一句带资料编号的回答，再来看成品。');
 if(l.practiceType==='recommend'&&!m.recommend?.seen)throw Error('先到实践页选一选阅读条件，看看推荐的书。');
 if(l.practiceType==='workflow'&&!m.workflow?.report)throw Error('先到实践页核对观察记录，再整理日报。');
 if(['notice','observation','hints','plan','detective','credits'].includes(l.practiceType)&&!m.text?.trim())throw Error('先到实践页写好或带入作品，再来看看成品。');
 if(l.practiceType==='poem'){if(!m.poem||!selectedPoem(m.poem))throw Error('先选一份诗稿。');return poemHTML({...m.poem,title:m.title});}
 if(l.practiceType==='program')return m.ai?.programHtml?safeResultDocument(m.ai.programHtml):programSource(l,{...(m.localProgram||currentProgram(l,d,m)),...(m.projectRoles?.hero?{heroArt:m.projectRoles.hero}:{}),...(m.projectRoles?.bird?{birdArt:m.projectRoles.bird}:{})});
 if(l.practiceType==='classifier')return classifierDocument(m.classifier);
 if(l.practiceType==='image'){
  if(!m.image?.slots?.length||m.image.slots.some(s=>!s.image))throw Error('先到实践页把图片放进作品，再来看看成品。');
  return imageHTML(sourceLesson(l),{...m.image,title:m.title});
 }
 if(l.practiceType==='data'){const rows=parseWaterCSV(m.data.csv),summary=waterSummary(rows);return htmlDocument(m.title,chartSVG(rows)+`<p>已记录${summary.known}条，缺失${summary.missing}条，已记录总量${summary.total}升。缺失没有补成0。</p><pre>${e(m.data.csv)}</pre><small>数据由学生提供；课堂默认值为模拟记录。</small>${selectedAINote(l,m)}`);}
 if(l.practiceType==='retrieval'){
  const r=m.retrieval,hits=r.hits||sourceSearch(r.question,r.sources),caseItem=retrievalCaseByKey(r.caseKey||retrievalCase(hits));
  const list=(r.history||[]).map(h=>`<li>${e(h.question)} → ${e(retrievalCaseByKey(h.caseKey)?.label||h.caseKey)}${h.hitIds?.length?'（'+e(h.hitIds.join('、'))+'）':''}</li>`).join('');
  return htmlDocument(m.title,`<h2>我问的问题</h2><p>${e(r.question)}</p><h2>情形判断</h2><p>${e(caseItem?.label||'未判断')}。${e(caseItem?.verdict||'')}</p><h2>第 1 步 · 查到的原句</h2>${hits.length?hits.map(s=>`<h3>${e(s.id+' '+s.title)}</h3><blockquote>${e(s.text)}</blockquote>`).join(''):'<p>现有资料中没有能支持回答的片段。</p>'}<h2>第 2 步 · 我组织的回答</h2><p>${e(r.reply)}</p><h2>换资料再查一次</h2>${(r.history||[]).length>1?`<ol>${list}</ol><p>结论跟着资料和问题变，说明助手看的是给定资料，不是记住的答案。</p>`:'<p>只查了一次。改一张资料卡或换一个问题重新查找，才能看出结论会不会跟着资料变。</p>'}<small>原句来自课堂资料卡；S4 未经老师核对，不能单独当依据。</small>${selectedAINote(l,m)}`);
 }
 if(l.practiceType==='recommend')return htmlDocument(m.title,recommendBooks(m.recommend).map(b=>`<h2>${e(b.title)}</h2><p>${e(b.description)}</p><p>${e(b.reason)}</p>`).join('')+'<small>按已核对的书目筛选；篇幅为课堂安排，不是统一阅读分级。</small>'+selectedAINote(l,m));
 if(l.practiceType==='workflow')return htmlDocument(m.title,`<pre>${e(m.workflow.report)}</pre><small>以上记录经本地规则整理和学生核对。</small>${selectedAINote(l,m)}`);
 if(l.globalNumber===6&&l.practiceType==='plan'){
  const src=await campusCard();
  return htmlDocument(m.title,`<figure class="card-art"><img src="${src}" alt="校园参观图：左边图书馆，中间校园花园，右边科学教室"><figcaption>校园参观图 · 图书馆先开放，花园在中间，科学教室后开放</figcaption></figure><pre>${e(m.text)}</pre><small>${e(m.source)} · ${e(l.title)}</small>`);
 }
 if(l.globalNumber===3&&l.practiceType==='observation'){
  const src=await bottleCard();
  return htmlDocument(m.title,`<figure class="card-art"><img src="${src}" alt="课堂水杯图：蓝色杯身、白色杯盖，杯盖上有提环"><figcaption>课堂水杯图 · 图里能看到：蓝色杯身、白色杯盖、杯盖上的提环</figcaption></figure><pre>${e(m.text)}</pre><small>${e(m.source)} · ${e(l.title)}</small>`);
 }
 return htmlDocument(m.title,`<pre>${e(m.text)}</pre><small>${e(m.source)} · ${e(l.title)}</small>`);
}
function injectEvidence(html,token,mode){const probe=`<script>(()=>{let used=false,moved=false,sent='',last='';const token=${JSON.stringify(token)},mode=${JSON.stringify(mode)};document.addEventListener('click',ev=>{if(!ev.isTrusted)return;used=true;if(ev.target.closest('[data-key]'))moved=true;});document.addEventListener('pointerdown',ev=>{if(!ev.isTrusted)return;used=true;if(ev.target.closest('[data-key]'))moved=true;});document.addEventListener('change',ev=>{if(ev.isTrusted)used=true;});document.addEventListener('submit',ev=>{if(ev.isTrusted)used=true;});document.addEventListener('keydown',ev=>{if(!ev.isTrusted)return;if(ev.key.startsWith('Arrow'))moved=true;used=true;});setInterval(()=>{const main=document.querySelector('main'),wheel=document.getElementById('result');let ready=mode==='tower'?Number(main?.dataset.shots)>0:mode.startsWith('forest')?moved&&main?.dataset.status==='playing':mode==='wheel'?(wheel?.dataset.selected!==undefined||wheel?.dataset.index!==undefined):used;if(!ready)return;let tasks,fractions;try{tasks=JSON.parse(document.documentElement.dataset.tasks||'null');fractions=JSON.parse(document.documentElement.dataset.fractions||'null');}catch{}const signature=JSON.stringify(tasks||fractions||true);if(signature===last)return;last=signature;parent.postMessage({type:'next-course-evidence',token,mode,tasks,fractions},'*');},300);})();<\/script>`;return html.includes('</body>')?html.replace('</body>',probe+'</body>'):html+probe;}

export function mountNextLesson(root,l,phase,{go,toast}){
 if(phase===-1)return mountZoom(root);
 let m=initialNextModel(l,draftFor(l.id)),closed=false,filesView,urls=[],disposers=[],frame,observer,loading=false;
 const live=()=>draftFor(l.id),status=text=>{if(!closed){const el=root.querySelector('[data-next-status]');if(el)el.textContent=text;else toast?.(text);}},persist=()=>{const r=patchDraft(l.id,{nextModel:structuredClone(m),prompt:m.prompt});root.querySelectorAll('[data-next-save-status]').forEach(n=>n.textContent=r.persisted?'':'暂时无法保存，请下载作品备份');return r;};
 const adopt=async p=>{try{const f=await p;if(closed)f?.();else if(typeof f==='function')disposers.push(f);}catch(err){status(err.message);}};
 const copy=async(text,el)=>{try{await navigator.clipboard.writeText(text);if(el)el.textContent='已复制。';else status('已复制。');}catch{if(el)el.textContent='请选中文字手动复制。';else status('请选中文字手动复制。');}};
 if(phase===3){
  const sampleFrame=root.querySelector('[data-practice-example-program]');if(sampleFrame)sampleFrame.srcdoc=safeResultDocument(programSource(l,defaultSettings(l)));
  root.querySelectorAll('[data-practice-example-slot]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.practiceExampleSlot),spec=imageSpecs[l.sourceNumber];root.querySelectorAll('[data-practice-example-slot]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));root.querySelector('[data-practice-example-prompt]').textContent=examplePrompt(l,i);root.querySelector('[data-practice-example-image]').innerHTML=imageView(spec.samples[i],spec.labels[i])+'<p>'+e(spec.captions[i])+'</p>';});
 }
 root.querySelectorAll('[data-practice-story-slot]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.practiceStorySlot);root.querySelectorAll('[data-practice-story-slot]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));root.querySelector('[data-practice-example-prompt]').textContent=examplePrompt(l,i);const wrapper=document.createElement('div');wrapper.innerHTML=storyboardExample(i);root.querySelector('[data-practice-story-image]').innerHTML=wrapper.querySelector('[data-practice-story-image]').innerHTML;});
 if(phase===3&&l.globalNumber===27)root.querySelectorAll('[data-rc-shot]').forEach(b=>b.addEventListener('click',()=>{root.querySelector('[data-practice-example-prompt]').textContent=examplePrompt(l,Number(b.dataset.rcShot));}));
 const zoom=mountZoom(root);disposers.push(zoom);mountStorybook(root,l);
 root.querySelectorAll('[data-next-field]').forEach(n=>n.oninput=()=>{m[n.dataset.nextField]=n.value;if(n.dataset.nextField==='text'){m.checks=[];m.source=m.source==='课堂样例'?'课堂样例改写':m.source;const panel=root.querySelector('[data-next-paper-preview]');if(panel)panel.innerHTML=paperFor(l.globalNumber,m.title,m.text,m.source);}if(n.dataset.nextField==='title'){const panel=root.querySelector('[data-next-paper-preview]');if(panel)panel.innerHTML=paperFor(l.globalNumber,m.title,m.text,m.source);}persist();});
 root.querySelectorAll('[data-next-concept]').forEach(b=>b.onclick=()=>{m.conceptChoice=Number(b.dataset.nextConcept);persist();root.querySelectorAll('[data-next-concept]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));root.querySelector('[data-exploration-art]').innerHTML=explorationScene(l.globalNumber,m.conceptChoice);root.querySelector('[data-next-lab-output]').innerHTML=explorationAnswer(l.globalNumber,m.conceptChoice);});
 root.querySelector('[data-next-concept-reason]')?.addEventListener('input',ev=>{m.conceptReason=ev.target.value.slice(0,140);persist();});
 root.querySelector('[data-next-read]')?.addEventListener('click',()=>{const el=root.querySelector('[data-next-read-status]');if(!window.speechSynthesis){el.textContent='这台设备暂不提供朗读，可以直接阅读讲解。';return;}const voice=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith('zh'));if(!voice){el.textContent='没有可用的本地中文声音，可以直接阅读讲解。';return;}speechSynthesis.cancel();const speech=new SpeechSynthesisUtterance(storyNarration(l));speech.voice=voice;speech.lang=voice.lang;speech.rate=.9;speechSynthesis.speak(speech);el.textContent='正在使用设备本地朗读。';});
 root.querySelector('[data-next-copy-standard]')?.addEventListener('click',()=>copy(l.prompt,root.querySelector('[data-next-copy-status]')));
 root.querySelector('[data-next-speak-sample]')?.addEventListener('click',()=>{const note=root.querySelector('[data-next-sample-voice-status]'),fallback=()=>{note.textContent='设备没有可用的本地中文声音。可以自己读一遍，或到实践页用百炼生成配音。';},start=voice=>{speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(paperExamples[7].text);utterance.voice=voice;utterance.lang=voice.lang;utterance.rate=.9;speechSynthesis.speak(utterance);note.textContent='正在本地朗读，请对照原稿听一遍。';},trySpeak=()=>{const voice=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith('zh'));if(voice){start(voice);return true;}return false;};if(!window.speechSynthesis){fallback();return;}if(trySpeak())return;note.textContent='正在准备设备里的中文声音……';speechSynthesis.addEventListener('voiceschanged',()=>{trySpeak()||fallback();},{once:true});setTimeout(()=>{if(note.textContent.includes('正在准备'))trySpeak()||fallback();},1500);});
 const tracks=root.querySelectorAll('[data-nc-audio]');if(tracks.length){const clock=seconds=>Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0');tracks.forEach(audio=>{const note=audio.parentElement?.querySelector('[data-nc-audio-note]');audio.addEventListener('loadedmetadata',()=>{if(note&&Number.isFinite(audio.duration))note.textContent='时长 '+clock(audio.duration);});audio.addEventListener('play',()=>tracks.forEach(other=>{if(other!==audio)other.pause();}));audio.addEventListener('error',()=>{if(note)note.textContent='这段试听没加载出来，刷新页面再看；也可以先用页面底部的带入音频。';});});}
 root.querySelector('[data-next-copy-prompt]')?.addEventListener('click',()=>copy(m.prompt));
 root.querySelector('[data-next-reset-prompt]')?.addEventListener('click',()=>{m.prompt=l.prompt;const n=root.querySelector('[data-next-field=prompt]');if(n)n.value=m.prompt;persist();});

 async function refreshFiles(){if(closed)return;const panel=root.querySelector('[data-next-file-list]');if(!panel)return;filesView?.dispose();filesView=await displayFiles(panel,live().files||[],i=>{const d=live(),refs=[...(d.files||[])];refs.splice(i,1);patchDraft(l.id,{files:refs});void refreshFiles();});if(closed)filesView.dispose();}
 root.querySelector('[data-next-files]')?.addEventListener('change',async ev=>{const note=root.querySelector('[data-next-file-status]');try{for(const f of ev.target.files){if(/^(audio|video)\//.test(f.type))await playableMediaDuration(f);const ref=await storeFile(f);if(closed)return;patchDraft(l.id,{files:[...(live().files||[]),ref]});}note.textContent='文件已收进本课，可以到结果页打开。';await refreshFiles();}catch(err){note.textContent=err.message;}ev.target.value='';});
 const attached=()=>{if(!closed)void refreshFiles();};root.addEventListener('template-attached',attached);disposers.push(()=>root.removeEventListener('template-attached',attached));
 if(phase===3)void refreshFiles();

 if(root.querySelector('[data-leaf-lab]'))void adopt(mountClassifier(root,m.classifier,x=>{m.classifier=x;m.checks=[];persist();}));
 if(root.querySelector('[data-leaf-review-test]'))void fillClassifierReview(root);
 if(l.practiceType==='poem'&&phase===3)disposers.push(mountPoemLesson(root,l,m.poem||initialPoem({}),3,{go,toast,onChange:value=>{m.poem=value;m.title=value.title;m.prompt=value.prompt;m.text=selectedPoem(value)?.lines.join('\n')||'';m.source=sourceLabel(selectedPoem(value)?.source);m.checks=[];persist();}}));
 if(root.querySelector('[data-template-editor]'))void adopt(mountTemplate(root,l));
 if(root.querySelector('[data-rich-demo]')||root.querySelector('.rc-demo'))disposers.push(mountRichCourseDemo(root,l)||(()=>{}));
 if(phase===4){
  if(m.recordKind==='external'||['template','audio','music'].includes(l.practiceType))void adopt(mountCourseResult(root,l,live()));
  else void(async()=>{const stage=root.querySelector('[data-result-stage]'),actions=root.querySelector('[data-result-actions]');try{const html=await exportCurrent(l,m,live());if(closed)return;const f=document.createElement('iframe');f.title='当前这版作品';f.sandbox='allow-scripts allow-forms';f.srcdoc=safeResultDocument(html);stage.replaceChildren(f);const url=URL.createObjectURL(new Blob([html],{type:'text/html'}));urls.push(url);actions.innerHTML=`<a href="${url}" download="${e(m.title)}.html">下载当前作品</a><span>当前草稿 · 保存后收进我的作品</span>`;const select=root.querySelector('[data-result-file]');if(select)select.closest('label').remove();}catch(err){if(!closed)stage.innerHTML=`<div class="cr-state"><p>${e(err.message||'先回实践页补好作品。')}</p><a href="#lesson/${l.id}/m/3">回实践页 →</a></div>`;}})();
 }

 if(root.querySelector('[data-next-program]')){
  const outer=root.querySelector('[data-next-program]'),container=outer.querySelector('[data-nc-program-content]'),reference=phase!==3,token=crypto.randomUUID();
  const evidence=ev=>{if(closed||reference||ev.source!==frame?.contentWindow||ev.data?.type!=='next-course-evidence'||ev.data.token!==token)return;if(l.programMode==='tasks'&&Array.isArray(ev.data.tasks)&&ev.data.tasks.length<=100){m.localProgram={...currentProgram(l,live(),m),tasks:ev.data.tasks};}if(l.programMode==='fractions'&&Array.isArray(ev.data.fractions)&&ev.data.fractions.length===2&&ev.data.fractions.every(v=>[2,4,8].includes(v.denominator)&&Number.isInteger(v.numerator)&&v.numerator>=0&&v.numerator<=v.denominator)){m.localProgram={...currentProgram(l,live(),m),fractions:ev.data.fractions};}m.programProof=m.ai?.programHtml?aiProgramSignature(m.ai.programHtml):programSignature(currentProgram(l,live(),m));m.checks=[];persist();};window.addEventListener('message',evidence);disposers.push(()=>window.removeEventListener('message',evidence));
  
  if(!reference&&m.ai?.programHtml){
   container.innerHTML='<div class="nc-notebook-shell"><div class="nc-notebook-tools"><strong>我的AI程序 · 点击、操作后检查这一版</strong><button class="btn" data-ba-classroom>查看课堂参考版</button></div><div data-ba-program-frame></div></div>';
   frame=document.createElement('iframe');frame.title='百炼生成的实际程序';frame.className='nc-notebook-frame';frame.sandbox='allow-scripts allow-forms';frame.srcdoc=safeResultDocument(injectEvidence(m.ai.programHtml,token,'generated'));container.querySelector('[data-ba-program-frame]').replaceChildren(frame);
   container.querySelector('[data-ba-classroom]').onclick=()=>{m.ai.previousProgram=m.ai.programHtml;delete m.ai.programHtml;m.programProof=null;m.checks=[];persist();go('lesson/'+l.id+'/m/3');};
  }else if(!reference&&!['fractions','tasks'].includes(l.programMode)){
   const d=live(),roles=m.projectRoles||{},seed={...(d.workspaces?.program||{}),...(roles.hero?{heroArt:roles.hero}:{}),...(roles.bird?{birdArt:roles.bird}:{})};
   disposers.push(mountAnnualProgram(container,l,seed,value=>{const {heroArt,birdArt,...rest}=value;const before=programSignature(currentProgram(l,live(),m));patchDraft(l.id,{workspaces:{...live().workspaces,program:rest}});if(before!==programSignature(rest)){m.programProof=null;m.checks=[];persist();}},{transformHTML:html=>injectEvidence(html,token,l.programMode),onFrame:f=>{frame=f;}}));
  }else{
   let settings=reference?defaultSettings(l):currentProgram(l,live(),m);if(!reference&&!m.localProgram){m.localProgram=structuredClone(settings);persist();}
   const requestExample='标题改为“我的'+(l.programMode==='fractions'?'分数图卡':l.programMode==='tasks'?'任务清单':'课堂程序')+'”。';
   container.innerHTML=`<div class="nc-notebook-shell"><div class="nc-notebook-tools"><button class="btn" data-next-program-full>放大试玩</button></div><div data-next-program-frame></div></div>${!reference?`<section class="nc-support"><h3>用文字试一项修改</h3><p class="nc-source">本地支持改标题；自由修改请用上方的AI创作区。例：${e(requestExample)}</p><textarea data-next-notebook-request rows="2" class="nc-program-request">${e(requestExample)}</textarea><div class="nc-actions"><button class="btn" data-next-notebook-apply>应用这项本地改动</button></div><p data-next-notebook-status role="status"></p></section>`:''}`;
   const draw=()=>{frame=document.createElement('iframe');frame.title='实际程序演示';frame.className='nc-notebook-frame';frame.sandbox='allow-scripts allow-forms';frame.srcdoc=safeResultDocument(injectEvidence(programSource(l,settings),token,l.programMode));container.querySelector('[data-next-program-frame]').replaceChildren(frame);};draw();
   container.querySelector('[data-next-notebook-apply]')?.addEventListener('click',()=>{const text=container.querySelector('[data-next-notebook-request]').value,reply=container.querySelector('[data-next-notebook-status]');if(!/^标题(?:改为|改成|换成)[“"][^”"]{1,40}[”"][。\s]*$/.test(text.trim())){reply.textContent='这项要求已保留，当前本地练习只支持改标题，自由修改请用上方的AI创作区。';return;}const r=readDemoRequest(text,settings,l.programMode);if(r.error){reply.textContent=r.error;return;}settings=r.settings;m.localProgram=structuredClone(settings);m.programProof=null;m.checks=[];persist();draw();reply.textContent='标题已实际修改，请操作这一版后再保存。';});
   container.querySelector('[data-next-program-full]').onclick=()=>{const el=container.querySelector('.nc-notebook-shell'),open=!el.classList.contains('nc-notebook-full');el.classList.toggle('nc-notebook-full',open);container.querySelector('[data-next-program-full]').textContent=open?'回到课堂':'放大试玩';};
  }
  if(!reference){const labDraft=draftFor(l.id).forestLab||{};disposers.push(mountForestLab(root,l,labDraft,value=>{patchDraft(l.id,{forestLab:value});}));}
 }

 if(l.practiceType==='image'&&phase===3){
  const old=sourceLesson(l),starting=!m.image;m.image||=initialImage(old,{});if(starting)m.title=m.image.title;m.image.lessonId=l.id;
  let paintVersion=0;
  const paint=async()=>{const generation=++paintVersion;try{await hydrateMedia(m.image,urls);if(closed||generation!==paintVersion)return;root.querySelector('[data-next-image-preview]').innerHTML=imagePiece(old,m.image);const issues=imageChoiceIssues(old,m.image,true);root.querySelector('[data-next-image-match]').textContent=issues.length?issues[0].message:'';}catch(err){status(err.message);}};
  root.querySelector('[data-next-city-title]')?.addEventListener('click',()=>{m.title=m.image.values.city+' · 我的家乡';m.image.title=m.title;root.querySelector('[data-next-image-title]').value=m.title;persist();void paint();});
  root.querySelector('[data-next-image-title]').oninput=ev=>{m.image.title=ev.target.value;m.title=ev.target.value;persist();void paint();};
  const syncImageRequest=()=>{const input=root.querySelector('[data-ba-prompt]');if(input){const i=Number(root.querySelector('[data-ba-slot]')?.value)||0;m.ai||={history:[]};m.ai.activeSlot=i;if(l.globalNumber===18&&root.querySelector('[data-ba-brand]'))root.querySelector('[data-ba-brand]').checked=i===0;input.value=imageSlotPrompt(old,m.image,i);input.dispatchEvent(new Event('input',{bubbles:true}));}};
  root.querySelector('[data-ba-slot]')?.addEventListener('change',syncImageRequest);
  root.querySelectorAll('[data-next-image-value]').forEach(n=>n.oninput=()=>{m.image.values[n.dataset.nextImageValue]=n.value;m.checks=[];syncImageRequest();persist();void paint();});
  root.querySelectorAll('[data-next-image-caption]').forEach(n=>n.oninput=()=>{m.image.slots[Number(n.dataset.nextImageCaption)].caption=n.value;m.checks=[];syncImageRequest();persist();void paint();});
  root.querySelectorAll('[data-next-image-upload]').forEach(n=>n.onchange=async()=>{const f=n.files[0];if(!f)return;try{const image=await uploadImage(f,'external');if(closed)return;m.image.slots[Number(n.dataset.nextImageUpload)].image=image;m.checks=[];persist();await paint();status('已换入自己的图片，请按当前要求核对。');}catch(err){status(err.message);}n.value='';});
  root.querySelector('[data-next-image-samples]').onclick=()=>{m.image.slots=m.image.slots.map((s,i)=>({...s,image:structuredClone(imageSpecs[old.globalNumber].samples[i])}));m.checks=[];persist();void paint();status('已放入课堂参考图，图片没有按自由要求重新生成。');};
  root.querySelector('[data-next-image-condition]').onclick=()=>{m.image.versions.push({id:crypto.randomUUID(),label:'恢复参考条件前',values:structuredClone(m.image.values),slots:structuredClone(m.image.slots),title:m.image.title,author:m.image.author});m.image.values=Object.fromEntries(imageSpecs[old.globalNumber].fields.map(([key,,value])=>[key,value]));persist();go(`lesson/${l.id}/m/3`);};
  root.querySelector('[data-next-import-image]').onclick=()=>{const oldWork=readState().artifacts.find(a=>l.reusableLegacySources.includes(a.lessonId)&&a.imageStudio?.slots?.length===m.image.slots.length);if(!oldWork){status('还没有可带入的对应图稿，可以先用课堂材料。');return;}m.image=structuredClone(oldWork.imageStudio);m.image.lessonId=l.id;m.image.importedFrom={artifactId:oldWork.id,title:oldWork.title};m.checks=[];persist();go('lesson/'+l.id+'/m/3');};
  root.querySelector('[data-next-recall]')?.addEventListener('change',ev=>{m.image.recall=ev.target.checked;persist();void paint();});
  void paint();persist();
 }

 const dataRoot=root.querySelector('[data-next-data]');if(dataRoot){
  const input=dataRoot.querySelector('[data-water-input]'),paint=()=>{try{const rows=parseWaterCSV(input.value),s=waterSummary(rows);dataRoot.querySelector('[data-water-summary]').innerHTML=`<span class="nc-eyebrow">按原记录统计</span><strong>${s.total} 升</strong><dl><dt>已记录</dt><dd>${s.known} 条</dd><dt>缺失</dt><dd>${s.missing} 条</dd><dt>已记录均值</dt><dd>${s.average??'—'} 升</dd></dl>`;dataRoot.querySelector('[data-water-chart-preview]').innerHTML=chartSVG(rows);dataRoot.querySelector('[data-water-status]').textContent='缺失未补成0，图表按每条原记录绘制。';if(phase===3){m.data={csv:input.value,summary:s};m.checks=[];persist();}}catch(err){dataRoot.querySelector('[data-water-status]').textContent=err.message;dataRoot.querySelector('[data-water-chart-preview]').replaceChildren();dataRoot.querySelector('[data-water-summary]').replaceChildren();}};
  dataRoot.querySelector('[data-water-chart]').onclick=paint;dataRoot.querySelector('[data-water-example]').onclick=()=>{input.value='日期,用水量（升）\n周一,18\n周二,16\n周三,\n周四,13\n周五,12';paint();};input.oninput=()=>{if(phase===3){m.data={csv:input.value};m.checks=[];persist();dataRoot.querySelector('[data-water-status]').textContent='记录已改动，请重新画图。';dataRoot.querySelector('[data-water-chart-preview]').replaceChildren();dataRoot.querySelector('[data-water-summary]').replaceChildren();}};paint();
 }
 const books=root.querySelector('[data-next-books]');if(books){const paint=()=>{const preferences={topic:books.querySelector('[data-book-topic]').value,level:Number(books.querySelector('[data-book-level]').value),diverse:books.querySelector('[data-book-diverse]').checked,seen:true},list=recommendBooks(preferences);books.querySelector('[data-book-results]').innerHTML=list.map(b=>`<article><div class="nc-book-spine"><span aria-hidden="true">${({自然:'❧',太空:'✦',冒险:'♧',童话:'◈'})[b.topic]}</span><b>${e(b.title)}</b></div><p><strong>${e(b.id)} · ${e(b.topic)}</strong><br>${e(b.reason)}<br>${e(b.description)}<br><a href="${e(b.source)}" target="_blank" rel="noopener">${e(b.author)} · 查来源 ↗</a></p></article>`).join('');if(phase===3){m.recommend=preferences;m.checks=[];persist();}};books.querySelectorAll('select,input').forEach(n=>n.onchange=paint);paint();}
 const retrieval=root.querySelector('[data-next-retrieval]');
 if(retrieval){
  const query=retrieval.querySelector('[data-source-question]'),answer=retrieval.querySelector('[data-source-answer]'),verdict=retrieval.querySelector('[data-source-verdict]'),reply=retrieval.querySelector('[data-source-reply]'),recheck=retrieval.querySelector('[data-source-recheck]');
  const caseButtons=[...retrieval.querySelectorAll('[data-source-case]')];
  const readSources=()=>exhibitionSources.map((base,i)=>({id:base.id,title:retrieval.querySelector(`[data-source-title="${i}"]`).value.trim(),text:retrieval.querySelector(`[data-source-text="${i}"]`).value.trim()}));
  const renderHistory=history=>{
   const changed=history.some((h,i)=>i&&h.caseKey!==history[i-1].caseKey);
   recheck.innerHTML=`<b>换资料再查一次</b><p>${history.length>1?`已经查了 ${history.length} 次。${changed?'有几次结论不一样，看看是不是资料或问题真的换了。':'几次结论都一样，检查一下资料有没有真的改。'}`:'改一张资料卡或换一个问题，再点「查找资料原句」，这里会记下每次的结论。'}</p>${history.length?`<ol>${history.map(h=>`<li>${e(h.question)} → ${e(retrievalCaseByKey(h.caseKey)?.label||h.caseKey)}${h.hitIds?.length?'（'+e(h.hitIds.join('、'))+'）':''}</li>`).join('')}</ol>`:''}`;
  };
  const find=()=>{
   const sources=readSources(),question=query.value.trim(),found=sourceSearch(question,sources);
   const caseKey=retrievalCase(found),item=retrievalCaseByKey(caseKey);
   answer.innerHTML=found.length?`<strong>第 1 步 · 查到 ${found.length} 处相关原句（这一步不写答案）：</strong>${found.map(s=>`<h4>${e(s.id+' '+s.title)}</h4><blockquote>${e(s.text)}</blockquote>`).join('')}<span>这里只展示资料原文，没有调用模型补写。</span>`:'<strong>第 1 步 · 现有资料里没有能支持回答的片段。</strong><span>不要凭印象补答案。</span>';
   verdict.hidden=false;verdict.innerHTML=`<strong>${e(item.label)}</strong><p>${e(item.verdict)}</p>`;
   caseButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sourceCase===caseKey)));
   if(phase===3){
    const history=[...(m.retrieval?.history||[]),{question,caseKey,hitIds:found.map(s=>s.id)}].slice(-6);
    m.retrieval={sources,question,reply:reply.value.trim(),hits:found.map(s=>({id:s.id,title:s.title,text:s.text})),caseKey,history,searched:true};
    m.checks=[];persist();renderHistory(history);
   }
  };
  retrieval.querySelector('[data-source-find]').onclick=find;
  caseButtons.forEach(btn=>btn.onclick=()=>{
   const item=retrievalCases.find(c=>c.key===btn.dataset.sourceCase);if(!item)return;
   query.value=item.question;reply.value='';answer.textContent='已换好问题，第 2 步的回答也清空了。点「查找资料原句」看第 1 步查到了什么。';verdict.hidden=true;
   caseButtons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
   if(phase===3){m.retrieval={...(m.retrieval||{}),question:item.question,reply:'',searched:false};m.checks=[];persist();}
  });
  const dirty=()=>{if(phase!==3)return;m.retrieval={...(m.retrieval||{}),searched:false};m.checks=[];persist();answer.textContent='资料或问题已改变，请重新查找。';verdict.hidden=true;};
  retrieval.querySelectorAll('[data-source-question],[data-source-title],[data-source-text]').forEach(n=>n.oninput=dirty);
  reply.oninput=()=>{if(phase===3){m.retrieval={...(m.retrieval||{}),reply:reply.value.trim()};persist();}};
  renderHistory(m.retrieval?.history||[]);
 }
 const workflow=root.querySelector('[data-next-workflow]');if(workflow){let extracted=m.workflow?.extracted||null;const input=workflow.querySelector('[data-flow-input]'),confirm=workflow.querySelector('[data-flow-confirm]'),note=workflow.querySelector('[data-flow-status]');const draw=()=>{if(!extracted)return;workflow.querySelector('[data-flow-results]').innerHTML=`<article><h4>已写明的记录</h4><p>${e(extracted.facts.join('\n')||'暂无')}</p></article><article><h4>还需要确认</h4><p>${e(extracted.pending.join('\n')||'没有含不确定词的记录，仍需回原材料核对。')}</p></article>`;};
  input.oninput=()=>{extracted=null;confirm.checked=false;if(phase===3){m.workflow={inputText:input.value,confirmed:false};m.checks=[];persist();}workflow.querySelector('[data-flow-report-preview]').replaceChildren();workflow.querySelector('[data-flow-results]').replaceChildren();};confirm.onchange=()=>{if(phase===3&&!confirm.checked){m.workflow={...(m.workflow||{}),confirmed:false,report:''};m.checks=[];persist();workflow.querySelector('[data-flow-report-preview]').replaceChildren();}};
  workflow.querySelector('[data-flow-extract]').onclick=()=>{try{extracted=observationFlow(input.value);confirm.checked=false;draw();if(phase===3){m.workflow={inputText:input.value,extracted,confirmed:false};persist();}note.textContent='先核对两栏，再勾选确认。';}catch(err){note.textContent=err.message;}};
  workflow.querySelector('[data-flow-report]').onclick=()=>{if(!extracted||!confirm.checked){note.textContent='先整理记录，回原材料核对后再确认。';return;}workflow.querySelector('[data-flow-report-preview]').innerHTML=paper('校园观察日报',extracted.report.replace(/^校园观察日报\n\n/,''),'本地规则整理 · 已人工确认');if(phase===3){m.workflow={inputText:input.value,extracted,confirmed:true,report:extracted.report};m.checks=[];persist();}note.textContent='日报已整理，可以再换一组记录试试。';};draw();}

 root.querySelector('[data-next-paper-sample]')?.addEventListener('click',()=>{const sample=paperExamples[l.globalNumber]||{title:l.outcome,text:'原资料：10月30日14:00在科学教室开放。\n说法：科技展在操场。\n判断：与资料冲突。\n依据：原文写的是科学教室。'};m.text=sample.text;m.title=sample.title;m.source=l.practiceType==='credits'?'空白说明卡格式':'课堂样例';m.checks=[];persist();for(const key of ['text','title']){const n=root.querySelector(`[data-next-field="${key}"]`);if(n)n.value=m[key];}root.querySelector('[data-next-paper-preview]').innerHTML=paper(m.title,m.text,m.source);});
 root.querySelector('[data-next-old-poem]')?.addEventListener('click',()=>{const old=readState().artifacts.find(a=>l.reusableLegacySources.includes(a.lessonId)&&(a.classroom||a.poemStudio||a.textStudio));if(!old){status('还没有可带入的旧诗卡，可以粘贴自己已有的四行诗。');return;}const lines=old.classroom?currentVersion(old.classroom)?.lines:old.poemStudio?selectedPoem(old.poemStudio)?.lines:currentText(old.textStudio)?.lines;if(!lines||validatePoem(lines.join('\n'))){status('这份作品不是完整四行诗，请打开原件后选择需要的内容。');return;}m.poem=addPoemVersion(m.poem||initialPoem({}),{lines:[...lines],theme:'morning',source:'legacy',label:'旧诗卡副本',request:'从已保存作品复制：'+old.title,importedFrom:old.id},crypto.randomUUID());m.poem.title=old.title;m.title=old.title;m.text=lines.join('\n');m.source='旧诗卡副本：'+old.title;m.checks=[];persist();go('lesson/'+l.id+'/m/3');});
 root.querySelector('[data-next-old-work]')?.addEventListener('click',()=>{const a=readState().artifacts.find(a=>l.reusableLegacySources.includes(a.lessonId));if(!a){status('还没有可带入的旧作品，可以用课堂材料或放入自己的文件。');return;}let text=a.classroom?.history?.find(v=>v.id===a.classroom.selected)?.lines?.join('\n')||a.textStudio?.versions?.find(v=>v.id===a.textStudio.selected)?.body||a.reflection||'';if(!text){status('这份旧作品需要从文件放入，原作品不会改变。');return;}m.text=text;m.title=a.title;m.source='旧作品副本：'+a.title;m.checks=[];persist();go(`lesson/${l.id}/m/3`);});
 root.querySelectorAll('[data-next-check]').forEach(n=>n.onchange=()=>{m.checks=[...root.querySelectorAll('[data-next-check]:checked')].map(x=>Number(x.dataset.nextCheck));persist();});
 root.querySelector('[data-next-record-kind]')?.addEventListener('change',ev=>{m.recordKind=ev.target.value;persist();go(`lesson/${l.id}/m/4`);});
 root.querySelector('[data-next-save-form]')?.addEventListener('submit',async ev=>{
  ev.preventDefault();if(loading)return;m.recordKind=root.querySelector('[data-next-record-kind]').value;persist();let d=live();const problem=m.recordKind==='practice'?(!m.title.trim()?'写一个记录名字。':''):nextCompletionProblem(l,m,d);if(problem){status(problem);return;}loading=true;const button=ev.submitter;if(button)button.disabled=true;
  try{
   const mediaOnly=['audio','music','template'].includes(l.practiceType);
   if(m.recordKind==='external'||mediaOnly)for(const ref of d.files||[]){const stored=await readFile(ref.id);if(!stored?.blob)throw Error('这份作品原文件在设备中找不到，请重新放入。');if(/^(audio|video)\//.test(ref.mime))await playableMediaDuration(stored.blob);}
   if(m.recordKind!=='practice'&&m.recordKind!=='external'&&!mediaOnly){const html=await exportCurrent(l,m,d),ref=await storeFile(new File([html],m.title+'.html',{type:'text/html'}));if(closed)return;patchDraft(l.id,{files:[...(live().files||[]),ref]});d=live();}
   const creation=creationDetails(l,m,d),completed=m.recordKind!=='practice',createdAt=new Date().toISOString(),a={id:crypto.randomUUID(),lessonId:l.id,track:l.track,title:m.title.trim(),createdAt,contentVersion:l.contentVersion,recordKind:m.recordKind,reflection:m.reflection,prompt:creation.prompt,nextCourse:true,nextModel:structuredClone(m),files:structuredClone(d.files||[]),templateDesign:structuredClone(d.templateDesign||{}),templateHistory:structuredClone(d.templateHistory||[]),workspaces:structuredClone(d.workspaces||{}),checks:[...m.checks],provenance:creation.ai?'包含阿里百炼生成内容，学生选择并编辑；模型：'+creation.model:m.recordKind==='external'?'从外部实际工具带入，保留学生说明':'课堂材料、本地实验或学生编辑，非实时通用AI生成'};
   let project=null;
   if(l.projectId&&completed){project={...(readState().projects?.[l.projectId]||{})};if(l.globalNumber===17||!project.programTitle)project.programTitle=m.title.trim();if(m.ai?.programHtml)project.programHtml=m.ai.programHtml;if(m.localProgram)project.localProgram=structuredClone(m.localProgram);if(l.globalNumber===18&&m.image?.slots){const roles={...(project.roles||{})};for(const [i,slot]of m.image.slots.entries()){const ref=slot?.image?.ref;if(!ref?.id)continue;try{const stored=await readFile(ref.id);if(stored?.blob)roles[i===0?'hero':'bird']=await blobDataURL(stored.blob);}catch{}}project.roles=roles;}}
   const result=changeState(s=>{s.artifacts.unshift(a);s.lastLesson=l.id;if(completed)s.progress[l.id]={status:'completed',contentVersion:l.contentVersion,completedAt:createdAt,completionMode:m.recordKind==='external'?'external-work':'classroom-practice'};if(project)s.projects={...(s.projects||{}),[l.projectId]:project};});go('work/'+a.id);toast?.(result.persisted?'作品已收好，可以打开或下载。':'暂时无法持久保存，请立即下载作品。');
  }catch(err){status(err.message);}finally{loading=false;if(button)button.disabled=false;}
 });
 if(phase===3)disposers.push(mountBailian(root,l,m,{persist,go,baseProgram:()=>programSource(l,currentProgram(l,live(),m))}));
 return()=>{closed=true;observer?.disconnect();filesView?.dispose();if(phase===0||phase===1)window.speechSynthesis?.cancel();for(const f of disposers)try{f?.();}catch{}for(const u of urls){for(const [id,value]of imageCache)if(value===u)imageCache.delete(id);URL.revokeObjectURL(u);}frame?.remove();};
}

export function mountNextWork(root,l,a,{toast}){
 let closed=false,dispose=()=>{};void mountCourseResult(root,l,a).then(fn=>{if(closed)fn();else dispose=fn;});
 root.querySelector('[data-next-backup]')?.addEventListener('click',async()=>{try{const files={};let size=0;for(const ref of fileReferences(a)){const f=await readFile(ref.id);if(!f?.blob)throw Error('有作品文件缺失，请先恢复原文件。');size+=f.blob.size;if(size>60*1024*1024)throw Error('文件较大，请先分别下载原文件。');const data=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f.blob);});files[ref.id]={name:ref.name,mime:ref.mime,data};}downloadProject(a.title+'-编辑备份.json',JSON.stringify({format:'tuantuan-next-course-1',revision:l.curriculumRevision,lessonId:l.id,artifact:a,files}), 'application/json');}catch(err){toast?.(err.message);}});
 root.querySelector('[data-next-restore]')?.addEventListener('change',async ev=>{const note=root.querySelector('[data-next-restore-status]');try{const f=ev.target.files[0];if(!f)return;if(f.size>85*1024*1024)throw Error('备份较大，请分开恢复原文件。');const value=JSON.parse(await f.text());validateBackup(value,l.id);const map={};for(const ref of fileReferences(value.artifact)){const saved=value.files[ref.id],blob=await(await fetch(saved.data)).blob();map[ref.id]=await storeFile(new File([blob],saved.name,{type:saved.mime}));}if(closed)return;const restored=remapFiles(value.artifact,map),prior=structuredClone(draftFor(l.id));changeState(s=>{const key=l.id+'-before-restore-'+Date.now();s.archivedDrafts[key]=prior;s.drafts[l.id]={nextModel:{...restored.nextModel,checks:[],programProof:null},prompt:restored.prompt,files:restored.files||[],templateDesign:restored.templateDesign||{},templateHistory:restored.templateHistory||[],workspaces:restored.workspaces||{}};s.lastLesson=l.id;});note.textContent='已恢复为当前草稿，原来的草稿已存档，已保存作品和完成记录保留。点“打开当前草稿”继续。';}catch(err){note.textContent=err.message;}ev.target.value='';});
 return()=>{closed=true;dispose();};
}
