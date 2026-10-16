import {readFile,writeFile} from 'node:fs/promises';
const root='D:/AI/AITrainingCamp/platform/';
const edit=async(name,fn)=>{const p=root+name;await writeFile(p,fn(await readFile(p,'utf8')));};
await edit('dist/earth-assets.js',s=>s+"\nObject.assign(earthAssets,{'low-03':'./assets/low-03-clay-kit-v7.png'});\n");
await edit('dist/work-template.js',s=>s.replace("import {earthCuts}","import {earthAssets,earthCuts}").replace("id==='low-06'?'./assets/low-06-scrapbook-kit.png':`./assets/${id}-clay-kit.png`", "id==='low-06'?'./assets/low-06-scrapbook-kit.png':(earthAssets[id]||`./assets/${id}-clay-kit.png`)").replace("'我的课间游戏盒'","'我的课间活动选择器'"));
await edit('dist/curriculum-view.js',s=>s.replace('${e(l.task)}</p></div><div class="curriculum-objectives">','${e(l.teaching.pages[0].body)}</p></div><div class="curriculum-objectives">'));
await edit('dist/magnet-materials.js',s=>s.replace('先回“准备与选择”','先回“准备材料”'));
await edit('tests/rules.test.mjs',s=>s.replace("assert.ok(notes[l.id].length>600)","assert.ok(notes[l.id].includes('标准提示词'));assert.equal(l.teaching.pages.length,6);assert.equal(l.skills.length,3);assert.ok(l.theme);assert.ok(l.outcome)").replace("assert.ok(l.prompt.length>30)","assert.ok(l.prompt.length>30)"));
console.log('Finalized assets, template sample paths and redesigned content checks.');
