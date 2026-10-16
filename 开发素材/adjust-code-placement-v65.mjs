import {readFile,writeFile} from 'node:fs/promises';
const root='D:/AI/AITrainingCamp/platform/';
const edit=async(name,fn)=>{const p=root+name;await writeFile(p,fn(await readFile(p,'utf8')));};
await edit('tests/browser/curriculum-v65.spec.js',s=>s.replaceAll("const frame=page.frameLocator('.code-preview');", "await expect(page.locator('.code-preview')).toHaveAttribute('data-ready','true');const frame=page.frameLocator('.code-preview');").replaceAll("getByRole('button',{name:'开始 / 重新开始'}).click()","getByRole('button',{name:'开始 / 重新开始'}).press('Enter')"));
await edit('dist/earth-lessons.js',s=>{
 const helper=`const codePractice=(l,type)=>\`<details class="resource-note" open><summary>编程练习台</summary><p class="small muted">在源代码页读、改、运行；游戏页可作课堂对照。</p><div class="workshop-tabs">\${l.workspaces.map(w=>\`<button class="pill" data-workspace="\${w}" aria-pressed="\${w===type}">\${workspaceNames[w]}</button>\`).join('')}</div><div id="workshop"></div></details>\`;\n`;
 s=s.replace('export function renderEarthLesson',helper+'export function renderEarthLesson');
 s=s.replace('()=>`${steps(c.make)}<section',"()=>`${steps(c.make)}${l.workspaces[0]==='code'?codePractice(l,type):''}<section");
 s=s.replace('${l.workspaces.length?`<details class="resource-note"', '${l.workspaces.length&&l.workspaces[0]!==\'code\'?`<details class="resource-note"');
 return s;
});
console.log('Put programming practice before reports and made preview loading explicit.');
