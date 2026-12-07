import {randomBytes} from 'node:crypto';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {basePath} from '../server/standalone-access.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
if(Number(process.versions.node.split('.')[0])<24)throw Error('请先安装 Node.js 24 LTS，并设为命令行版本。');
const template=await readFile(path.join(root,'deploy/baota.env.example'),'utf8');
const configuredUrl=template.match(/^APP_ORIGIN=(.+)$/m)[1]+(template.match(/^APP_BASE_PATH=(.*)$/m)?.[1]||'');
let origin;try{origin=new URL(process.argv[2]||configuredUrl);}catch{throw Error('用法：node deploy/setup.mjs https://你的课程地址/AITrainingCamp/');}
if(!['http:','https:'].includes(origin.protocol)||origin.search||origin.hash||origin.username||origin.password)throw Error('课程地址不带参数或账号。');
const mount=basePath(origin.pathname);
const source=template.replace(/^APP_ORIGIN=.*$/m,'APP_ORIGIN='+origin.origin).replace(/^APP_BASE_PATH=.*$/m,'APP_BASE_PATH='+mount).replace(/^APP_ACCESS_PASSWORD=.*$/m,'APP_ACCESS_PASSWORD='+randomBytes(24).toString('base64url')).replace(/^APP_SESSION_SECRET=.*$/m,'APP_SESSION_SECRET='+randomBytes(48).toString('base64url'));
try{await writeFile(path.join(root,'.env'),source,{flag:'wx',mode:0o600});}catch(error){if(error.code==='EEXIST')throw Error('.env 已存在，未覆盖。请直接编辑原文件。');throw error;}
await mkdir(path.join(root,'.bailian-runtime'),{recursive:true,mode:0o700});
console.log('配置已生成。请用宝塔文件编辑器打开项目根目录 .env，填写 DASHSCOPE_API_KEY。');
console.log('课程访问账号为 camp，访问口令见 .env 中 APP_ACCESS_PASSWORD。口令不会写进网页或部署包。');
console.log('随后将 server/baota.mjs 添加为宝塔 Node 项目启动文件，端口 4173。');
