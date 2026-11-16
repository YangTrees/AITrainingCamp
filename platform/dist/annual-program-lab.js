import {annualProgramSource} from './annual-programs.js';
import {escapeHtml as e,draftFor,patchDraft} from './state.js';
import {storeFile} from './local-files.js';
import {forestPlanFields,forestPlanNames,initialForestNotes,forestPlanDocument} from './forest-project-plan.js';
import {gameRequest} from './project-studio-model.js';
import {wheelDocument} from './classroom-wheel.js';
const examples={wheel:'名单换成小树、小花、小草、小鸟、小鱼、小鹿。标题改为“森林幸运转盘”。',draw:'名单换成小树、小花、小草、小鸟、小鱼、小鹿。标题改为“森林不重复抽签”。',snake:'移动慢一点，颜色换成蓝色。',maze:'标题改为“我的星门迷宫”，颜色换成蓝色。',rescue:'移动慢一点，标题改为“我的救援任务”。',tower:'标题改为“小河基地保卫战”，颜色换成紫色。',towerPlus:'标题改为“我的花塔”，颜色换成绿色。',forestPlan:'标题改为“森林探险原型”，时限改成90秒。',forestRoles:'标题改为“团团和小飞鸟”，时限改成90秒。',forestScene:'标题改为“小河森林关卡”，颜色换成蓝色。',forestRelease:'标题改为“团团点点森林探险正式版”，颜色换成绿色。',rogue:'标题改为“我的星光探险”，时限改成90秒。',roles:'标题改为“我的双角色探险”，时限改成90秒。',quiz:'标题改为“我的知识冒险”，颜色换成蓝色。',duel:'两位昵称换成小林、小月。标题改为“团团点点双人赛”。'};
const colors={绿色:'#4a8c71',蓝色:'#568da8',紫色:'#9c82b5',粉色:'#c98992'};
examples.tower='初始金币改成300，怪物慢一点。';
examples.forestRoles='主角换成小飞鸟，时限改成90秒。';
examples.forestScene='场景换成月光森林，颜色换成蓝色。';
examples.forestRelease='标题改为“我的森林探险”，时限改成90秒。';
export function readDemoRequest(text,current,mode=''){
 if(['tower','towerPlus'].includes(mode))return gameRequest({programMode:mode},text,current);
 const next=structuredClone(current),clauses=text.trim().split(/[。；\n]+/).map(x=>x.trim()).filter(Boolean);let matched=false;
 if(!clauses.length)return {error:'先写一句想改什么。'};
 for(const clause of clauses){let rest=clause;
  if(mode==='wheel'){
   const button=rest.match(/按钮(?:文字|上的字)?(?:改成|改为|换成)[“"]([^”"]{1,12})[”"]/);if(button){next.button=button[1];rest=rest.replace(button[0],'');matched=true;}
   const repeat=rest.match(/(?:本轮|这一轮)?不重复(?:抽取|出现)?|允许重复/);if(repeat){next.noRepeat=repeat[0]!=='允许重复';rest=rest.replace(repeat[0],'');matched=true;}
  }
  const title=rest.match(/标题(?:改为|改成|换成)[：:]?\s*[“"]([^”"]{1,40})[”"]/);if(title){next.title=title[1];rest=rest.replace(title[0],'');matched=true;}
  const color=rest.match(/颜色(?:换成|改成|改为)(绿色|蓝色|紫色|粉色)/);if(color){next.color=colors[color[1]];rest=rest.replace(color[0],'');matched=true;}
  const time=rest.match(/(?:时限|时间)(?:改成|改为|换成)\s*(\d+)秒/);if(time){const n=Number(time[1]);if(n<20||n>180)return {error:'探险时间可以选20–180秒。'};next.seconds=n;rest=rest.replace(time[0],'');matched=true;}
  const role=rest.match(/(?:主角|角色)(?:换成|改为|改成)(团团|小飞鸟)/);if(role&&['','forestRoles','forestScene','forestRelease','roles'].includes(mode)){next.role=role[1];rest=rest.replace(role[0],'');matched=true;}
  const scene=rest.match(/场景(?:换成|改为|改成)(月光森林|森林)/);if(scene&&['','forestScene','forestRelease'].includes(mode)){next.scene=scene[1];rest=rest.replace(scene[0],'');matched=true;}
  const speed=rest.match(/移动(慢一点|快一点)/);if(speed&&['','snake','rescue'].includes(mode)){next.delay=speed[1]==='慢一点'?500:180;rest=rest.replace(speed[0],'');matched=true;}
  const list=rest.match(/名单(?:换成|改为|改成)[：:]?([^。\n]+)/);if(list&&['','wheel','draw'].includes(mode)){const items=list[1].split(/[、，,]/).map(x=>x.trim());if(items.length!==6||new Set(items).size!==6||items.some(x=>!x||x.length>12))return {error:'请写六个不同昵称，每个不超过12字。'};next.items=items;rest=rest.replace(list[0],'');matched=true;}
  if(rest.replace(/[，,\s再并且]/g,''))return {error:'这项改动暂时做不到，原来的游戏会保留。先试本页示例中的要求。'};
 }
 return matched?{settings:next}:{error:'先试本页示例中的要求。'};
}
export function mountAnnualProgram(root,l,draft={},onSave,{transformHTML=html=>html,onFrame=()=>{}}={}){
 const previous=l.projectStep>1&&l.programMode?.startsWith('forest')?(draftFor(l.previousId).workspaces?.program||(l.globalNumber===19?draftFor('mars-v2-17').workspaces?.program:null)):null;
 const carried=previous?Object.fromEntries(['title','color','seconds','role','scene'].filter(k=>previous[k]!==undefined).map(k=>[k,previous[k]])):{};
 let s={title:l.outcome,color:'#4a8c71',items:['跳绳','画画','读书','踢球','下棋','听音乐'],seconds:60,...carried,...draft},frame,closed=false;
 if(forestPlanFields[l.globalNumber])s.projectNotes=initialForestNotes(previous?.projectNotes,draft.projectNotes);
 const source=()=>l.curriculumRevision&&l.programMode==='wheel'?wheelDocument({items:['跳绳','画画','读书','踢球','下棋','听音乐'],...s}):annualProgramSource(l.programMode,s),token=crypto.randomUUID();
 root.innerHTML=`<section class="prompt-program"><div class="row between"><h3>${e(l.outcome)}</h3><span class="badge">可运行课堂示例</span></div><p>先试玩，再用文字提出自己的要求。演示未调用真实AI。</p><div data-program-preview></div><section class="prompt-change"><h4>我想这样改</h4><p>本页支持示例中的改动，以及标题、四种主题颜色。${l.programMode==='tower'?'还支持开局金币、基地生命、波数和怪物速度。':l.programMode==='wheel'?'还支持按钮文字和本轮不重复。':'游戏的新玩法已包含在本课示例里。'}</p><label class="field"><span>继续提出要求</span><textarea data-program-request rows="3">${e(s.request||'')}</textarea></label><div class="row"><button class="btn" data-program-use-main>带入上面的要求</button><button class="btn" data-program-sample>放入修改示例</button><button class="btn primary" data-program-apply>更新课堂演示</button></div><p data-program-status role="status">只处理本页支持的改动，未向大模型发送请求。</p></section><label class="field"><span>试玩后，我发现</span><textarea data-program-observation placeholder="我点击____，看到____，希望____。">${e(s.observation||'')}</textarea></label><div class="row"><button class="btn" data-program-export>下载程序</button><button class="btn primary" data-program-attach>收进本课作品</button></div><details class="program-source"><summary>查看程序文件（可跳过）</summary><p>孩子无需阅读或修改这里的代码。</p><pre data-program-source></pre></details></section>`;
 const status=root.querySelector('[data-program-status]'),request=root.querySelector('[data-program-request]');
 const panel=root.querySelector('.prompt-program'),focus=document.createElement('button');focus.type='button';focus.className='btn';focus.textContent='放大试玩';panel.firstElementChild.append(focus);
 const focusGame=open=>{panel.classList.toggle('is-full-game',open);document.body.classList.toggle('annual-game-open',open);focus.textContent=open?'回到课堂':'放大试玩';};focus.onclick=()=>focusGame(!panel.classList.contains('is-full-game'));
 const listener=ev=>{if(closed||ev.source!==frame?.contentWindow||ev.data?.token!==token)return;if(ev.data.type==='camp-demo-focus')focusGame(true);if(ev.data.type==='camp-demo-unfocus')focusGame(false);};window.addEventListener('message',listener);
 const escape=ev=>{if(ev.key==='Escape')focusGame(false);};window.addEventListener('keydown',escape);
 const save=patch=>{s={...s,...patch};onSave({...s,mode:'local-classroom-demo'});};
 if(forestPlanFields[l.globalNumber]&&!root.classList.contains('program-display-only')){
  const n=l.globalNumber,fields=forestPlanFields[n],notes=s.projectNotes[n]||fields.map(([,value])=>value),card=document.createElement('details');s.projectNotes[n]=notes;
  card.className='curriculum-support';card.innerHTML=`<summary>我的${forestPlanNames[n]}</summary><p>${n===20?'试一试：开始、收星、受伤、打败大王、到星门、重新开始。':'记录自己的设计和试玩发现。'}</p>${fields.map(([label],i)=>`<label class="field"><span>${e(label)}</span><textarea data-project-note="${i}" rows="2" maxlength="1000">${e(notes[i]||'')}</textarea></label>`).join('')}<button class="btn" data-plan-download>下载项目设计卡</button>`;
  root.querySelector('.prompt-change').append(card);
  card.querySelectorAll('[data-project-note]').forEach(field=>field.oninput=()=>{const next=structuredClone(s.projectNotes);next[n][Number(field.dataset.projectNote)]=field.value;save({projectNotes:next});});
  card.querySelector('[data-plan-download]').onclick=()=>{const url=URL.createObjectURL(new Blob([forestPlanDocument(s)],{type:'text/html'})),a=document.createElement('a');a.href=url;a.download='森林探险-项目设计卡.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
  save({projectNotes:s.projectNotes});
 }
 const paint=()=>{if(closed)return;const html=source(),probe=`<script>(()=>{const token=${JSON.stringify(token)};document.addEventListener('click',ev=>{if(ev.target.closest('#start'))parent.postMessage({type:'camp-demo-focus',token},'*');});document.addEventListener('keydown',ev=>{if(ev.key==='Escape')parent.postMessage({type:'camp-demo-unfocus',token},'*');});})();<\/script>`;frame=document.createElement('iframe');frame.title='实际程序演示';frame.className='program-effect';frame.setAttribute('sandbox','allow-scripts');frame.srcdoc=transformHTML(`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'">`+html.replace('</body>',probe+'</body>'));root.querySelector('[data-program-preview]').replaceChildren(frame);onFrame(frame);root.querySelector('[data-program-source]').textContent=html;};
 request.oninput=()=>save({request:request.value});root.querySelector('[data-program-observation]').oninput=ev=>save({observation:ev.target.value});
 root.querySelector('[data-program-sample]').onclick=()=>{request.value=examples[l.programMode];save({request:request.value});};
 root.querySelector('[data-program-use-main]').onclick=()=>{request.value=root.closest('.nc-app')?.querySelector('[data-next-field=prompt]')?.value||document.getElementById('prompt')?.value||'';save({request:request.value});status.textContent='要求已带入；自由生成仍需真实AI入口。';};
 root.querySelector('[data-program-apply]').onclick=()=>{save({request:request.value});const r=readDemoRequest(request.value,s,l.programMode);if(r.error){status.textContent=r.error;return;}save(r.settings);paint();status.textContent='改好了，再玩一局看看。';};
 root.querySelector('[data-program-export]').onclick=()=>{const url=URL.createObjectURL(new Blob([source()],{type:'text/html'})),a=document.createElement('a');a.href=url;a.download=l.outcome+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 root.querySelector('[data-program-attach]').onclick=async()=>{try{const ref=await storeFile(new File([source()],l.outcome+'.html',{type:'text/html'})),plan=forestPlanFields[l.globalNumber]?await storeFile(new File([forestPlanDocument(s)],'森林探险-项目设计卡.html',{type:'text/html'})):null,d=draftFor(l.id);patchDraft(l.id,{files:[...(d.files||[]),ref,...(plan?[plan]:[])],recordKind:d.recordKind==='external'?'external':'classroom',creationNote:d.creationNote||s.observation||'使用可运行课堂示例；我的要求：'+(s.request||'先试玩本课规则')});if(!closed){root.dispatchEvent(new CustomEvent('template-attached',{bubbles:true}));status.textContent=plan?'游戏和设计卡已收进本课作品。':'程序已收进本课作品，请在结果页查看。';}}catch(err){if(!closed)status.textContent=err.message;}};
 if(l.curriculumRevision)save({});paint();
 return()=>{closed=true;focusGame(false);window.removeEventListener('message',listener);window.removeEventListener('keydown',escape);frame?.remove();};
}
