import {escapeHtml as e} from './state.js';
import {albumSource} from './work-template.js';
import {starterChallenges} from './detective-challenge.js';
import {towerDefenseDocument} from './tower-defense.js';
import {riverShots,springShots,demoMediaBase,mediaForLesson,demoProvenance} from './course-demo-data.js';
import {imageSpecs} from './project-studio-model.js';
import {imageData} from './project-media.js';

const css=`.rc-demo{--rc-ink:#31513f;--rc-line:#d8c9a5;color:var(--rc-ink);background:#faf3df;border:1px solid var(--rc-line);border-radius:22px;overflow:hidden;margin:16px 0}.rc-demo *{box-sizing:border-box}.rc-demo header{display:flex;gap:15px;align-items:center;justify-content:space-between;padding:18px 22px;background:#e5ecd5;border-bottom:1px solid var(--rc-line)}.rc-demo header h3{margin:0;font-size:22px!important}.rc-demo .rc-tag{color:#627153;font-size:12px;white-space:nowrap}.rc-demo .rc-body{padding:18px}.rc-demo button{font:inherit;cursor:pointer}.rc-demo button:focus-visible{outline:3px solid #b88f43;outline-offset:3px}.rc-demo .rc-button{padding:9px 14px;border:1px solid #b9bca0;border-radius:9px;background:#fffaf0;color:#34523f}.rc-demo .rc-button[aria-pressed=true],.rc-demo .rc-button.is-current{background:#456f53;color:#fff9e7;border-color:#456f53}.rc-demo .rc-toolbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:12px 0}.rc-demo video{display:block;width:100%;aspect-ratio:16/9;object-fit:contain;border-radius:13px;background:#d5e2cf}.rc-demo .rc-credit{font-size:12px!important;color:#617354;margin:12px 0 0!important}.rc-demo .rc-strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:14px}.rc-demo .rc-shot{border:1px solid #cfc3a0;background:#fff9e9;border-radius:11px;overflow:hidden;padding:0;text-align:left;color:#36523f}.rc-demo .rc-shot img{width:100%;aspect-ratio:16/9;object-fit:contain;display:block}.rc-demo .rc-shot b{display:block;padding:8px 10px 2px;font-size:14px}.rc-demo .rc-shot small{display:block;padding:0 10px 9px;color:#657050}.rc-demo .rc-shot[aria-pressed=true]{outline:3px solid #709466;outline-offset:-3px;background:#edf1da}.rc-demo .rc-details{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:start}.rc-demo .rc-sheet{background:#fffaf0;border:1px solid #d8cbab;border-radius:13px;padding:18px;min-height:200px}.rc-demo .rc-sheet h4{font-size:20px;margin:0 0 12px}.rc-demo .rc-sheet p{font-size:16px!important;color:#3e5841;margin:9px 0!important;line-height:1.8}.rc-demo .rc-sheet blockquote{border-left:3px solid #b19b64;padding:8px 12px;margin:14px 0;background:#f2ebd4;font-size:17px}.rc-demo .rc-photo{width:100%;aspect-ratio:16/9;object-fit:contain;border-radius:12px;background:#dce8d0}.rc-demo .rc-case{background:#fffaf0;padding:18px;border:1px solid #d5c7a3;border-radius:13px}.rc-demo .rc-case h4{font-size:22px;margin:0 0 14px}.rc-demo .rc-source{padding:15px;background:#edf1dc;border:1px dashed #acb58c;border-radius:10px;white-space:pre-wrap;font-size:15px;line-height:1.9}.rc-demo .rc-claim{font-size:18px!important;font-weight:700;margin:18px 0!important}.rc-demo .rc-verdict{min-height:60px;border-radius:10px;padding:12px;background:#f0ead2;line-height:1.8;margin-top:15px}.rc-demo .rc-progress{font-size:13px;color:#647452}.rc-demo .rc-result{font-size:24px!important;font-weight:700}.rc-demo iframe{width:100%;height:690px;display:block;border:0;border-radius:14px;background:#f4ead2}.rc-demo .rc-source-button{background:#fff9e9;border:1px solid #a9b68e;border-radius:7px;padding:7px 11px;color:#3c5b43}.rc-demo .rc-clue{font-size:16px;margin:12px 0;padding:12px;background:#f4edd7;border-radius:9px}.rc-demo .rc-lens{height:100px;display:grid;place-items:center;font-size:56px;background:radial-gradient(circle,#dce6bf,#f6efda);border-radius:12px}.rc-demo .rc-note{padding:10px;border-left:3px solid #b79751;background:#f5ecd3;font-size:15px;margin:12px 0}.rc-demo .rc-role{display:grid;grid-template-columns:1fr 1fr;gap:12px}.rc-demo .rc-role figure{margin:0;background:#f1eddc;border-radius:12px;padding:12px;text-align:center}.rc-demo .rc-role img{max-height:215px;max-width:100%;object-fit:contain}.rc-demo .rc-role figcaption{font-size:14px;color:#405a45}.rc-demo [hidden]{display:none!important}@media(max-width:650px){.rc-demo header{padding:15px;align-items:flex-start;flex-direction:column;gap:4px}.rc-demo .rc-body{padding:12px}.rc-demo .rc-details{grid-template-columns:1fr}.rc-demo .rc-strip{grid-template-columns:repeat(2,minmax(0,1fr))}.rc-demo iframe{height:740px}.rc-demo .rc-sheet{padding:14px}}`;
const video=(file,title)=>`<video data-rc-video controls playsinline preload="metadata" poster="${demoMediaBase+file}.jpg" src="${demoMediaBase+file}.webm" aria-label="${e(title)}"></video>`;
const shotButtons=shots=>`<div class="rc-strip">${shots.map((s,i)=>`<button class="rc-shot" data-rc-shot="${i}" aria-pressed="${i===0}"><img src="${demoMediaBase+s.file}.jpg" alt="${e(s.title)}分镜插画"><b>${i+1}. ${e(s.title)}</b><small>${s.seconds}秒${s.shot?' · '+e(s.shot):''}</small></button>`).join('')}</div>`;
const cases=[
 {title:'消息：日期有没有变？',source:'课堂虚构公告\n团团点点科学展：10月10日14:00–16:00，A教室。免费参加，请带纸和笔。公告没有其他说明。',claim:'转发消息说：“科学展改到了10月11日。”',answer:1,evidence:'原公告写的是“10月10日”，与消息里的“10月11日”冲突。若真有改期，还需要找到新的正式通知。',kind:'text'},
 {title:'消息：真的有礼物吗？',source:'课堂虚构公告\n团团点点科学展：10月10日14:00–16:00，A教室。免费参加，请带纸和笔。公告没有其他说明。',claim:'转发消息说：“每个人都能领到一部手机。”',answer:2,evidence:'公告没有奖品信息。现有资料不能确认会送手机，也不能据此证明一定没有礼物。',kind:'text'},
 {title:'图片：画得像，就是真事吗？',source:'图片创作记录\n这幅“未来城市”图是课堂想象设计。它不是新闻现场照片，也没有附地点、拍摄时间或新闻来源。',claim:'“这幅图证明家乡已经开通了空中公交。”',answer:2,evidence:'创作图只能表达想象。判断真实事件，要另外找可核对的来源；画面逼真并不能代替证据。',kind:'image'},
 {title:'程序：说完成了，按钮就能用吗？',source:'制作要求\n按钮应该在每次点击后让星星数加1。\n收到的说明：“程序已经做好了。”',claim:'打开程序，亲自点两次，检查星星数是否从0变成2。',answer:0,evidence:'实际操作后，星星数从0变成2，符合这条要求。这里只验证了加分按钮，不能据此保证程序的其他功能都没问题。',kind:'program'}
];
export const detectiveCases=cases;
const challengeExamples=starterChallenges.map((c,i)=>({title:['日期：和原公告一致吗？','奖品：资料里有提到吗？','门票：能找到依据吗？'][i],source:c.source,claim:c.claim,answer:c.answerClass,evidence:c.reason,kind:'text'}));
export function verdictForCase(index,choice,tested=false){const c=cases[index];if(!c)return null;if(c.kind==='program'&&!tested)return {correct:false,needsTest:true,text:'先点击星星按钮两次，再作判断。'};return {correct:choice===c.answer,text:(choice===c.answer?'这次找对了依据。':'再和材料对照一下。')+' '+c.evidence};}

