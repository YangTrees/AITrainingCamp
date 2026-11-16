import {guideCards} from './course-ui.js';
import {escapeHtml as e,draftFor,patchDraft} from './state.js';
import {aiUseCourses,aiUsePages} from './ai-use-courses.js';
import {artwork} from './annual-visuals.js';
import {templateEditor} from './work-template.js';
import {workspaceNames} from './course-data.js';
import {icon} from './lesson-visuals.js';
import {richCourseDemo,mountRichCourseDemo} from './rich-course-demos.js';
import {resultPanel} from './course-result.js';
import {courseMission} from './course-blueprint.js';
export const learningPages=aiUsePages;
const files=()=>`<div class="attachment-area"><h3>我的实际作品</h3><p class="small muted">文件保存在本设备，每个最多20MB。重要作品请另存一份。</p><input id="work-files" type="file" accept="image/png,image/jpeg,image/webp,image/gif,video/mp4,video/webm,application/pdf,text/html,text/plain,application/json" multiple><p id="file-status" role="status"></p><div id="draft-files"></div></div>`;
function prompt(l,d){return `<section class="curriculum-prompt"><div class="course-section-heading"><h3>我的创作要求</h3><span>课堂材料练习 · 非实时AI生成</span></div><label class="field"><span>把〔〕换成自己的选择</span><textarea id="prompt" rows="4" maxlength="5000">${e(d.prompt??l.prompt)}</textarea></label><div class="row"><button class="btn" data-prompt="standard">用标准提示词</button><button class="btn" data-prompt="continuation">看修改示例</button><button class="btn primary" data-copy-prompt>复制我的要求</button></div><p id="prompt-status" role="status"></p></section>`;}
function practice(l,type){return l.workspaces.length?`<details class="curriculum-practice" ${l.primaryWorkspace?'open':''}><summary>${l.primaryWorkspace?'打开本课程序':'用课堂案例试一试'}</summary><div class="workshop-tabs">${l.workspaces.map(w=>`<button class="pill" data-workspace="${w}" aria-pressed="${w===type}">${e(workspaceNames[w])}</button>`).join('')}</div><div id="workshop"></div></details>`:'';}
const labels=['我提出要求','收到的示例','我注意到','继续说','新的示例'];
function example(l,d){const c=aiUseCourses[l.id],n=Math.max(0,Math.min(4,Number(d.moduleNotes?.aiExampleStep)||0)),values=[c.first,c.result,c.issue,c.follow,c.changed];if(l.globalNumber>=21)return richCourseDemo(l);let reference;
 if(l.kind==='program')reference='<div id="reference-program"></div>';
 else if(l.kind==='text')reference=`<div class="annual-sample-text">${e(c.result)}</div>`;
 else if(l.kind==='video')reference=`<video class="annual-video-reference" controls playsinline preload="metadata" src="./assets/annual-video-${l.globalNumber}.webm" aria-label="${e(l.title)}动画参考"></video><p class="annual-video-note">预制动画参考 · 用来观察动作与顺序，未调用真实AI。你的作品可以使用真实工具生成或上传。</p>`;
 else if(l.globalNumber===8)reference=`<div class="annual-sample-grid">${['春日醒来','听见鸟鸣','回忆昨夜','清晨落花'].map((name,i)=>`<div>${artwork(l,i,true,name)}<p>${e(['春眠不觉晓','处处闻啼鸟','夜来风雨声','花落知多少'][i])}</p></div>`).join('')}</div>`;
 else if(l.kind==='capstone')reference='<p>完整手册包含文字、图像、5–10秒视频与可以打开的程序。实践页可以载入注明来源的完整课堂样例，直接点击、播放与试玩。</p>'+artwork(l,0,true,'纪念册外观参考');
 else reference=artwork(l,l.upgrade?1:0,true,l.kind==='recognition'?'课堂情境参考':'作品设计参考');
 const conversation=`<section class="curriculum-demo"><nav class="demo-nav">${labels.map((x,i)=>`<button class="btn" data-ai-example="${i}" aria-pressed="${i===n}">${i+1}. ${x}</button>`).join('')}</nav><article data-ai-example-panel><h3>${labels[n]}</h3><p style="white-space:pre-wrap">${e(values[n])}</p></article></section>`;
 return `<div class="reference-image annual-reference-tools"><h3>${e(c.example)}</h3>${reference}</div><details class="course-dialogue"><summary>这件作品的要求是怎样写的？</summary>${conversation}</details>`;}
export function renderCurriculumLesson(l,d,i,type){const c=aiUseCourses[l.id];
 if(i===0)return courseMission(l);
 if(i===1)return example(l,d);
 if(i===2)return `${guideCards(l,c)}${l.teaching.sourceExtras?`<details class="earth-source"><summary>查看本课资料</summary><div class="recognition-source">${e(l.teaching.sourceExtras)}</div></details>`:''}`;
 if(i===3)return `${prompt(l,d)}${l.primaryWorkspace?practice(l,type):templateEditor(l)}${l.primaryWorkspace?'':practice(l,type)}<details class="curriculum-support"><summary>我的操作记录与文件</summary><label class="field"><span>我选了什么，实际看到什么</span><textarea data-creation-note placeholder="我选了____，打开后看到____，接着说____。">${e(d.creationNote||'')}</textarea></label>${files()}</details><p id="save-state" role="status">草稿保存在本浏览器。</p>`;
 return `<section class="curriculum-delivery"><h3>${e(l.outcome)}</h3><p>打开这一版作品，再逐项检查。</p></section>${l.kind==='program'?'<div id="program-result"></div>':'<div data-result-wrapper>'+resultPanel(l,d)+'</div>'}<div class="checklist" role="group" aria-label="作品检查">${l.checks.map((x,n)=>`<label><input type="checkbox" name="check" value="${n}" ${d.checks?.includes(n)?'checked':''}><span>${e(x)}</span></label>`).join('')}</div>${files()}<form id="submit-work"><label class="field"><span>介绍我的作品</span><textarea id="reflection" required maxlength="2000" placeholder="给朋友介绍一下：你做了什么，最喜欢哪一处？">${e(d.reflection||'')}</textarea></label><label class="field"><span>保存为</span><select id="record-kind"><option value="classroom" ${d.recordKind==='classroom'?'selected':''}>完成的课堂作品（含课堂材料）</option><option value="practice" ${!d.recordKind||d.recordKind==='practice'?'selected':''}>还没做完，先存练习记录</option><option value="external" ${d.recordKind==='external'?'selected':''}>用其他工具完成的作品</option></select></label><p id="submit-error" role="alert"></p><div class="row"><a class="btn" href="#lesson/${l.id}/m/3">回去继续做</a><button class="btn primary" type="submit">保存到我的作品</button></div></form>`;
}
export function mountCurriculumLesson(app,l){const c=aiUseCourses[l.id],values=[c.first,c.result,c.issue,c.follow,c.changed];app.querySelectorAll('[data-ai-example]').forEach(b=>b.onclick=()=>{const n=Number(b.dataset.aiExample),d=draftFor(l.id);patchDraft(l.id,{moduleNotes:{...d.moduleNotes,aiExampleStep:n}});app.querySelector('[data-ai-example-panel]').innerHTML=`<h3>${labels[n]}</h3><p style="white-space:pre-wrap">${e(values[n])}</p>`;app.querySelectorAll('[data-ai-example]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));});return mountRichCourseDemo(app,l);}
