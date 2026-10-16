import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
const base='/#lesson/earth-01/m/';

test('第一课从选题到换句、选旧版、保存与重新打开完整连通',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'0');await page.locator('[data-poem-theme="rain"]').click();
 await page.goto(base+'3');await expect(page.locator('[data-poem-theme="rain"]')).toHaveAttribute('aria-pressed','true');
 await page.locator('[data-poem-load]').click();await expect(page.locator('[data-poem-preview]')).toContainText('雨点轻轻敲窗户');
 await page.locator('[data-poem-revision]').fill('第三行改成“水洼映着小雨伞”，其他三行保持原样。');await page.locator('[data-poem-revise]').click();
 await expect(page.locator('.poem-changed')).toHaveText('水洼映着小雨伞');await expect(page.locator('[data-poem-version] option')).toHaveCount(2);
 await page.locator('[data-poem-version]').selectOption({index:0});await expect(page.locator('[data-poem-preview]')).toContainText('水洼映着灰天空');await page.locator('[data-poem-version]').selectOption({index:1});
 await page.locator('[data-poem-revision]').fill('帮我写一首月亮的诗');await page.locator('[data-poem-revise]').click();await expect(page.locator('[data-poem-status]')).toContainText('只能按指定格式');await expect(page.locator('[data-poem-version] option')).toHaveCount(2);
 await page.locator('[data-poem-title]').fill('我的雨天');await page.locator('[data-poem-author]').fill('小星');await page.locator('[data-poem-palette="sky"]').click();await page.reload();await expect(page.locator('[data-poem-title]')).toHaveValue('我的雨天');await expect(page.locator('[data-poem-preview]')).toContainText('水洼映着小雨伞');
 await page.goto(base+'4');await expect(page.locator('#reflection')).toHaveCount(0);await page.getByRole('button',{name:'保存诗卡',exact:true}).click();await expect(page).toHaveURL(/#work\//);
 const savedUrl=page.url();await expect(page.locator('.poem-saved .poem-lines')).toContainText('水洼映着小雨伞');await expect(page.locator('.poem-source')).toContainText('课堂样例');
 await page.goto('/#works');await expect(page.locator('.poem-artifact-thumb')).toContainText('我的雨天');await page.goto(savedUrl);await page.reload();await expect(page.locator('.poem-paper footer')).toContainText('小星');
 const dl=page.waitForEvent('download');await page.locator('[data-poem-download]').click();const html=await readFile(await(await dl).path(),'utf8');const offline=await page.context().newPage();await offline.setContent(html);await expect(offline.locator('.poem-lines')).toContainText('水洼映着小雨伞');await offline.close();
 await page.goto(base+'3');await page.locator('[data-poem-title]').fill('后来改的名字');await page.goto(savedUrl);await expect(page.locator('.poem-paper h3')).toHaveText('我的雨天');expect(errors).toEqual([]);
});

test('参考示例真的显示改后的诗，操作示范不改动自己的草稿',async({page})=>{
 await page.goto(base+'1');await expect(page.locator('.poem-compare section').nth(0)).toContainText('铃声叫醒小操场');await expect(page.locator('.poem-compare section').nth(1)).toContainText('铃声叮叮叫我早');
 await page.locator('[data-poem-reference="play"]').click();await expect(page.locator('.poem-changed')).toHaveText('风也跟着我们跑');await page.goto(base+'2');await page.locator('[data-poem-guide="2"]').click();await expect(page.locator('[data-poem-guide-preview]')).toContainText('铃声叮叮叫我早');
 await page.goto(base+'4');await expect(page.locator('.poem-no-result')).toContainText('先把小诗放进诗卡');
});

test('外部诗稿、完整备份恢复与无效备份不破坏草稿',async({page,browser})=>{
 await page.goto(base+'3');await page.locator('.poem-import summary').click();await page.locator('[data-poem-import-text]').fill('银杏叶打招呼\n小路铺上金地毯\n书包里藏着好故事\n我把秋天带回家');await page.locator('[data-poem-import-source]').selectOption('manual');await page.locator('[data-poem-import]').click();await expect(page.locator('[data-poem-source]')).toContainText('自己写的诗稿');
 await page.goto(base+'4');await page.getByRole('button',{name:'保存诗卡',exact:true}).click();await page.locator('.poem-backup summary').click();const dl=page.waitForEvent('download');await page.locator('[data-poem-backup]').click();const path=await(await dl).path();
 const context=await browser.newContext();const blank=await context.newPage();await blank.goto('http://127.0.0.1:4173'+base);await blank.goto('http://127.0.0.1:4173'+base+'3');await blank.locator('.poem-import summary').click();await blank.locator('[data-poem-restore-draft]').setInputFiles(path);await expect(blank.locator('[data-poem-preview]')).toContainText('银杏叶打招呼');
 await blank.locator('.poem-import summary').click();await blank.locator('[data-poem-restore-draft]').setInputFiles({name:'broken.json',mimeType:'application/json',buffer:Buffer.from('{"format":"xingya-poem-1","model":{}}')});await expect(blank.locator('[data-poem-import-status]')).toContainText('当前草稿没有改动');await expect(blank.locator('[data-poem-preview]')).toContainText('银杏叶打招呼');await context.close();
});

test('五页在手机和桌面不溢出，实际结果可读',async({page})=>{
 for(const width of [1280,768,390]){await page.setViewportSize({width,height:844});for(let n=0;n<5;n++){await page.goto(base+n);await expect(page.locator('.module-header h2')).toHaveText(['课程目标','参考示例','操作引导','实践动手','结果呈现'][n]);await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);}}
 await page.goto(base+'3');await page.locator('[data-poem-load]').click();await expect(page.locator('[data-poem-preview]')).toContainText('小树伸个懒腰');
 await expect(page.locator('.poem-mobile-actions')).toBeVisible();await page.locator('[data-poem-jump="revision"]').click();await expect(page.locator('[data-poem-revision]')).toBeFocused();
});

test('浏览器不能持久保存时保留当前结果，并明确提醒下载',async({page})=>{
 await page.addInitScript(()=>{Storage.prototype.setItem=function(){throw new DOMException('Storage full','QuotaExceededError');};});
 await page.goto(base+'3');await page.locator('[data-poem-load]').click();await expect(page.locator('#save-state')).toBeVisible();await expect(page.locator('#save-state')).toContainText('无法持久保存');
 await page.goto(base+'4');await page.getByRole('button',{name:'保存诗卡',exact:true}).click();await expect(page.locator('.poem-mode')).toHaveText('仅本次页面暂存');await expect(page.locator('.poem-lines')).toContainText('小树伸个懒腰');await expect(page.locator('[data-poem-download]')).toBeVisible();
});

test('保存的诗卡能带入结业纪念册，草稿后续修改不会混入成品',async({page})=>{
 await page.goto(base+'3');await page.locator('[data-poem-load]').click();await page.locator('[data-poem-revision]').fill('第三行改成“铃声唱着上课歌”，其他三行保持原样。');await page.locator('[data-poem-revise]').click();await page.goto(base+'4');await page.getByRole('button',{name:'保存诗卡',exact:true}).click();
 await page.goto(base+'3');await page.locator('[data-poem-revision]').fill('第三行改成“我还没有确定这句”，其他三行保持原样。');await page.locator('[data-poem-revise]').click();
 await page.goto('/#lesson/mars-31/m/3');await page.locator('[data-template-collect]').click();await expect(page.locator('[data-template-text="0"]')).toHaveValue(/铃声唱着上课歌/);await expect(page.locator('[data-template-text="0"]')).not.toHaveValue(/我还没有确定这句/);
});
