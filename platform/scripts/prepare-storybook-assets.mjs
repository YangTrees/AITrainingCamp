import {readFile,mkdir,writeFile,copyFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import path from 'node:path';
import {createInterface} from 'node:readline';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url);
const sharp=require(process.env.STORYBOOK_SHARP_MODULE||'sharp');
// Input contains generated local paths only. Conversion changes format, never picture content.
let input='';
if(process.argv[2])input=await readFile(process.argv[2],'utf8');
else {const lines=createInterface({input:process.stdin,terminal:false});for await(const line of lines){input=line;break;}lines.close();}
const sources=JSON.parse(input),out=new URL('../dist/assets/brand/exploration-book/',import.meta.url),originals=new URL('../../output/AI原理绘本/原图/',import.meta.url);
await mkdir(out,{recursive:true});await mkdir(originals,{recursive:true});
const manifest={};
for(const [number,file] of Object.entries(sources)){
 const n=Number(number);if(!Number.isInteger(n)||n<1||n>32||!path.isAbsolute(file))throw Error('Invalid generated asset path');
 const name='lesson-'+String(n).padStart(2,'0'),meta=await sharp(file).metadata();
 const dest=new URL(name+'.webp',out);
 await copyFile(file,new URL(name+'.png',originals));
 await sharp(file).webp({quality:88}).toFile(fileURLToPath(dest));
 manifest[n]={src:'./assets/brand/exploration-book/'+name+'.webp',width:meta.width,height:meta.height};
}
const target=new URL('../dist/assets/brand/exploration-book/manifest.json',import.meta.url);
let old={};try{old=JSON.parse(await readFile(target,'utf8'));}catch{}
await writeFile(target,JSON.stringify({...old,...manifest},null,2)+'\n');
console.log(JSON.stringify(manifest));
