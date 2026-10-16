import {mountCodeLab} from './code-lab.js';
import {selectorSource} from './selector-program.js';
import {escapeHtml as e,draftFor,patchDraft} from './state.js';
import {storeFile} from './local-files.js';

const tasks=[
 ['换成我的名单','找到activities这一行，把四个活动改成自己的；再改<h1>里面的标题。保留引号、逗号和方括号。','const activities = ["读书", "散步", "画画", "跳绳"];','运行后，候选名单就是新名单，抽出的结果也来自新名单。','const activities'],
 ['改一句结果提示','找到写入result的那一行。只把“这次选中：”改成“今天我想：”，保留后面的activities[index]。','document.getElementById("result").textContent = "今天我想：" + activities[index];','再次点击按钮：新提示和选中的活动会一起出现。','"这次选中："'],
 ['加一个抽选计数器','在函数外加count变量；在函数内显示结果之后，加下面两行。不要把count = 0放进函数，否则每次都会归零。','// 放在function前面\nlet count = 0;\n\n// 放在函数里的结果语句后面\ncount += 1;\ndocument.getElementById("counter").textContent = "已抽选 " + count + " 次";','连续点三次，次数应为1、2、3；重新运行程序从0开始。','// 任务3：在这里加 let count']
];

export function mountSelectorCodeLab(el,lesson,draft,onSave){
 const oldItems=draftFor(lesson.id).workspaces?.spinner?.options?.split(/\n+/).map(s=>s.trim()).filter(Boolean);
 const initial=!draft.source&&oldItems?.length===4&&new Set(oldItems).size===4?{...draft,source:selectorSource.replace('["跳绳", "羽毛球", "伸展", "拍球"]',JSON.stringify(oldItems).replaceAll('<','\\u003c'))}:draft;
 const dispose=mountCodeLab(el,lesson,initial,onSave,{starter:selectorSource,title:'编程工作台：我的课间活动选择器',intro:'先试玩课堂原版，再照任务卡亲手改代码。AI接口还没接入，这份代码是课堂材料，不是现场生成的。',variable:'activities是活动名单；count用来记点击次数。',fn:'chooseActivity把“抽一项、显示结果”写在一起，点按钮就执行。',condition:'名单为空就提醒并停下，避免显示undefined。',ready:'程序已打开。点右侧“帮我选一个”试玩；改代码后点“运行代码”，查看实际变化。'});
 el.querySelector('.code-lab').classList.add('selector-code-workbench');
 let closed=false;
 const guide=document.createElement('section');guide.className='selector-missions';guide.innerHTML=`<h3>三张编程任务卡</h3><p>一次改一处，每次都点“运行代码”。不需要看懂整份文件，先找到和任务有关的几行。</p><div class="selector-task-grid">${tasks.map(([title,action,code,expected,find],i)=>`<article><span class="badge">任务 ${i+1}</span><h4>${title}</h4><p>${e(action)}</p><pre><code>${e(code)}</code></pre><p class="selector-expected"><strong>跑起来应该看到：</strong>${expected}</p><button class="btn" data-selector-locate="${i}">找到这段代码 ↓</button></article>`).join('')}</div><details><summary>看懂一次抽选：名单 → 位置 → 活动 → 页面</summary><div class="selector-code-flow"><span>activities<br>存四个活动</span><b>→</b><span>index<br>得到0、1、2或3</span><b>→</b><span>activities[index]<br>取出对应活动</span><b>→</b><span>textContent<br>把活动写到页面</span></div><p>数组从0开始编号，第4项的位置是3。Math.random()给出0到1之间的小数（不包括1），乘名单长度后再用Math.floor()向下取整，就能取到每一项。允许重复不代表出错；每次都会重新抽选。</p></details><details><summary>代码报错时，从这三处找</summary><ul><li>活动名两边的引号成对了吗？活动之间有逗号吗？</li><li>activities、index和count的拼写是否前后一致？</li><li>加次数代码时，把count的初始值放在函数外了吗？</li></ul><p>把报错文字和相关代码一起给AI。请它只修这处，保留你的活动和标题；得到修改后仍要运行。</p></details>`;
 el.querySelector('.code-word-cards').after(guide);
 guide.querySelectorAll('[data-selector-locate]').forEach(b=>b.onclick=()=>{const input=el.querySelector('[data-code-source]'),needle=tasks[Number(b.dataset.selectorLocate)][4],start=input.value.indexOf(needle);input.closest('.code-layout').scrollIntoView({block:'start'});input.focus({preventScroll:true});if(start>=0){input.setSelectionRange(start,start+needle.length);input.scrollTop=Math.max(0,(input.value.slice(0,start).split('\n').length-4)*22.4);el.querySelector('[data-code-status]').textContent='已选中相关代码。按任务卡修改后，再运行。';}else el.querySelector('[data-code-status]').textContent='这段可能已经改过了，请对照任务卡找相应位置。';});
 const delivery=document.createElement('div');delivery.className='selector-delivery';delivery.innerHTML='<h4>把程序带走</h4><p>导出HTML后重新打开，检查自己的名单、提示和次数。也可以把当前源文件收进本课，再去下一页测试。</p><button class="btn primary" data-selector-attach>把当前程序收进本课作品</button><p data-selector-file-status role="status"></p>';
 el.querySelector('.code-lab').append(delivery);
 delivery.querySelector('button').onclick=async()=>{const button=delivery.querySelector('button'),status=delivery.querySelector('[data-selector-file-status]');button.disabled=true;try{const source=el.querySelector('[data-code-source]').value,ref=await storeFile(new File([source],'我的课间活动选择器.html',{type:'text/html'}));const current=draftFor(lesson.id);patchDraft(lesson.id,{files:[...(current.files||[]),ref],creationNote:current.creationNote||el.querySelector('[name=observation]').value});if(!closed){el.dispatchEvent(new CustomEvent('template-attached',{bubbles:true}));status.textContent='源文件已收进本课。到“检查并改好”测试，再保存作品记录。';}}catch(error){if(!closed)status.textContent=error.message;}finally{if(!closed)button.disabled=false;}};
 return()=>{closed=true;dispose();};
}
