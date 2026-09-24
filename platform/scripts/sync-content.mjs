import {readFile,writeFile} from 'node:fs/promises';
import {lessons,tracks,workspaceNames} from '../dist/course-data.js';
const notes={};
for(const [track,file] of [['low','01-小低班-6节完整详细教案.md'],['high','02-小高班-6节完整详细教案.md']]){
 const text=await readFile(new URL(`../../课程设计/${file}`,import.meta.url),'utf8');
 const sections=text.split(/(?=^## [低高]\d{2}｜)/m).slice(1);
 if(sections.length!==6)throw new Error(`Expected 6 lessons for ${track}`);
 sections.forEach((section,i)=>notes[`${track}-0${i+1}`]=section.trim());
}
await writeFile(new URL('../dist/teacher-notes.json',import.meta.url),JSON.stringify(notes,null,2));
await writeFile(new URL('../dist/course-manifest.json',import.meta.url),JSON.stringify({schemaVersion:1,contentVersion:'3.0.0',mode:'experience',tracks,workspaceNames,lessons},null,2));
console.log('Synced 12 lesson plans and course manifest.');
