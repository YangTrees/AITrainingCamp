import {validatePoem} from './poem-studio-model.js';
export const textLessonIds=['earth-02','earth-03','earth-04'];
export const blessings=[
 {words:'快乐学习',lines:['快把书包背起来','乐听铃声响校园','学着发现新问题','习惯每天问一问'],revision:'乐在操场跑一跑'},
 {words:'天天向上',lines:['天边云朵像小船','天亮背起小书包','向着新问题出发','上课举手说想法'],revision:'天天和你笑着跑'},
 {words:'生日快乐',lines:['生日蜡烛亮起来','日记又添新一页','快把心愿悄悄说','乐得朋友笑开花'],revision:'日子装满小惊喜'}
];
export const notices=[
 {id:'science',event:'校园科学展',time:'10月10日14:00',place:'A教室',items:'纸和笔',text:'团团点点校园科学展于10月10日14:00在A教室举行，免费参加，请带纸和笔。'},
 {id:'reading',event:'好书分享会',time:'11月3日15:00',place:'图书角',items:'一本喜欢的书',text:'团团点点好书分享会将于11月3日15:00在图书角举行。每位同学请带一本喜欢的书，准备介绍其中的一段故事。'},
 {id:'plane',event:'纸飞机挑战',time:'11月8日13:30',place:'风雨操场',items:'两张A4纸',text:'团团点点纸飞机挑战定在11月8日13:30，地点是风雨操场。请带两张A4纸，现场折一架自己的纸飞机。'}
];
export const factFields=[['time','时间'],['place','地点'],['items','要带的东西']];
export const getNotice=id=>notices.find(x=>x.id===id)||notices[0];
export const currentText=m=>m.versions.find(v=>v.id===m.selected)||null;
export function acrosticCheck(lines,words){return Array.from(words).map((letter,i)=>({letter,actual:Array.from(lines[i]||'')[0]||'',ok:Array.from(lines[i]||'')[0]===letter}));}
export function latestNotice(state){const artifact=state.artifacts.find(a=>a.lessonId==='earth-03'&&a.textStudio);const v=artifact&&currentText(artifact.textStudio);return v?.context?{...structuredClone(v.context),origin:`第03课已保存的「${artifact.title}」`,artifactId:artifact.id}:null;}
export function textPrompt(m){
 if(m.kind==='acrostic')return `用“${m.blessing}”写四行藏头诗，送给${m.recipient||'我的朋友'}。四行开头依次是${Array.from(m.blessing).join('、')}，内容自然、容易读懂。另列每行第一个字让我检查。`;
 if(m.kind==='notice')return `只根据这份通知整理时间、地点和要带的东西，每项一句。没说的就写“没说”，不要自己加报名或奖品。原文：${m.context.text}`;
 return `根据以下已核对的信息，给${m.recipient||'小星'}写一封${m.tone}的邀请，写清时间、地点和要带的东西，不加星期、礼物或报名安排。${m.context.text}`;
}
export function initialText(id,draft,state){
 if(draft.textStudio?.schema===1)return {...structuredClone(draft.textStudio),prompt:draft.prompt??draft.textStudio.prompt};
 const kind=id==='earth-02'?'acrostic':id==='earth-03'?'notice':'invite';
 const context=kind==='invite'?latestNotice(state)||{...notices[0],origin:'课堂通知样例'}:{...notices[0],origin:'课堂通知样例'};
 const m={schema:1,kind,title:kind==='acrostic'?'送给你的祝福':kind==='notice'?'科学展重点卡':'一起参加'+context.event,blessing:'快乐学习',recipient:'小星',tone:'亲切',context,versions:[],selected:null,prompt:'',revision:'第二行改成“乐在操场跑一跑”，其他三行保持原样。',palette:'leaf',checked:[],evidence:'',guideStep:0,legacyText:Array.isArray(draft.templateDesign?.text)?draft.templateDesign.text.join('\n\n'):''};
 m.prompt=draft.prompt||textPrompt(m);return m;
}
export function withVersion(m,v,id){return {...m,versions:[...m.versions,{...structuredClone(v),id}],selected:id,checked:[]};}
export function noticeVersion(context){return {kind:'notice',context:structuredClone(context),facts:[...factFields.map(([key,label])=>({key,label,text:context[key],keep:true})),{key:'gift',label:'礼物',text:'现场有礼物',keep:true},{key:'signup',label:'报名',text:'需要提前报名',keep:true}],source:'sample',request:'从课堂通知中整理重点；这份练习结果有两条多加的信息。',label:'待核对的重点卡'};}
export function invitationVersion(m){const c=m.context,to=m.recipient.trim()||'小星';const body=m.tone==='活泼'?`${to}，一起参加${c.event}吧！\n${c.time}，我们在${c.place}见。\n记得带${c.items}，期待和你一起玩！`:m.tone==='简洁'?`${to}，邀请你参加${c.event}。\n时间：${c.time}\n地点：${c.place}\n请带：${c.items}`:`${to}：\n想邀请你一起参加${c.event}。\n活动在${c.time}开始，地点是${c.place}，请带${c.items}。\n希望能和你一起去！`;return {kind:'invite',context:structuredClone(c),body,recipient:to,tone:m.tone,source:'local-template',request:textPrompt(m),label:m.tone+'的邀请'};}
export function textProblem(m){const v=currentText(m);if(!v)return '先做出一份作品，再来保存。';if(!m.title.trim())return '给作品起一个名字。';if(m.kind==='acrostic'){const error=validatePoem(v.lines.join('\n'));if(error)return error;if(!/^[\p{Script=Han}]{4}$/u.test(v.blessing))return '祝福需要是四个汉字。';if(acrosticCheck(v.lines,v.blessing).some(x=>!x.ok))return '有一行的首字不对，回去改好后再保存。';}
 if(m.kind==='notice'){if(v.facts.some(f=>f.keep&&!factFields.some(([key])=>key===f.key)))return '还有原通知没说的消息。把多加的礼物或报名删掉。';if(factFields.some(([key])=>!v.facts.some(f=>f.key===key&&f.keep)))return '时间、地点和要带的东西都要保留。';}
 if(m.kind==='invite'&&factFields.some(([key])=>!v.body.includes(v.context[key])))return '邀请还没有写全时间、地点和要带的东西。';
 if(m.kind==='invite'&&m.checked.length!==3)return '对照通知读一遍，把核对过的三项勾上。';
 return '';
}
export function textSource(v){return v?.source==='sample'?'课堂预置样例':v?.source==='sample-edited'?'课堂样例 · 我做了修改':v?.source==='local-template'?'本地邀请模板 · 按我的选项排版':v?.source==='external'?'从其他工具带入 · 未核验来源':v?.source==='manual'?'自己写的文字':'来源待确认';}
