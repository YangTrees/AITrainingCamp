import {openSupportAfterNavigation} from './open-support.js';
test.beforeEach(({page})=>openSupportAfterNavigation(page));
import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
test('两节编程课无需点运行就展示已绘制的程序，能直接开始试玩并运行修改',async({page})=>{
 for(const id of ['high-01','high-05']){
  await page.goto(`/#lesson/${id}/m/3`);
  await expect(page.locator('.code-preview')).toHaveAttribute('data-ready','true');
  const frame=page.frameLocator('.code-preview');
  await expect(frame.locator('#board')).toBeVisible();
  expect(await frame.locator('#board').evaluate((canvas,id)=>{const[x,y]=id==='high-01'?[93,153]:[7,7];return canvas.getContext('2d').getImageData(x,y,1,1).data[3];},id)).toBe(255);
  await frame.getByRole('button',{name:'开始 / 重新开始'}).press('Enter');
  await expect(frame.locator('#info')).toContainText(id==='high-01'?'得分 0':'星 0/5');
  const source=page.locator('[data-code-source]'),value=await source.inputValue();
  await source.fill(value.replace(id==='high-01'?'STEP_MS = 300':'remaining=60;',id==='high-01'?'STEP_MS = 700':'remaining=90;'));
  await expect(page.locator('[data-code-status]')).toContainText('代码已修改');
  await page.locator('[data-code-run]').press('Enter');await expect(page.locator('.code-preview')).toHaveAttribute('data-ready','true');
  await frame.getByRole('button',{name:'开始 / 重新开始'}).press('Enter');
  await expect(frame.locator('#info')).toContainText(id==='high-01'?'700 毫秒':'90秒');
  await page.locator('[data-code-reset]').press('Enter');await expect(page.locator('.code-preview')).toHaveAttribute('data-ready','true');
  await expect(source).toHaveValue(id==='high-01'?/STEP_MS = 300/:/remaining=60;/);
 }
});
test('地球七课顺序、小诗终稿带入七页纪念册、无棋盘及旧稿兼容',async({page})=>{
 await page.goto('/#courses');await expect(page.locator('.lesson-card')).toHaveCount(7);await expect(page.locator('.lesson-card').first()).toContainText('和AI写校园小诗');await expect(page.locator('.lesson-card').last()).toContainText('学习纪念册');await expect(page.locator('.space-progress')).toContainText('/ 7 课');
 await page.goto('/#lesson/low-00/m/2');await expect(page.locator('[data-demo-step]')).toHaveCount(5);await page.locator('[data-demo-step="3"]').click();await expect(page.locator('[data-demo-panel]')).toContainText('改成四行');
 await page.goto('/#lesson/low-00/m/3');await expect(page.locator('[data-template-image]')).toHaveCount(0);await page.locator('.template-cell-editor').nth(2).locator('summary').click();await page.locator('[data-template-text="0-2"]').fill('小树招招手\n书包跟我走\n铃声唱起来\n我向学校跑');await page.reload();await expect(page.locator('.template-preview')).toContainText('小树招招手');
 await page.goto('/#lesson/low-06/m/3');await expect(page.locator('main')).not.toContainText('五子棋');await expect(page.locator('[data-template-page]')).toHaveCount(7);await page.locator('[data-template-page="1"]').click();await expect(page.locator('[data-template-text="1-0"]')).toHaveValue(/小树招招手/);await expect(page.locator('[data-template-image]')).toHaveCount(0);
 const download=page.waitForEvent('download');await page.locator('[data-template-export="html"]').click();const html=await readFile(await(await download).path(),'utf8');expect((html.match(/class="paper /g)||[]).length).toBe(7);expect(html).not.toContain('data-gomoku');expect(html).toContain('小树招招手');
 await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('xingya-camp-v1'));s.drafts['low-06'].templateDesign={version:1,page:5,titles:['旧页'],text:{'0-0':'旧稿'},images:{},sources:{}};localStorage.setItem('xingya-camp-v1',JSON.stringify(s));});await page.reload();await expect(page.locator('[data-template-title]')).toHaveValue('我的AI学习纪念册');
 const old={type:'xingya-editable-work',version:1,lessonId:'low-06',model:{version:1,titles:['旧稿']},images:{}};await page.locator('[data-template-import]').setInputFiles({name:'旧备份.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(old))});await expect(page.locator('[data-template-status]')).toContainText('旧版模板');
 await page.setViewportSize({width:390,height:844});for(const id of ['low-00','low-06'])for(let i=0;i<6;i++){await page.goto(`/#lesson/${id}/m/${i}`);await expect(page.locator('h1')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);}
});
test('修改并运行贪吃蛇源代码、吃食物、重开不加速、版本恢复、错误提示和导出',async({page})=>{
 await page.goto('/#lesson/high-01/m/3/code');const source=page.locator('[data-code-source]');const original=await source.inputValue();expect(original).toContain('const STEP_MS = 300;');await source.fill(original.replace('const STEP_MS = 300;','const STEP_MS = 700;'));await page.locator('[data-version]').click();await page.locator('[data-code-run]').press('Enter');await expect(page.locator('.code-preview')).toHaveAttribute('data-ready','true');const frame=page.frameLocator('.code-preview');await frame.getByRole('button',{name:'开始 / 重新开始'}).press('Enter');await expect(frame.locator('#info')).toContainText('700 毫秒');await expect(frame.locator('#info')).toContainText('得分 1');
 for(let i=0;i<3;i++)await frame.getByRole('button',{name:'开始 / 重新开始'}).press('Enter');await expect(frame.locator('#info')).toContainText('得分 0');await frame.locator('body').evaluate(()=>{const real=window.setInterval;window.setInterval=(fn,ms)=>real(fn,ms/10);});await frame.getByRole('button',{name:'开始 / 重新开始'}).press('Enter');await expect(frame.locator('#info')).toContainText('得分 1');await expect(frame.locator('#info')).toContainText('碰到了');
 await source.fill(original.replace('const STEP_MS = 300;','const STEP_MS = ;'));await page.locator('[data-code-run]').press('Enter');await expect(page.locator('[data-code-status]')).toContainText('代码出错');await page.locator('[data-restore="0"]').click();await expect(source).toHaveValue(/STEP_MS = 700/);await page.reload();await expect(source).toHaveValue(/STEP_MS = 700/);
 const download=page.waitForEvent('download');await page.locator('[data-code-export]').click();const html=await readFile(await(await download).path(),'utf8');expect(html).toContain('STEP_MS = 700');const result=await page.context().newPage();await result.setContent(html);await result.getByRole('button',{name:'开始 / 重新开始'}).press('Enter');await expect(result.locator('#info')).toContainText('700 毫秒');await result.close();
 await page.setViewportSize({width:390,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await expect(source).toBeVisible();
});
test('闯关代码接入90秒模式，输赢停止移动计时及重开重置',async({page})=>{
 await page.goto('/#lesson/high-05/m/3/code');const source=page.locator('[data-code-source]');await source.fill((await source.inputValue()).replace('remaining=60;','remaining=Number(document.getElementById(\'mode\').value);'));await page.locator('[data-code-run]').press('Enter');await expect(page.locator('.code-preview')).toHaveAttribute('data-ready','true');const frame=page.frameLocator('.code-preview');await frame.locator('body').evaluate(()=>{const real=window.setInterval;window.setInterval=(fn,ms)=>real(fn,ms/50);});await frame.locator('#mode').selectOption('90');await frame.getByRole('button',{name:'开始 / 重新开始'}).press('Enter');await expect(frame.locator('#info')).toContainText('90秒');for(let i=0;i<2;i++)await frame.getByRole('button',{name:'向右',exact:true}).click();await expect(frame.locator('#info')).toContainText('星 1/5');await expect(frame.locator('#info')).toContainText('游戏结束');const ended=await frame.locator('#info').textContent();await frame.getByRole('button',{name:'向右',exact:true}).click();await expect(frame.locator('#info')).toHaveText(ended);await frame.getByRole('button',{name:'开始 / 重新开始'}).press('Enter');await expect(frame.locator('#info')).toContainText('星 0/5 · 心 3 · 90秒');
});
