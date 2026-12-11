import {cp,mkdir,readdir,readFile,writeFile,access} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {writeZip} from './zip-writer.mjs';
const root=fileURLToPath(new URL('../',import.meta.url)),run=promisify(execFile);
const stamp=process.argv[2]||new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).replaceAll('-','');
if(!/^\d{8}(?:-[a-zA-Z0-9]+)?$/.test(stamp))throw Error('使用 YYYYMMDD 或 YYYYMMDD-版本号 作为包名。');
const output=path.resolve(root,'../releases','baota-'+stamp),folder='tuantuan-diandian-aigc',stage=path.join(output,folder);
try{await access(output);throw Error('输出目录已存在，请使用新的版本后缀，不会覆盖已有包。');}catch(error){if(error.code!=='ENOENT')throw error;}
await mkdir(stage,{recursive:true});
const pkg={name:'tuantuan-diandian-aigc-baota',version:'1.0.0',private:true,type:'module',description:'团团点点AIGC训练营宝塔独立部署版',engines:{node:'>=24.12.0 <25'},scripts:{start:'node server/baota.mjs',check:'node deploy/check.mjs'},dependencies:{undici:'7.24.8'}};
const originalLock=JSON.parse(await readFile(path.join(root,'package-lock.json'),'utf8'));
const dependency=originalLock.packages['node_modules/undici'];
if(!dependency||dependency.version!==pkg.dependencies.undici||dependency.dependencies&&Object.keys(dependency.dependencies).length)throw Error('请确认生产依赖的完整性后再打包。');
await writeFile(path.join(stage,'package.json'),JSON.stringify(pkg,null,2)+'\n');
await writeFile(path.join(stage,'package-lock.json'),JSON.stringify({name:pkg.name,version:pkg.version,lockfileVersion:3,requires:true,packages:{'':{name:pkg.name,version:pkg.version,dependencies:pkg.dependencies,engines:pkg.engines},'node_modules/undici':dependency}},null,2)+'\n');
for(const item of ['server','deploy','account-admin'])await cp(path.join(root,item),path.join(stage,item),{recursive:true});
await cp(path.join(root,'deploy/baota.env.example'),path.join(stage,'.env.example'));
await cp(path.join(root,'deploy/宝塔部署说明.md'),path.join(stage,'宝塔部署说明.md'));
await cp(path.join(root,'node_modules/undici'),path.join(stage,'node_modules/undici'),{recursive:true});
await mkdir(path.join(stage,'dist'));
for(const entry of await readdir(path.join(root,'dist'),{withFileTypes:true})){
 if(entry.name.startsWith('.')||['client','server'].includes(entry.name))continue;
 await cp(path.join(root,'dist',entry.name),path.join(stage,'dist',entry.name),{recursive:true});
}
const deploymentTemplate=await readFile(path.join(root,'deploy/baota.env.example'),'utf8'),deploymentUrl=deploymentTemplate.match(/^APP_ORIGIN=(.+)$/m)[1]+(deploymentTemplate.match(/^APP_BASE_PATH=(.*)$/m)?.[1]||'')+'/';
await writeFile(path.join(stage,'release.json'),JSON.stringify({title:'团团点点AIGC训练营',packageDate:stamp,courseCount:32,target:'宝塔面板 Node.js',deploymentUrl,requiredNode:'24 LTS',containsApiKey:false,containsStudentData:false},null,2)+'\n');
const secrets=[];
for(const file of ['.env','.env.local']){
 try{for(const line of (await readFile(path.join(root,file),'utf8')).split(/\r?\n/)){const m=line.match(/^(DASHSCOPE_API_KEY|APP_ACCESS_PASSWORD|APP_SESSION_SECRET)\s*=\s*['"]?([^'"\s]+)['"]?\s*$/);if(m?.[2]?.length>=16)secrets.push(Buffer.from(m[2]));}}catch(error){if(error.code!=='ENOENT')throw error;}
}
let files=0;
async function inspect(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isSymbolicLink())throw Error('部署包不得包含符号链接');if(['.git','.env','.env.local','.bailian-runtime','.account-data','ai.sqlite'].includes(entry.name))throw Error('部署包出现私有文件');if(entry.isDirectory())await inspect(file);else{files++;const content=await readFile(file);if(secrets.some(secret=>content.includes(secret)))throw Error('部署包发现本地密钥，已停止打包');}}}
await inspect(stage);
const tar=process.platform==='win32'?'tar.exe':'tar',zip=path.join(output,'tuantuan-aigc-baota-'+stamp+'.zip'),tgz=path.join(output,'tuantuan-aigc-baota-'+stamp+'.tar.gz');
// Real PKZIP: Windows bsdtar's -a writes a TAR despite the .zip extension.
await writeZip(zip,folder,output);
// Windows bsdtar treats "D:\..." as a remote host; keep tar paths relative to cwd.
await run(tar,['-czf',path.basename(tgz),folder],{cwd:output,maxBuffer:2*1024*1024});
const checksums=[];for(const file of [zip,tgz])checksums.push(createHash('sha256').update(await readFile(file)).digest('hex')+'  '+path.basename(file));
await writeFile(path.join(output,'SHA256SUMS.txt'),checksums.join('\n')+'\n');
await cp(path.join(root,'deploy/宝塔部署说明.md'),path.join(output,'宝塔部署说明.md'));
console.log(JSON.stringify({output,zip,tarGz:tgz,files,secretScan:'passed',studentDataIncluded:false},null,2));
