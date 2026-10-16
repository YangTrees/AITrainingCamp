import {readFile,writeFile} from 'node:fs/promises';
const root='D:/AI/AITrainingCamp/platform/';
const edit=async(name,fn)=>{const p=root+name;await writeFile(p,fn(await readFile(p,'utf8')));};
await edit('dist/work-template.js',s=>{
 s="import {portableSelector} from './portable-selector.js';\n"+s;
 s=s.replace(/ 'low-02':\{[^\n]+/," 'low-02':{schema:2,name:'图文古诗卡',pages:['古诗卡'],titles:['静夜思 · 李白'],cells:[['主图与画面说明']],texts:[[poem.join('\\n')+'\\n我的画面说明：']],columns:1,textLimit:300},");
 s=s.replace(/ 'low-04':\{[^\n]+/," 'low-04':{schema:2,name:'双面春游折页',pages:['正面路线','背面欢迎词'],titles:['星芽城春游路线','欢迎一起春游'],cells:[['出发','参观与休息','返回'],['我选的欢迎词']],texts:[['09:00 广场出发\\n09:00–09:10 步行到博物馆','09:10–09:50 博物馆\\n09:50–10:00 步行到花园\\n10:00–10:30 花园\\n10:30–10:40 休息','10:40–10:50 返回广场\\n11:00前结束'],['七字对联示例：\\n春风送暖花千树\\n细雨滋苗绿满园\\n也可改成快乐学习藏头诗。']],columns:3,pageColumns:[3,1],textLimit:300},");
 s=s.replace(/ 'low-05':\{[^\n]+/," 'low-05':{name:'课间活动选择器',pages:['选择器'],titles:['我的课间活动选择器'],cells:[['活动与规则']],texts:[['四项活动；每次抽一项，抽完放回；转盘与文字结果一致。']],columns:1},");
 s=s.replace("Object.assign(templateSpecs,advancedTemplates);","Object.assign(templateSpecs,advancedTemplates);\ntemplateSpecs['high-03']={schema:2,name:'创作助手设定与任务记录',pages:['助手配置'],titles:['芽芽创作助手'],cells:[['任务与读者','工作步骤','确认点与工具','实际输出']],texts:[['主题：保护小河\\n读者：小学生','确认主题→四页提纲→旁白与插图要求→三天计划','每一步等我确认；图片和消息未接入。','目前得到的是课堂模板草稿，图片仍未生成。']],columns:2,textOnly:true,textLimit:300};");
 s=s.replace("const s=templateSpecs[id],fold=id==='low-04';", "const s=templateSpecs[id],fold=id==='low-04',cols=s.pageColumns?.[p]||s.columns;").replaceAll('repeat(${s.columns},minmax(0,1fr))','repeat(${cols},minmax(0,1fr))');
 s=s.replace("portableGames(id,m)","portableSelector(m)");
 s=s.replace("const columns=s.columns,cellW=", "const columns=s.pageColumns?.[p]||s.columns,cellW=");
 // This course has one main selector; snake controls belong to the optional game workspace.
 const start=s.indexOf("${l.id==='low-05'?`<label class=\"field\"><span>四项活动");
 const end=s.indexOf("`:''}",start);
 if(start<0||end<0)throw Error('Selector controls not found');
 s=s.slice(0,start)+"${l.id==='low-05'?`<label class=\"field\"><span>四项活动（每行一个）</span><textarea data-template-activities>${e(m.activities.join('\\n'))}</textarea></label><button class=\"btn\" data-template-sync-selector>从当前选择器带入活动</button>`:''}"+s.slice(end+5);
 s=s.replace("root.querySelector('[data-template-color]')", "root.querySelector('[data-template-sync-selector]')?.addEventListener('click',()=>{const value=draftFor('low-05').workspaces?.spinner;const items=value?.options?.split(/\\n+/).map(x=>x.trim()).filter(Boolean)||value?.items;if(!items||items.length!==4||new Set(items).size!==4){status.textContent='先在选择器填四个不同活动，再带入。';return;}m.activities=items;m.text['0-0']='我的活动：'+items.join('、')+'。每次抽一项，抽完放回。';save();paint();preview();});root.querySelector('[data-template-color]')");
 s=s.replace("if(l.id==='low-06'&&data.model?.schema!==2)","if(spec.schema&&data.model?.schema!==spec.schema)").replace('这是旧版纪念册备份，请保留原文件，新版需使用七页纪念册备份','这是旧版模板备份，请保留原文件；新版使用当前课的编辑备份');
 return s;
});
await edit('dist/assistant-labs.js',s=>s.replace("root.querySelector('[data-agent-status]').textContent='任务内容已改动，请重新确认后再继续。';", "root.querySelector('[data-agent-status]').textContent='任务内容已改动，请重新确认后再继续。';root.querySelector('.assistant-stage').innerHTML='<p>任务已改动，重新确认后查看下一步输出。</p>';root.querySelectorAll('.assistant-flow li').forEach(x=>x.classList.remove('done'));").replace("if(/9\\s*\\/\\s*12|九.*十二/.test(text))", "if(/8\\s*\\/\\s*12/.test(text))return '现在两者已经是同分母。请自己比较9和8，说明哪个分数更大。';if(/9\\s*\\/\\s*12|九.*十二/.test(text))"));
console.log('Updated main-product templates and kept optional games separate.');
