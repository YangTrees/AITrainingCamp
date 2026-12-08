import {access,cp,mkdir,readdir,readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {writeZip} from './zip-writer.mjs';
const run=promisify(execFile),root=fileURLToPath(new URL('../',import.meta.url));
const stamp=process.argv[2]||new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).replaceAll('-','');
if(!/^\d{8}(?:-[a-zA-Z0-9]+)?$/.test(stamp))throw Error('使用 YYYYMMDD 或 YYYYMMDD-版本号作为包名');
const output=path.resolve(root,'../releases','static-'+stamp),stage=path.join(output,'AITrainingCamp');
try{await access(output);throw Error('输出目录已存在，请使用新的版本号，不会覆盖已有包');}catch(error){if(error.code!=='ENOENT')throw error;}
await mkdir(stage,{recursive:true});
for(const entry of await readdir(path.join(root,'dist'),{withFileTypes:true})){
 if(entry.name.startsWith('.')||['client','server'].includes(entry.name))continue;
 await cp(path.join(root,'dist',entry.name),path.join(stage,entry.name),{recursive:true});
}
const indexFile=path.join(stage,'index.html');
await writeFile(indexFile,(await readFile(indexFile,'utf8')).replace('<head>','<head>\n  <meta name="camp-deployment" content="static">'));
for(const file of ['next-course-data.js','next-course-manifest.json']){
 const target=path.join(stage,file);await writeFile(target,(await readFile(target,'utf8')).replaceAll('百炼创作 · 课堂练习','课堂体验'));
}
const replacements=[
 ['在上方AI创作区，可以请AI根据这些真实书目给出推荐理由。','可以把这些书目交给你选用的AI工具，再核对推荐理由。'],
 ['看图和AI整理可在上方创作区完成','看图和文字整理可在自己选用的AI工具中完成'],
 ['也可到实践页用百炼生成配音','也可带入自己制作的配音'],
 ['自由创作请使用上方的AI创作区。','可以在其他AI工具中创作，再带回本课。'],
 ['先核对资料原句，再到上方请AI整理回答。','先核对资料原句，再用自己的话整理回答。'],
 ['在AI创作区选“把录音变成文字”，上传录音，取得识别稿。','在选用的AI工具中上传录音，取得识别稿；也可以用课堂稿件练习校对。'],
 ['把校对后的稿子放进AI创作区，选“把稿子读出来”。先试听，再选“用这一版”。','用设备朗读试听，或带入已做好的配音文件，听一听是否清楚。'],
 ['也可以在AI创作区，请AI根据资料组织回答，再核对出处。','也可以在自己选用的AI工具中整理回答，再核对出处。'],
 ['在AI创作区选好当前镜头，放入参考图，写清一个动作，再生成视频。','可在自己的视频工具中使用参考图生成镜头，也可载入课堂预制镜头练习。']
];
for(const file of ['next-course-view.js','next-guides.js']){const target=path.join(stage,file);let text=await readFile(target,'utf8');for(const [from,to]of replacements)text=text.replaceAll(from,to);await writeFile(target,text);}
await writeFile(path.join(stage,'deployment-info.json'),JSON.stringify({title:'团团点点AIGC训练营',mode:'static-classroom',courseCount:32,onlineGeneration:false,deploymentUrl:'https://www.yanglinyanda.xyz/AITrainingCamp/',containsApiKey:false,containsStudentData:false},null,2)+'\n');
const secrets=[];for(const file of ['.env','.env.local']){try{for(const line of (await readFile(path.join(root,file),'utf8')).split(/\r?\n/)){const match=line.match(/^(DASHSCOPE_API_KEY|APP_ACCESS_PASSWORD|APP_SESSION_SECRET)\s*=\s*['"]?([^'"\s]+)['"]?\s*$/);if(match?.[2]?.length>=16)secrets.push(Buffer.from(match[2]));}}catch(error){if(error.code!=='ENOENT')throw error;}}
let files=0;async function inspect(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isSymbolicLink())throw Error('静态包不得包含符号链接');if(['.git','.env','.env.local','.bailian-runtime','node_modules','server','ai.sqlite'].includes(entry.name))throw Error('静态包出现私有或服务端文件');if(entry.isDirectory())await inspect(file);else{files++;const content=await readFile(file);if(secrets.some(secret=>content.includes(secret)))throw Error('发现密钥，已停止打包');}}}
await inspect(stage);
await cp(path.join(root,'deploy/静态部署说明.md'),path.join(stage,'静态部署说明.md'));
await cp(path.join(root,'deploy/静态部署说明.md'),path.join(output,'静态部署说明.md'));
const tar=process.platform==='win32'?'tar.exe':'tar',zip=path.join(output,'AITrainingCamp-static-'+stamp+'.zip'),tgz=path.join(output,'AITrainingCamp-static-'+stamp+'.tar.gz');
// Real PKZIP: Windows bsdtar's -a writes a TAR despite the .zip extension.
await writeZip(zip,'AITrainingCamp',output);
// Windows bsdtar treats "D:\..." as a remote host; keep tar paths relative to cwd.
await run(tar,['-czf',path.basename(tgz),'AITrainingCamp'],{cwd:output,maxBuffer:2*1024*1024});
const hashes=[];for(const f of [zip,tgz])hashes.push(createHash('sha256').update(await readFile(f)).digest('hex')+'  '+path.basename(f));await writeFile(path.join(output,'SHA256SUMS.txt'),hashes.join('\n')+'\n');
console.log(JSON.stringify({zip,tarGz:tgz,files,mode:'static-classroom',onlineGeneration:false,secretScan:'passed'},null,2));
