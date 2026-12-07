import {cp,mkdir,readdir,rm,readFile,writeFile} from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const run=promisify(execFile),root=fileURLToPath(new URL('../',import.meta.url)),hosting=path.join(root,'hosting'),dist=path.join(root,'dist');
// Keep the existing buildless files as the editable source. Vinext supplies the
// supported Worker runtime, and the same static course files become its assets.
await run(process.execPath,[path.join(hosting,'scripts/run-framework.mjs'),'build'],{cwd:hosting,env:process.env,maxBuffer:20*1024*1024}).then(r=>process.stdout.write(r.stdout));
for(const name of ['server','client','.openai']){const target=path.resolve(dist,name);if(path.dirname(target)!==path.resolve(dist)||!['server','client','.openai'].includes(path.basename(target)))throw Error('Unsafe build path');await rm(target,{recursive:true,force:true});await mkdir(target,{recursive:true});}
await cp(path.join(hosting,'dist/server'),path.join(dist,'server'),{recursive:true});
await cp(path.join(hosting,'dist/client'),path.join(dist,'client'),{recursive:true});
for(const entry of await readdir(dist,{withFileTypes:true})){if(['server','client','.openai'].includes(entry.name)||entry.name.startsWith('.'))continue;await cp(path.join(dist,entry.name),path.join(dist,'client',entry.name),{recursive:true});}
const manifest=JSON.parse(await readFile(path.join(root,'.openai/hosting.json'),'utf8'));
await writeFile(path.join(dist,'.openai/hosting.json'),JSON.stringify(manifest,null,2)+'\n');
await cp(path.join(hosting,'drizzle'),path.join(root,'drizzle'),{recursive:true});
console.log('课程静态素材、百炼服务端及数据库迁移已构建。');
