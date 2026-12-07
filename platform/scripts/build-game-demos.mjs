import {mkdir,writeFile} from 'node:fs/promises';
import {lessonById} from '../dist/course-data.js';
import {initialEarth} from '../dist/earth-classroom-model.js';
import {earthGameDocument} from '../dist/earth-game-document.js';
const l=lessonById('earth-16'),{model}=initialEarth(l);model.title='团团的森林保卫战';
await mkdir(new URL('../dist/games/',import.meta.url),{recursive:true});
await writeFile(new URL('../dist/games/forest-defense.html',import.meta.url),await earthGameDocument(l,model));
for(const [id,name]of [['earth-14','space-snake'],['earth-15','stargate-maze']]){const lesson=lessonById(id),{model}=initialEarth(lesson);await writeFile(new URL('../dist/games/'+name+'.html',import.meta.url),await earthGameDocument(lesson,model));}
const {annualProgramSource}=await import('../dist/annual-programs.js');
for(const n of [17,18,19,20]){const lesson=lessonById('mars-'+n);await writeFile(new URL('../dist/games/forest-'+n+'.html',import.meta.url),annualProgramSource(lesson.programMode,{title:lesson.outcome}));}
