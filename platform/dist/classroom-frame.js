import {escapeHtml as e} from './state.js';
import {classroomIcon as icon,lessonPortrait,deskFriends} from './classroom-art.js';
import {lessonBrief} from './course-blueprint.js';

export function classroomFrame(l,ui,tasks,step,controls,work,{game=false,extraClass=''}={}){
 const navButton=(text,action,primary=false)=>`<button class="cl-button ${primary?'primary':''}" data-action="${action}">${icon(action==='back'?'back':'arrow')}<span>${text}</span></button>`;
 return `<div class="cl-app ${extraClass}" data-mobile-pane="${ui.mobilePane||(step===0?'work':'request')}">
 <header class="cl-top"><a class="cl-brand" href="#courses"><img src="./assets/brand/favicon.png" alt="">团团点点<span>AIGC 训练营</span></a>
 <div class="cl-course">${lessonPortrait({lessonId:l.id})}<div><span>地球班 · 第 ${String(l.globalNumber).padStart(2,'0')} 课 <span class="cl-demo-badge">课堂演示 · AI 未接入</span></span><h1>${e(l.title)}</h1></div></div><a class="cl-home" href="#works">${icon('folder')}我的作品</a></header>
 <nav class="cl-progress" aria-label="本课任务">${tasks.map(([name],i)=>`<button data-task="${i}" aria-current="${step===i?'step':'false'}" aria-label="任务 ${i+1}：${e(name)}${ui.done?.includes(i)?'，已练习':''}"><span>${ui.done?.includes(i)?'✓':String(i+1).padStart(2,'0')}</span><strong>${e(name)}</strong></button>`).join('')}</nav>
 <div class="cl-mobile-switch" aria-label="课堂工作区"><button data-pane="work">看作品</button><button data-pane="request">提要求</button></div>
 <main class="cl-classroom" id="main"><aside class="cl-instruction">${lessonBrief(l)}<div class="cl-task-label">${icon(game?'wheel':'pencil')}任务 ${String(step+1).padStart(2,'0')}<span> / ${String(tasks.length).padStart(2,'0')}</span></div><h2>${e(tasks[step][0])}</h2><p class="cl-invitation">${e(tasks[step][1])}</p><div class="cl-controls">${controls}</div></aside>
 <section class="cl-stage ${game?'cl-stage-wheel':''}" aria-label="作品和运行结果">${work}${deskFriends()}</section></main>
 <footer class="cl-bottom"><div class="cl-save"><span class="cl-save-dot"></span><span data-save-state>自动保存</span></div><p class="cl-feedback" data-feedback role="status" aria-live="polite"></p><div class="cl-bottom-actions">${step?navButton('上一个任务','back'):''}${step<tasks.length-1?navButton('继续','next',true):navButton('回到课程','courses')}</div></footer></div>`;
}
