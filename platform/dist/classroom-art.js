import {escapeHtml as e} from './state.js';

const paths={
 pencil:'m4 16 1 4 4-1L20 8l-5-5L4 16Zm9-11 5 5M4 20l4-1',
 spark:'m12 3 2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6L12 3Zm7-1v4m-2-2h4',
 book:'M12 6c-3-2-6-2-9-1v15c3-1 6-1 9 1m0-15c3-2 6-2 9-1v15c-3-1-6-1-9 1V6Z',
 arrow:'M4 12h15m-6-6 6 6-6 6',
 back:'M20 12H5m6-6-6 6 6 6',
 check:'m5 12 4 4 10-10',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
 folder:'M3 7V4h6l3 3h9v13H3V7Z',
 play:'m8 4 12 8-12 8V4Z',
 chat:'M21 11a8 8 0 0 1-8 8H8l-5 3V11a9 9 0 0 1 18 0Zm-14 0h10m-10 4h6',
 heart:'M12 20 4 12C-1 6 7 1 12 7c5-6 13-1 8 5l-8 8Z',
 wheel:'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 0v20M2 12h20M5 5l14 14M5 19 14-14',
 eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z'
};
export const classroomIcon=(name='spark',className='')=>`<svg class="cl-icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]||paths.spark}"/></svg>`;
export const lessonCover=m=>`./assets/brand/covers/course-${String(Number(m.lessonId.slice(-2))).padStart(2,'0')}.jpg`;
export const lessonPortrait=m=>`<div class="cl-cover-stamp"><img src="${lessonCover(m)}" alt="第${Number(m.lessonId.slice(-2))}课封面"><span aria-hidden="true"></span></div>`;
export const deskFriends=()=>'<div class="cl-desk-friends" aria-hidden="true"><img src="./assets/brand/tuantuan.webp" alt=""></div>';

export function paperDocument(title,body,source){
 return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(title)}</title><style>
 *{box-sizing:border-box}body{font:18px/1.9 system-ui,'Microsoft YaHei',sans-serif;background:#f6edda;color:#263e50;max-width:650px;margin:40px auto;padding:24px}
 .cl-paper{position:relative;padding:30px 36px;background:#fffdf5;border:1px solid #e0cda9;border-radius:6px 16px 14px 7px;box-shadow:4px 6px 0 #e4d1aa,0 12px 25px #99754515}
 .cl-paper:before{content:'';position:absolute;width:68px;height:22px;background:#e0b66e99;top:-9px;left:calc(50% - 34px);transform:rotate(-4deg)}
 .cl-icon{width:19px;height:19px;flex-shrink:0}.cl-paper-top{display:flex;gap:9px;align-items:center;padding-bottom:14px;border-bottom:1px solid #e4d8c1;font-size:12px;color:#79572f}.cl-paper-top .cl-icon:last-child{margin-left:auto;color:#c3934f}
 h2{color:#3d7798;font-size:28px;line-height:1.5;margin:24px 0}.cl-lines{background:repeating-linear-gradient(0deg,#bdc9cb25 0 1px,transparent 1px 47px)}.cl-lines p{font-size:20px;line-height:2;margin:4px 0;padding:4px 0}.cl-lines small{font-size:13px;color:#79572f;margin-left:10px}.cl-changed{background:#f4e4bb;border-radius:6px;padding-left:8px!important}
 footer{display:flex;justify-content:space-between;border-top:1px solid #e4d8c1;margin-top:25px;padding-top:13px;font-size:12px;color:#536575}footer span:last-child{color:#c79d54}body>small{display:block;margin-top:20px;text-align:center;color:#536575;font-size:12px}
 @media(max-width:450px){body{padding:18px;margin:20px auto}.cl-paper{padding:28px 20px}.cl-lines p{font-size:18px}h2{font-size:25px}}
 </style></head><body>${body}<small>${e(source)}</small></body></html>`;
}
