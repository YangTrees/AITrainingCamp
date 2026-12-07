import {access} from 'node:fs/promises';
import {localEnvironment} from '../server/local-runtime.mjs';
import {serverSettings} from '../server/standalone-access.mjs';
if(Number(process.versions.node.split('.')[0])<24)throw Error('需要 Node.js 24 LTS。');
const env=await localEnvironment();env.NODE_ENV='production';const settings=serverSettings(env);
for(const name of ['../dist/index.html','../dist/next-course-data.js','../node_modules/undici/package.json'])await access(new URL(name,import.meta.url));
console.log('课程文件、Node版本、域名和访问口令配置检查通过。');
console.log('百炼密钥：'+(env.DASHSCOPE_API_KEY?'已填写（本检查不会调用付费接口）':'尚未填写，请编辑 .env 中 DASHSCOPE_API_KEY'));
console.log('课程地址：'+settings.origin+settings.basePath+'/');
