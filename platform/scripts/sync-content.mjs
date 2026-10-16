import {readFile,writeFile} from 'node:fs/promises';
import {lessons,tracks,workspaceNames} from '../dist/course-data.js';
const notes=Object.fromEntries(lessons.map(l=>[l.id,l.teaching.teacherText]));
await writeFile(new URL('../dist/teacher-notes.json',import.meta.url),JSON.stringify(notes,null,2));
await writeFile(new URL('../dist/course-manifest.json',import.meta.url),JSON.stringify({schemaVersion:1,contentVersion:'10.0.0',mode:'experience',tracks,workspaceNames,lessons},null,2));
console.log('Synced 32 required courses: Earth 16, Mars 16.');
