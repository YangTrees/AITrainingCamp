import {escapeHtml as e} from './state.js';
export const forestPlanFields={
 17:[['目标','收集五颗星，再走到右下角星门。'],['操作','用箭头移动，星光弹自动发射。'],['结束条件','收齐星星后到星门获胜；爱心用完或时间到则失败。']],
 18:[['团团','三颗心，普通速度。'],['小飞鸟','四颗心，移动更快。'],['我喜欢的主角与原因','']],
 19:[['我准备走的路线','从左侧出发，绕开石头，收齐五颗星，再去右下角星门。'],['我选的场景','森林或月光森林。'],['我还想调整的位置','']],
 20:[['我试过的操作',''],['试玩发现与修改要求',''],['独立文件打开情况','']]
};
export const forestPlanNames={17:'玩法卡',18:'角色卡',19:'关卡卡',20:'试玩检查卡'};
export function initialForestNotes(previous={},current={}){
 const result=structuredClone(previous);for(const [n,values] of Object.entries(current))result[n]=structuredClone(values);return result;
}
export function forestPlanDocument(settings={}){
 const notes=settings.projectNotes||{},sections=Object.entries(notes).filter(([n])=>forestPlanFields[n]).sort(([a],[b])=>Number(a)-Number(b)).map(([n,values])=>`<section><span>第 ${n} 课</span><h2>${forestPlanNames[n]}</h2><dl>${forestPlanFields[n].map(([label],i)=>`<div><dt>${e(label)}</dt><dd>${e(values[i]||'尚未填写')}</dd></div>`).join('')}</dl></section>`).join('');
 return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(settings.title||'森林探险')} · 设计卡</title><style>*{box-sizing:border-box}body{margin:0;padding:24px;color:#31513f;background:#e9e7d4;font:17px/1.8 system-ui}main{max-width:850px;margin:auto}header{background:#456b50;color:#fff8e8;padding:26px;border-radius:20px}h1{margin:0;font-size:28px}header p{margin:6px 0 0}section{background:#fff9e9;border:1px solid #d6c79c;border-radius:18px;padding:24px;margin-top:20px}section>span{color:#6d7553;font-size:14px}h2{margin:2px 0 14px}dl{margin:0}dl>div{border-top:1px solid #e0d6b8;padding:12px 0}dt{font-weight:700}dd{margin:5px 0 0;white-space:pre-wrap}@media print{body{background:white;padding:0}section{break-inside:avoid}}</style><main><header><h1>${e(settings.title||'森林探险')}</h1><p>我的游戏设计卡 · 团团点点AIGC训练营</p></header>${sections}</main></html>`;
}
