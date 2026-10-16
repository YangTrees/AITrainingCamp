import {openSupportAfterNavigation} from './open-support.js';
test.beforeEach(({page})=>openSupportAfterNavigation(page));
import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
const image={name:'我的图.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j7v8AAAAASUVORK5CYII=','base64')};
test('六课模板可编辑，图片及备份恢复，排版成品可保存与独立打开',async({page})=>{
 for(let n=1;n<=6;n++){
  const id=`low-0${n}`;await page.goto(`/#lesson/${id}/m/3`);
  await expect(page.locator('[data-template-title]')).toBeVisible();
  await page.locator('[data-template-title]').fill('我的作品 '+n);await page.locator('[data-template-author]').fill('小芽');
  await page.locator('[data-template-text]').first().fill('这是我自己整理的内容。');
  if(n!==4&&n!==5){await page.locator('[data-template-image]').first().setInputFiles(image);await expect(page.locator('.template-preview img').first()).toBeVisible();}
  await page.reload();await expect(page.locator('[data-template-title]')).toHaveValue('我的作品 '+n);
  const file=page.waitForEvent('download');await page.locator('[data-template-export="project"]').click();const backup=await file;const data=JSON.parse(await readFile(await backup.path(),'utf8'));expect(data.model.titles[0]).toBe('我的作品 '+n);
  if(n!==4&&n!==5)expect(data.images['0-0']).toMatch(/^data:image\/png;base64,/);
  await page.locator('[data-template-title]').fill('后来改的');await page.locator('[data-template-import]').setInputFiles({name:'备份.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))});await expect(page.locator('[data-template-title]')).toHaveValue('我的作品 '+n);
  const download=page.waitForEvent('download');await page.locator('[data-template-export="html"]').click();const output=await download;const html=await readFile(await output.path(),'utf8');expect(html).toContain('我的作品 '+n);expect(html).not.toContain('blob:');expect(html).not.toContain('src="./assets');
  const pngEvent=page.waitForEvent('download');await page.locator('[data-template-export="png"]').click();const png=await pngEvent;await png.saveAs('test-results/editor-output-'+id+'.png');const pngData=await readFile(await png.path());expect(pngData.readUInt32BE(16)).toBe(1200);await page.locator('[data-template-export="attach"]').click();await expect(page.locator('#draft-files')).toContainText('.html');
  const result=await page.context().newPage();const errors=[];result.on('pageerror',error=>errors.push(error.message));await result.setContent(html);await expect(result.locator('.paper')).toHaveCount(n===4?2:n===6?7:1);
  if(n===5){await result.locator('[data-spin]').click();await expect(result.locator('[data-result]')).toContainText('这次选中');await expect(result.locator('[data-snake-start]')).toHaveCount(0);await result.locator('[data-view-choice]').selectOption('text');await result.locator('[data-select]').click();await expect(result.locator('[data-result]')).toContainText('这次选中');}
  if(n===6){expect(html).not.toContain('data-gomoku');await expect(result.locator('.paper').nth(1)).toContainText('小诗');}
  expect(errors).toEqual([]);await result.close();
 }
});
test('地球图片在手机平板与宽屏保留原始比例，不再显示无关节奏提示',async({page})=>{
 for(const width of [390,768,1440,1920]){
  await page.setViewportSize({width,height:900});
  for(const id of ['low-02','low-04','low-05','low-06']){
   await page.goto(`/#lesson/${id}/m/0`);await expect(page.locator('.earth-art img').first()).toBeVisible();
   for(const img of await page.locator('.earth-art img').all()){
    await expect.poll(()=>img.evaluate(i=>i.naturalWidth)).toBeGreaterThan(0);
    const delta=await img.evaluate(i=>{const r=i.getBoundingClientRect();return Math.abs(r.width/r.height-i.naturalWidth/i.naturalHeight);});expect(delta).toBeLessThan(.01);
   }
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
   await expect(page.locator('main')).not.toContainText('跟着你的节奏');await expect(page.locator('main')).not.toContainText('随时可以回来');
  }
 }
 await page.goto('/#courses');for(const img of await page.locator('.earth-cover img').all()){await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate(i=>i.naturalWidth)).toBeGreaterThan(0);const delta=await img.evaluate(i=>{const r=i.getBoundingClientRect();return Math.abs(r.width/r.height-i.naturalWidth/i.naturalHeight);});expect(delta).toBeLessThan(.01);}
});
