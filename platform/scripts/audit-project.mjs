// Read-only project inventory. No API generation, draft mutation or paid calls.
import {readFile,readdir,mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {nextLessons} from '../dist/next-course-data.js';
import {renderNextLesson} from '../dist/next-course-view.js';
import {capabilitiesFor} from '../server/bailian-policy.mjs';
const root=fileURLToPath(new URL('../',import.meta.url)),dist=path.join(root,'dist');
const files=new Set();async function walk(dir,relative=''){for(const x of await readdir(dir,{withFileTypes:true})){if(!relative&&(x.name.startsWith('.')||['server','client'].includes(x.name)))continue;const key=path.posix.join(relative,x.name);if(x.isDirectory())await walk(path.join(dir,x.name),key);else files.add(key);}}
await walk(dist);
const errors=[],checked=new Set(),htmlRefs=new Set();
function checkRef(ref,base='index.html'){
 if(!ref||/^(data:|blob:|https?:|#|about:)/.test(ref))return;
 let value;try{value=decodeURIComponent(ref.split(/[?#]/)[0].replaceAll('&amp;','&'));}catch{errors.push({type:'invalid-reference',ref});return;}
 const target=path.posix.normalize(value.startsWith('/')?value.slice(1):path.posix.join(path.posix.dirname(base),value));
 htmlRefs.add(target);if(!files.has(target))errors.push({type:'missing-or-wrong-case',ref,base,target});
}
function inspectHTML(html){for(const match of html.matchAll(/(?:src|poster|href)="([^"]+)"/g))checkRef(match[1]);}
async function moduleGraph(file){if(checked.has(file))return;checked.add(file);if(!files.has(file)){errors.push({type:'missing-module',file});return;}const text=await readFile(path.join(dist,file),'utf8');
 for(const line of text.split(/\r?\n/)){if(!/^\s*(?:import|export)\b/.test(line))continue;for(const match of line.matchAll(/(?:from\s*|import\s*)['"](\.[^'"]+)['"]/g)){const target=path.posix.normalize(path.posix.join(path.posix.dirname(file),match[1]));await moduleGraph(target);}}
}
inspectHTML(await readFile(path.join(dist,'index.html'),'utf8'));await moduleGraph('app.js');
const rows=[];for(const lesson of nextLessons){let pages=0;for(let phase=-1;phase<=4;phase++){try{const html=renderNextLesson(lesson,phase);inspectHTML(html);pages++;}catch(error){errors.push({type:'render',lesson:lesson.id,phase,error:error.message});}}
 rows.push({number:lesson.globalNumber,id:lesson.id,title:lesson.title,task:lesson.outcome,practiceType:lesson.practiceType,pages,goals:lesson.goals.length,prompt:!!lesson.prompt,aiCapabilities:capabilitiesFor(lesson)});
}
for(const file of files){if(!file.endsWith('.css'))continue;const text=await readFile(path.join(dist,file),'utf8');for(const match of text.matchAll(/url\(\s*['"]?([^'"\)]+)['"]?\s*\)/g))checkRef(match[1].trim(),file);}
const uniqueErrors=[...new Map(errors.map(x=>[JSON.stringify(x),x])).values()],report={checkedAt:new Date().toISOString(),courseCount:rows.length,renderedPages:rows.reduce((n,x)=>n+x.pages,0),moduleCount:checked.size,publicFiles:files.size,resourceReferences:htmlRefs.size,errors:uniqueErrors,courses:rows,limits:['页面结构和路径检查不等于每课均做过学生体验或模型效果评测。']};
const output=process.argv[2]||path.join(root,'../output/项目全量审核/structure-audit.json');await mkdir(path.dirname(output),{recursive:true});await writeFile(output,JSON.stringify(report,null,2));console.log(JSON.stringify({output,courseCount:rows.length,renderedPages:report.renderedPages,moduleCount:checked.size,errors:uniqueErrors}));if(uniqueErrors.length)process.exitCode=1;
