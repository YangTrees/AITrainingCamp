import {assetPaths} from './course-data.js';
import {escapeHtml as e} from './state.js';
import {studentCopy} from './student-copy.js';
const paths={
 shield:'<path d="M12 3 3 7v5c0 5 9 9 9 9s9-4 9-9V7L12 3Z"/><path d="M12 8v5 M12 16h.01"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 pencil:'<path d="m4 16-1 5 5-1L21 7l-4-4L4 16Z M14 6l4 4 M4 16l4 4"/>',
 spark:'<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z M20 2v4 M18 4h4"/>',
 check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 folder:'<path d="M3 7V5h6l2 2h10v13H3V7Z M3 10h18"/>',
 image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 6-6 4 4 3-3 5 5"/>',
 chat:'<path d="M21 11a8 8 0 0 1-8 8H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z M7 8h10 M7 12h7"/>',
 play:'<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4V8Z"/>',
 flag:'<path d="M5 22V3c5-3 9 3 14 0v10c-5 3-9-3-14 0"/>',
 arrow:'<path d="M4 12h16 M14 6l6 6-6 6"/>'
};
export const icon=name=>`<svg class="lesson-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.spark}</svg>`;
export const artFor=l=>l.id==='low-01'?'./assets/hometown-magnet.png':assetPaths[l.art];
export function figure(l,compact=false){return `<figure class="course-picture ${compact?'compact-picture':''}"><img src="${artFor(l)}" alt="${e(l.title)}的课堂创作示意" loading="${compact?'lazy':'eager'}"><figcaption>${icon('image')}创作示意 · 用来观察和找灵感</figcaption></figure>`;}
export function visualPrompt(l){const c=studentCopy[l.id];return `<div class="look-prompt">${icon('eye')}<div><small>先看图，再想一想</small><strong>${e(c.ask)}</strong></div></div>`;}
export const routeIcons=()=>['flag','pencil','play','spark','check','folder'];
export const stepIcon=i=>icon(['eye','pencil','spark','check','folder'][i]);
export function flow(){return `<div class="tool-flow" aria-label="工具操作顺序">${[['chat','写好要求'],['image','打开结果'],['pencil','改一处'],['folder','收好文件']].map(([key,title],i)=>`<div>${icon(key)}<strong>${title}</strong></div>${i<3?`<span class="flow-arrow">${icon('arrow')}</span>`:''}`).join('')}</div>`;}
