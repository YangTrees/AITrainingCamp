export const POEM_LESSON = 'earth-01';
export const poemThemes = [
  {id:'morning',name:'校园的早晨',objects:['小树','书包','铃声'],mark:'☀',lines:['小树伸个懒腰','书包陪我走进学校','铃声叫醒小操场','新的一天在招手'],replacement:'铃声叮叮叫我早'},
  {id:'rain',name:'下雨的课间',objects:['雨点','雨伞','水洼'],mark:'☂',lines:['雨点轻轻敲窗户','雨伞开成一朵花','水洼映着灰天空','我们隔窗听雨声'],replacement:'水洼装着一片天'},
  {id:'play',name:'热闹的操场',objects:['篮球','跑道','风'],mark:'⚑',lines:['篮球跳着来找我','跑道绕着操场走','风从我们的身边过','笑声跑在队伍前'],replacement:'风也跟着我们跑'}
];
export const themeFor = id => poemThemes.find(t=>t.id===id)||poemThemes[0];
export const promptFor = theme => `请用${theme.objects.join('、')}写一首关于“${theme.name}”的四行小诗，每行短一点，用小学生平时会说的话。给诗起一个标题。`;
export const revisionFor = theme => `第三行改成“${theme.replacement}”，其他三行保持原样。`;
export function validatePoem(text){const lines=String(text||'').trim().split(/\r?\n/).map(s=>s.trim());return lines.length!==4||lines.some(s=>!s)?'请放入四行小诗，每行都写一点内容。':lines.some(s=>s.length>60)?'有一行太长了，请缩短到60字以内。':'';}
export function initialPoem(draft={}){
 if(draft.poemStudio?.schema===1)return {...structuredClone(draft.poemStudio),prompt:draft.prompt??draft.poemStudio.prompt};
 const t=poemThemes[0],old=draft.templateDesign,oldText=old?.text?.[0];
 const legacy=oldText&&!validatePoem(oldText)?{id:'legacy',lines:oldText.trim().split(/\r?\n/),theme:t.id,request:'从本设备旧草稿带入',source:'legacy',label:'原来的草稿'}:null;
 return {schema:1,theme:t.id,title:old?.title||t.name,author:old?.author||'',palette:'leaf',prompt:draft.prompt||promptFor(t),revision:revisionFor(t),versions:legacy?[legacy]:[],selected:legacy?.id||null,checks:[],sampleStep:0,referenceTheme:t.id};
}
export const selectedPoem = model => model.versions.find(v=>v.id===model.selected)||null;
export function addPoemVersion(model,version,id){const next=structuredClone(model);next.versions.push({...version,id});next.selected=id;next.checks=[];return next;}
// This classroom action only replaces an explicitly quoted line. It never calls AI.
export function applyQuotedRevision(version,request){
 const m=String(request).trim().match(/^第([一二三四1234])行(?:改成|换成)[“「]([^”」\r\n]{1,60})[”」][，,]?\s*其他三行(?:保持原样|不变)[。！!]?$/);
 if(!version)return {error:'先选一首诗，再试着换一句。'};
 if(!m)return {error:'这份演示只能按指定格式换一句。请点“填入修改示例”，把引号里的诗句换成自己的话。自由改写请使用上方的AI创作区。'};
 const index='一二三四'.includes(m[1])?'一二三四'.indexOf(m[1]):Number(m[1])-1;
 if(!m[2].trim())return {error:'引号里还没有新的诗句。'};
 if(version.lines[index]===m[2].trim())return {error:'这一行已经是这句话了，可以直接保留这一版。'};
 const lines=[...version.lines];lines[index]=m[2].trim();
 return {lines,changedLine:index,theme:version.theme,source:version.source==='sample'||version.source==='sample-edited'?'sample-edited':version.source,...(version.model?{model:version.model}:{}),request,label:'换了一句'};
}
export const sourceLabel=source=>({'sample':'课堂样例','sample-edited':'课堂样例 · 我换了诗句','external':'从其他工具带入 · 未核验来源','manual':'自己写的诗稿','legacy':'从旧草稿带入 · 来源待确认','bailian':'阿里百炼生成'}[source]||'来源待确认');
