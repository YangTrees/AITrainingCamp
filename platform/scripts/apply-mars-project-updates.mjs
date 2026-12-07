import {writeFile} from 'node:fs/promises';
import {aiUseCourses,aiUsePages} from '../dist/ai-use-courses.js';
import {marsProjectUpdates} from './mars-project-updates.mjs';
for(const [n,patch] of Object.entries(marsProjectUpdates))Object.assign(aiUseCourses['mars-'+n],patch);
await writeFile(new URL('../content/annual-curriculum.json',import.meta.url),JSON.stringify(aiUseCourses,null,2));
await writeFile(new URL('../dist/ai-use-courses.js',import.meta.url),`// Generated curriculum; classroom corrections also live in scripts/mars-project-updates.mjs.\nexport const aiUsePages=${JSON.stringify(aiUsePages)};\nexport const aiUseCourses=${JSON.stringify(aiUseCourses,null,2)};\n`);
