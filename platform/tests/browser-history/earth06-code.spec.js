import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {selectorSource} from '../../dist/selector-program.js';

test('第六课默认是编程工作台，名单、提示和次数能改、运行、保存与导出',async({page})=>{
 await page.goto('/#lesson/low-05/m/3');await expect(page.locator('h1')).toContainText('简单编程');await expect(page.locator('.selector-task-grid article')).toHaveCount(3);await expect(page.locator('.code-preview')).toHaveAttribute('data-ready','true');const source=page.locator('[data-code-source]');await expect(source).toHaveValue(selectorSource);
 const edited=selectorSource.replace('["跳绳", "羽毛球", "伸展", "拍球"]','["读书", "画画", "散步", "搭积木"]').replace('这次选中：','今天我想：').replace('// 任务3：在这里加 let count = 0;','let count = 0;').replace('// 任务3：在这里加 count += 1; 和显示次数的代码。','count += 1;\ndocument.getElementById("counter").textContent = "已抽选 " + count + " 次";');
 await source.fill(edited);await page.locator('[data-code-run]').click();await expect(page.locator('.code-preview')).toHaveAttribute('data-ready','true');let frame=page.frameLocator('.code-preview');await expect(frame.locator('#list')).toContainText('搭积木');await frame.locator('body').evaluate(()=>Math.random=()=>0.999);for(let i=1;i<=3;i++){await frame.getByRole('button',{name:'帮我选一个'}).click();await expect(frame.locator('#counter')).toHaveText('已抽选 '+i+' 次');await expect(frame.locator('#result')).toHaveText('今天我想：搭积木');}
 await page.locator('[name=observation]').fill('我换了四个活动、提示文字，并加了计数；三次显示1、2、3。');await page.locator('[data-version]').click();await page.reload();await expect(source).toHaveValue(edited);await expect(page.locator('[data-restore="0"]')).toBeVisible();
 const dl=page.waitForEvent('download');await page.locator('[data-code-export]').click();const file=await dl,html=await readFile(await file.path(),'utf8');expect(html).toBe(edited);const result=await page.context().newPage();await result.setContent(html);await result.getByRole('button',{name:'帮我选一个'}).click();await expect(result.locator('#counter')).toHaveText('已抽选 1 次');await result.close();
 await page.locator('[data-selector-attach]').click();await expect(page.locator('[data-selector-file-status]')).toContainText('源文件已收进');await page.goto('/#lesson/low-05/m/5');await expect(page.locator('#draft-files')).toContainText('我的课间活动选择器.html');
});

test('第四项故障讲解与运行结果一致，原版覆盖四个位置，空名单和语法错误有反馈',async({page})=>{
 await page.goto('/#lesson/low-05/m/2');await page.locator('[data-demo-step="1"]').click();await expect(page.locator('[data-demo-panel]')).toContainText('activities.length - 1');await page.getByText('对照：漏选第四项的故障程序',{exact:true}).click();const bad=page.frameLocator('iframe[title="漏选故障演示"]');await bad.locator('body').evaluate(()=>Math.random=()=>0.999);await bad.getByRole('button',{name:'帮我选一个'}).click();await expect(bad.locator('#result')).toHaveText('这次选中：伸展');
 const fixed=page.frameLocator('iframe[title="课堂活动选择器演示"]');await fixed.locator('body').evaluate(()=>Math.random=()=>0.999);await fixed.getByRole('button',{name:'帮我选一个'}).click();await expect(fixed.locator('#result')).toHaveText('这次选中：拍球');
 await page.goto('/#lesson/low-05/m/3');const source=page.locator('[data-code-source]');let frame=page.frameLocator('.code-preview');await expect(page.locator('.code-preview')).toHaveAttribute('data-ready','true');for(const [i,item]of ['跳绳','羽毛球','伸展','拍球'].entries()){await frame.locator('body').evaluate((_,n)=>{window.testRandom=n;Math.random=()=>window.testRandom;},i/4+0.01);await frame.getByRole('button',{name:'帮我选一个'}).click();await expect(frame.locator('#result'),await page.locator('[data-code-status]').textContent()).toHaveText('这次选中：'+item);}
 await source.fill(selectorSource.replace('["跳绳", "羽毛球", "伸展", "拍球"]','[]'));await page.locator('[data-code-run]').click();await expect(page.locator('.code-preview')).toHaveAttribute('data-ready','true');await frame.getByRole('button',{name:'帮我选一个'}).click();await expect(frame.locator('#result')).toContainText('先填入活动');
 await source.fill(selectorSource.replace('const activities =','const activities = ='));await page.locator('[data-code-run]').click();await expect(page.locator('[data-code-status]')).toContainText('代码出错');await page.locator('[data-code-reset]').click();await expect(source).toHaveValue(selectorSource);
});

test('旧活动选项与自定义提示保留，新代码草稿刷新保留，三个屏宽无溢出',async({page})=>{
 await page.goto('/');await page.evaluate(()=>localStorage.setItem('xingya-camp-v1',JSON.stringify({schemaVersion:1,drafts:{'low-05':{prompt:'保留我自己写的要求',workspaces:{spinner:{options:'读书\n散步\n画画\n跳绳'}}}},progress:{},artifacts:[]})));
 await page.goto('/#lesson/low-05/m/3');await expect(page.locator('[data-code-source]')).toHaveValue(/读书.*散步.*画画.*跳绳/);await expect(page.locator('#prompt')).toHaveValue('保留我自己写的要求');await page.locator('[data-code-source]').fill((await page.locator('[data-code-source]').inputValue()).replace('准备好就点按钮','来试试我的程序'));await page.reload();await expect(page.locator('[data-code-source]')).toHaveValue(/来试试我的程序/);
 for(const width of [390,768,1440]){await page.setViewportSize({width,height:900});for(let i=0;i<6;i++){await page.goto('/#lesson/low-05/m/'+i);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);}}
});
