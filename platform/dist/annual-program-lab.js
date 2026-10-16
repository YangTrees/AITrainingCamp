import {annualProgramSource} from './annual-programs.js';
import {escapeHtml as e,draftFor,patchDraft} from './state.js';
import {storeFile} from './local-files.js';
const examples={wheel:'名单换成小树、小花、小草、小鸟、小鱼、小鹿。标题改为“森林幸运转盘”。',draw:'名单换成小树、小花、小草、小鸟、小鱼、小鹿。标题改为“森林不重复抽签”。',snake:'移动慢一点，颜色换成蓝色。',maze:'标题改为“我的星门迷宫”，颜色换成蓝色。',rescue:'移动慢一点，标题改为“我的救援任务”。',tower:'标题改为“小河基地保卫战”，颜色换成紫色。',towerPlus:'标题改为“我的花塔”，颜色换成绿色。',forestPlan:'标题改为“森林探险原型”，时限改成90秒。',forestRoles:'标题改为“芽芽和小飞鸟”，时限改成90秒。',forestScene:'标题改为“小河森林关卡”，颜色换成蓝色。',forestRelease:'标题改为“星芽森林探险正式版”，颜色换成绿色。',rogue:'标题改为“我的星光探险”，时限改成90秒。',roles:'标题改为“我的双角色探险”，时限改成90秒。',quiz:'标题改为“我的知识冒险”，颜色换成蓝色。',duel:'两位昵称换成小林、小月。标题改为“星芽双人赛”。'};
const colors={绿色:'#4a8c71',蓝色:'#568da8',紫色:'#9c82b5',粉色:'#c98992'};
export function readDemoRequest(text,current){
 const next={...current};let matched=false;
 const title=text.match(/标题(?:改为|改成|换成)?[：:]?\s*[“"]([^”"]+)[”"]/);if(title){next.title=title[1].slice(0,40);matched=true;}
 for(const [name,color] of Object.entries(colors))if(text.includes(name)){next.color=color;matched=true;}
 if(/慢一点/.test(text)){next.delay=500;matched=true;}if(/快一点/.test(text)){next.delay=180;matched=true;}
 const time=text.match(/(?:时限|时间)(?:改成|改为|换成)?\s*(\d+)秒/);if(time){const n=Number(time[1]);if(n<20||n>180)return {error:'课堂探险演示支持20–180秒。'};next.seconds=n;matched=true;}
 const list=text.match(/名单(?:换成|改为|改成)[：:]?([^。\n]+)/);if(list){const items=list[1].split(/[、，,]/).map(x=>x.trim());if(items.length!==6||new Set(items).size!==6||items.some(x=>!x||x.length>12))return {error:'请写六个不同昵称，每个不超过12字。'};next.items=items;matched=true;}
 const names=text.match(/两位昵称(?:换成|改为|改成)[：:]?([^。\n]+)/);if(names){const values=names[1].split(/[、，,]/).map(x=>x.trim());if(values.length!==2||values.some(x=>!x||x.length>12))return {error:'请写两个昵称，用顿号分开。'};next.names=values;matched=true;}
 return matched?{settings:next}:{error:'这项自由要求已保存，课堂演示暂不能执行。接入真实AI后再使用；现在可以体验本页列出的改动。'};
}
export function mountAnnualProgram(root,l,draft={},onSave){
 const previous=l.projectStep>1&&l.programMode?.startsWith('forest')?draftFor(l.previousId).workspaces?.program:null;
 const carried=previous?Object.fromEntries(['title','color','seconds'].filter(k=>previous[k]!==undefined).map(k=>[k,previous[k]])):{};
 let s={title:l.outcome,color:'#4a8c71',...carried,...draft},frame,closed=false,art=null;
 const source=()=>annualProgramSource(l.programMode,{...s,art});
 root.innerHTML=`<section class="prompt-program"><div class="row between"><h3>${e(l.outcome)}</h3><span class="badge">可运行课堂示例</span></div><p>先试玩，再用文字提出自己的要求。演示未调用真实AI。</p><div data-program-preview></div><section class="prompt-change"><h4>我想这样改</h4><p>本页支持示例中的改动，以及标题、四种主题颜色。游戏的新玩法已包含在本课示例里。</p><label class="field"><span>继续提出要求</span><textarea data-program-request rows="3">${e(s.request||'')}</textarea></label><div class="row"><button class="btn" data-program-use-main>带入上面的要求</button><button class="btn" data-program-sample>放入修改示例</button><button class="btn primary" data-program-apply>更新课堂演示</button></div><p data-program-status role="status">只处理本页支持的改动，未向大模型发送请求。</p></section><label class="field"><span>试玩后，我发现</span><textarea data-program-observation placeholder="我点击____，看到____，希望____。">${e(s.observation||'')}</textarea></label><div class="row"><button class="btn" data-program-export>下载程序</button><button class="btn primary" data-program-attach>收进本课作品</button></div><details class="program-source"><summary>查看程序文件（可跳过）</summary><p>孩子无需阅读或修改这里的代码。</p><pre data-program-source></pre></details></section>`;
 const status=root.querySelector('[data-program-status]'),request=root.querySelector('[data-program-request]');
 const save=patch=>{s={...s,...patch};onSave({...s,mode:'local-classroom-demo'});};
 const paint=()=>{if(closed)return;const html=source();frame=document.createElement('iframe');frame.title='实际程序演示';frame.className='program-effect';frame.setAttribute('sandbox','allow-scripts');frame.srcdoc=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'">`+html;root.querySelector('[data-program-preview]').replaceChildren(frame);root.querySelector('[data-program-source]').textContent=html;};
 request.oninput=()=>save({request:request.value});root.querySelector('[data-program-observation]').oninput=ev=>save({observation:ev.target.value});
 root.querySelector('[data-program-sample]').onclick=()=>{request.value=examples[l.programMode];save({request:request.value});};
 root.querySelector('[data-program-use-main]').onclick=()=>{request.value=document.getElementById('prompt')?.value||'';save({request:request.value});status.textContent='要求已带入；自由生成仍需真实AI入口。';};
 root.querySelector('[data-program-apply]').onclick=()=>{save({request:request.value});const r=readDemoRequest(request.value,s);if(r.error){status.textContent=r.error;return;}save(r.settings);paint();status.textContent='课堂演示已更新，请实际试玩检查；这不是实时AI生成。';};
 root.querySelector('[data-program-export]').onclick=()=>{const url=URL.createObjectURL(new Blob([source()],{type:'text/html'})),a=document.createElement('a');a.href=url;a.download=l.outcome+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 root.querySelector('[data-program-attach]').onclick=async()=>{try{const ref=await storeFile(new File([source()],l.outcome+'.html',{type:'text/html'})),d=draftFor(l.id);patchDraft(l.id,{files:[...(d.files||[]),ref],creationNote:d.creationNote||s.observation||'使用可运行课堂示例；我的要求：'+(s.request||'先试玩本课规则')});if(!closed){root.dispatchEvent(new CustomEvent('template-attached',{bubbles:true}));status.textContent='程序已收进本课作品，请在结果页查看。';}}catch(err){if(!closed)status.textContent=err.message;}};
 if(l.programMode==='tower'||l.programMode?.startsWith('forest')){root.querySelector('[data-program-preview]').textContent='正在打开游戏与图像素材…';fetch('./assets/annual-games-clay.png').then(r=>{if(!r.ok)throw Error('素材读取失败');return r.blob();}).then(blob=>new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob);})).then(data=>{art=data;paint();}).catch(()=>{if(!closed){status.textContent='图像素材未载入，先用基础图形试玩。';paint();}});}else paint();
 return()=>{closed=true;frame?.remove();};
}