export function richCourseDemo(l){
 const n=l.globalNumber;if(n<21||n>32)return '';
 let body,title=l.outcome;
 if(mediaForLesson(n)){
  const file=mediaForLesson(n),shots=n===24?springShots:n>=27?riverShots:null;
  body=`${video(file,title)}<div class="rc-toolbar"><button class="rc-button" data-rc-play>从头播放</button><button class="rc-button" data-rc-full>完整成片</button><span class="rc-progress" data-rc-progress>点击播放，看看实际动作。</span></div>${shots?shotButtons(shots):`<div class="rc-note">${({21:'观察团团的手臂怎样挥动，点点和小鸟有没有保持原来的样子。',22:'公交在图案里面移动；外框和建筑没有跟着乱动。',23:'画面中的小鸟在飞，字幕对应“处处闻啼鸟”。'})[n]}</div>`}<p class="rc-credit">${demoProvenance} · 可播放、暂停和拖动进度</p>`;
 }else if(n===25){
  body=`<div class="rc-details"><img class="rc-photo" data-rc-script-image src="${demoMediaBase}river-art-1.jpg" alt="剧本第一段对应的实际镜头"><article class="rc-sheet" data-rc-script-copy></article></div>${shotButtons(riverShots)}<p class="rc-credit">四段剧本共20秒。每段都有看得见的动作和一句旁白。</p>`;
 }else if(n===26){
  body=`<div class="rc-toolbar"><button class="rc-button" data-rc-design="roles" aria-pressed="false">角色设定</button><button class="rc-button" data-rc-design="scene" aria-pressed="false">固定场景</button><button class="rc-button" data-rc-design="shots" aria-pressed="true">四格分镜</button></div><div data-rc-design-panel></div><p class="rc-credit">同一个团团、点点、石桥和大树。瓶子从地面移到分类箱，不会突然消失。</p>`;
 }else if(n===29||n===30){
  body=`<div class="rc-toolbar">${(n===30?challengeExamples:cases).map((c,i)=>`<button class="rc-button" data-rc-case="${i}" aria-pressed="${i===0}">${i+1}. ${n===30?['日期卡','礼物卡','门票卡'][i]:['查日期','查奖品','查图片','试程序'][i]}</button>`).join('')}<span class="rc-progress" data-rc-case-score>已完成 0 / ${n===30?3:4}</span></div><p class="rc-source">做法：先点上面的材料，读清它写了什么，再在下面选一个判断；每份材料都要单独判断。</p><article class="rc-case" data-rc-case-panel></article><p class="rc-credit">全部为课堂虚构案例。判断范围只限本页材料。</p>`;
 }else{
  body=`<p class="rc-note">${n===32?'点地图上的地点，打开作品，再回到地图。也可以切换为按页阅读。':'翻页读小诗、放大图案、播放短视频，再玩一局森林塔防。'}</p><div data-rc-album><p role="status">正在打开完整纪念册…</p></div><p class="rc-credit">可操作的课堂成品示例；学生自己的作品在实践页制作。</p>`;
 }
 return `<section class="rc-demo" data-rich-course-demo="${n}"><style>${css}</style><header><h3>${e(title)}</h3><span class="rc-tag">先打开成品，亲自试一试</span></header><div class="rc-body">${body}</div></section>`;
}
const dataUrl=blob=>new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(blob);});
export function mountRichCourseDemo(root,l){
 const el=root.querySelector('[data-rich-course-demo]');if(!el)return()=>{};
 const n=l.globalNumber,player=el.querySelector('[data-rc-video]');let closed=false,frame,caseIndex=0,testClicks=0;const done=new Set();
 function pickShot(i){
  if(player){const shots=n===24?springShots:riverShots,s=shots[i];player.pause();player.src=demoMediaBase+s.file+'.webm';player.poster=demoMediaBase+s.file+'.jpg';player.load();el.querySelector('[data-rc-progress]').textContent=`镜头${i+1}：${s.title} · ${s.seconds}秒`;player.play().catch(()=>{});}
  else if(n===25){const s=riverShots[i];el.querySelector('[data-rc-script-image]').src=demoMediaBase+s.file+'.jpg';el.querySelector('[data-rc-script-image]').alt=s.title+'对应的实际镜头';el.querySelector('[data-rc-script-copy]').innerHTML=`<h4>${i+1}. ${e(s.title)}</h4><p><b>画面：</b>${e(s.action)}</p><blockquote>旁白：“${e(s.caption)}”</blockquote><p>${e(s.shot)} · ${s.seconds}秒</p>`;}
  el.querySelectorAll('[data-rc-shot]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.rcShot)===i)));
 }
 el.querySelectorAll('[data-rc-shot]').forEach(b=>b.onclick=()=>pickShot(Number(b.dataset.rcShot)));
 if(player){
  el.querySelector('[data-rc-play]').onclick=()=>{player.currentTime=0;player.play().catch(()=>{});};
  el.querySelector('[data-rc-full]').onclick=()=>{const f=mediaForLesson(n);player.pause();player.src=demoMediaBase+f+'.webm';player.poster=demoMediaBase+f+'.jpg';player.load();player.play().catch(()=>{});el.querySelectorAll('[data-rc-shot]').forEach(b=>b.setAttribute('aria-pressed','false'));};
  player.ontimeupdate=()=>{const len=Number.isFinite(player.duration)?Math.round(player.duration):'—';el.querySelector('[data-rc-progress]').textContent=`${Math.floor(player.currentTime)} / ${len}秒`;};
  player.onerror=()=>{el.querySelector('[data-rc-progress]').textContent='视频暂时未能打开，请刷新后重试。';};
 }
 if(n===25)pickShot(0);
 if(n===26){const panel=el.querySelector('[data-rc-design-panel]');const show=mode=>{
  el.querySelectorAll('[data-rc-design]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.rcDesign===mode)));
  if(mode==='roles')panel.innerHTML=`<button type="button" class="project-image" data-project-zoom aria-label="放大角色参考"><img class="rc-photo" src="./assets/lesson-quality/river-roles.webp" alt="团团与点点的角色参考"></button><p>团团：黑色短发、橙色上衣、蓝色背带裤。点点：白色云朵机身、紫色天线、蓝色爱心。</p>`;
  else if(mode==='scene')panel.innerHTML=`<img class="rc-photo" src="./assets/lesson-quality/river-scene.webp" alt="固定石桥、大树和分类箱的河岸"><div class="rc-note">石桥在后方，大树在右边，分类箱在右侧河岸。四个镜头都沿用这个地方。</div>`;
  else panel.innerHTML=`<div class="rc-strip">${riverShots.map((s,i)=>`<article class="rc-shot"><img src="${demoMediaBase+s.file}.jpg" alt="分镜${i+1}：${e(s.action)}"><b>${i+1}. ${e(s.title)}</b><small>${e(s.shot)} · ${s.seconds}秒<br>${e(s.caption)}</small></article>`).join('')}</div>`;
 };el.querySelectorAll('[data-rc-design]').forEach(b=>b.onclick=()=>show(b.dataset.rcDesign));show('shots');}
 function showCase(){const c=(n===30?challengeExamples:cases)[caseIndex],p=el.querySelector('[data-rc-case-panel]');testClicks=0;
  p.innerHTML=`<h4>${e(c.title)}</h4><div class="rc-source">${e(c.source)}</div>${c.kind==='image'?`<img class="rc-photo" src="${demoMediaBase}city.jpg" alt="课堂想象的未来城市图"><div class="rc-clue">这是一张创作图；它的外观不能说明设施已经建成。</div>`:c.kind==='program'?'<div class="rc-toolbar"><button class="rc-button" data-rc-test>✦ 收集星星</button><strong data-rc-stars>星星：0</strong></div>':''}<p class="rc-claim">${e(c.claim)}</p><div class="rc-toolbar">${['有依据支持','与材料冲突','还不能确定'].map((t,i)=>`<button class="rc-button" data-rc-answer="${i}">${t}</button>`).join('')}</div><div class="rc-verdict" data-rc-verdict role="status">先读材料，再选择判断。</div>`;
  p.querySelector('[data-rc-test]')?.addEventListener('click',ev=>{testClicks=Math.min(2,testClicks+1);p.querySelector('[data-rc-stars]').textContent='星星：'+testClicks;if(testClicks===2)ev.currentTarget.disabled=true;});
  p.querySelectorAll('[data-rc-answer]').forEach(b=>b.onclick=()=>{const choice=Number(b.dataset.rcAnswer),r=n===30?{correct:choice===c.answer,text:(choice===c.answer?'这次找对了依据。':'再和材料对照一下。')+' '+c.evidence}:verdictForCase(caseIndex,choice,testClicks>=2);p.querySelector('[data-rc-verdict]').textContent=r.text;if(r.correct)done.add(caseIndex);el.querySelector('[data-rc-case-score]').textContent=`已完成 ${done.size} / ${n===30?3:4}`;});
  el.querySelectorAll('[data-rc-case]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.rcCase)===caseIndex)));
 }
 if(n===29||n===30){el.querySelectorAll('[data-rc-case]').forEach(b=>b.onclick=()=>{caseIndex=Number(b.dataset.rcCase);showCase();});showCase();}
 if(n===31||n===32){(async()=>{try{
  const media=await Promise.all([imageData(imageSpecs[5].samples[0]),(async()=>{const r=await fetch(demoMediaBase+'hello.webm');if(!r.ok)throw Error('课堂作品未能载入');return dataUrl(await r.blob());})()]);
  if(closed)return;const model={title:n===32?'团团的作品星球':'团团的AI学习纪念册',author:'课堂成品示例',labels:['校园诗卡','家乡图案','打招呼短片','森林保卫战'],text:['小树伸个懒腰\n书包陪我走进学校\n铃声叮叮叫我早\n新的一天在招手','我选择了城市的公共景物，设计一枚家乡冰箱贴。','团团挥手打招呼。点播放，看看动作。','选塔、点圆台，守住森林基地。'],sources:{0:'课堂小诗样例',1:'课堂图案样例',2:demoProvenance,3:'完整可运行课堂程序'},explore:n===32};
  frame=document.createElement('iframe');frame.title='完整可操作的'+l.outcome;frame.sandbox='allow-scripts';frame.srcdoc=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; media-src data: blob:; frame-src about: data: blob:; connect-src 'none'">`+albumSource(model,{1:media[0],2:media[1],3:towerDefenseDocument()});el.querySelector('[data-rc-album]').replaceChildren(frame);
 }catch(err){if(!closed)el.querySelector('[data-rc-album]').textContent=err.message;}})();}
 return()=>{closed=true;player?.pause();if(player){player.removeAttribute('src');player.load();}frame?.remove();};
}
