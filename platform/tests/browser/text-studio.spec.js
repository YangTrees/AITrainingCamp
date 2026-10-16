import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
const route=(n,i=3)=>`/#lesson/earth-0${n}/m/${i}`;

test('藏头诗真正检查首字，错误版不能保存，旧版可选',async({page})=>{
 await page.goto(route(2));await page.locator('[data-text-load]').click();await expect(page.locator('.text-spelling')).toContainText('快乐学习');
 await page.locator('[data-text-revision]').fill('第二行改成“我在操场跑一跑”，其他三行保持原样。');await page.locator('[data-text-revise]').click();await expect(page.locator('.wrong-letter')).toHaveText('我');
 await page.goto(route(2,4));await page.locator('#submit-work button[type=submit]').click();await expect(page.locator('[data-text-status]')).toContainText('首字不对');
 await page.goto(route(2));await page.locator('[data-text-revision]').fill('第二行改成“乐在操场跑一跑”，其他三行保持原样。');await page.locator('[data-text-revise]').click();await expect(page.locator('[data-text-version] option')).toHaveCount(3);
 await page.locator('[data-text-revision]').fill('写一首新的诗');await page.locator('[data-text-revise]').click();await expect(page.locator('[data-text-status]')).toContainText('只能按指定格式');await expect(page.locator('[data-text-version] option')).toHaveCount(3);
 await page.locator('[data-text-version]').selectOption({index:0});await expect(page.locator('[data-text-preview]')).toContainText('听铃声响校园');await page.locator('[data-text-version]').selectOption({index:2});await page.locator('[data-text-title]').fill('送给小月的祝福');
 await page.goto(route(2,4));await page.locator('#submit-work button[type=submit]').click();await expect(page).toHaveURL(/#work\//);const saved=page.url();await expect(page.locator('.poem-saved .poem-lines')).toContainText('在操场跑一跑');
 await page.goto(route(2));await page.locator('[data-text-title]').fill('另一个名字');await page.goto(saved);await page.reload();await expect(page.locator('.text-paper h3')).toHaveText('送给小月的祝福');
 await page.goto('/#works');await expect(page.locator('.poem-artifact-thumb')).toContainText('送给小月的祝福');
 await page.goto('/#lesson/mars-31/m/3');await page.locator('[data-template-collect]').click();await expect(page.locator('[data-template-text="0"]')).toHaveValue(/乐在操场跑一跑/);
});

test('通知能找出处并删去多余信息，邀请沿用已保存事实',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(route(3));await page.locator('[data-text-notice]').selectOption('reading');await page.locator('[data-text-load]').click();await page.locator('[data-text-evidence="time"]').click();await expect(page.locator('.text-source-card mark')).toHaveText('11月3日15:00');
 await page.locator('[data-text-evidence="gift"]').click();await expect(page.locator('[data-text-status]')).toContainText('原通知没有写');await expect(page.locator('.text-source-card mark')).toHaveCount(0);
 await page.goto(route(3,4));await page.locator('#submit-work button[type=submit]').click();await expect(page.locator('[data-text-status]')).toContainText('原通知没说');
 await page.goto(route(3));await page.locator('[data-text-toggle="gift"]').click();await page.locator('[data-text-toggle="signup"]').click();await expect(page.locator('[data-text-preview] .text-facts>div')).toHaveCount(3);await page.goto(route(3,4));await page.locator('#submit-work button[type=submit]').click();
 await page.getByRole('link',{name:'带着重点卡，去写邀请 →'}).click();await expect(page.locator('[data-text-source]')).toContainText('第03课已保存');await expect(page.locator('[data-text-title]')).toHaveValue('一起参加好书分享会');await page.locator('[data-text-recipient]').fill('小月');await page.locator('[data-text-tone]').selectOption('活泼');await page.locator('[data-text-load]').click();await expect(page.locator('.text-invitation')).toContainText('小月，一起参加好书分享会吧！');await expect(page.locator('.text-invitation')).toContainText('11月3日15:00');
 await page.locator('[data-text-tone]').selectOption('简洁');await page.locator('[data-text-load]').click();await expect(page.locator('.text-invitation')).toContainText('请带：一本喜欢的书');await expect(page.locator('[data-text-version] option')).toHaveCount(2);
 await page.goto(route(4,4));await page.locator('#submit-work button[type=submit]').click();await expect(page.locator('[data-text-status]')).toContainText('三项勾上');for(const box of await page.locator('[data-text-check]').all())await box.check();await page.locator('#submit-work button[type=submit]').click();await expect(page).toHaveURL(/#work\//);const saved=page.url();
 await page.goto(route(3));await page.locator('[data-text-notice]').selectOption('plane');await page.locator('[data-text-load]').click();await page.goto(saved);await expect(page.locator('.text-invitation')).toContainText('11月3日15:00');await expect(page.locator('.text-invitation')).not.toContainText('纸飞机');expect(errors).toEqual([]);
});

test('三课示例可切换且不更改草稿，手机和桌面五页不溢出',async({page})=>{
 for(const n of [2,3,4]){await page.goto(route(n,2));const before=await page.locator('[data-text-demo-preview]').innerText();await page.locator('[data-text-demo]').click();expect(await page.locator('[data-text-demo-preview]').innerText()).not.toBe(before);await page.goto(route(n,4));await expect(page.locator('.poem-no-result')).toBeVisible();}
 for(const width of [1280,768,390]){await page.setViewportSize({width,height:844});for(const n of [2,3,4])for(let i=0;i<5;i++){await page.goto(route(n,i));await expect(page.locator('.module-header h2')).toHaveText(['课程目标','参考示例','操作引导','实践动手','结果呈现'][i]);await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);}}
});

test('自写诗导入、离线作品、备份恢复和错误备份保护',async({page,browser})=>{
 await page.goto(route(2));await page.locator('[data-text-blessing-input]').fill('平安喜乐');await page.locator('[data-text-load]').click();await expect(page.locator('[data-text-status]')).toContainText('还没有课堂样例');
 await page.locator('.poem-import summary').click();await page.locator('[data-text-import-lines]').fill('平日看小树\n安静听鸟鸣\n喜欢追云朵\n乐在校园中');await page.locator('[data-text-import-source]').selectOption('manual');await page.locator('[data-text-import-poem]').click();await expect(page.locator('.text-spelling')).toContainText('平安喜乐');await page.goto(route(2,4));await page.locator('#submit-work button[type=submit]').click();
 const htmlDL=page.waitForEvent('download');await page.locator('[data-text-download]').click();const html=await readFile(await(await htmlDL).path(),'utf8');const offline=await page.context().newPage();await offline.setContent(html);await expect(offline.locator('.text-spelling')).toContainText('平安喜乐');await expect(offline.locator('.source')).toContainText('自己写的文字');await offline.close();
 await page.locator('.poem-backup summary').click();const backupDL=page.waitForEvent('download');await page.locator('[data-text-backup]').click();const backup=await(await backupDL).path();const fresh=await browser.newContext();const blank=await fresh.newPage();await blank.goto('http://127.0.0.1:4173'+route(2));await blank.locator('.poem-backup summary').click();await blank.locator('[data-text-restore]').setInputFiles(backup);await expect(blank.locator('[data-text-preview]')).toContainText('平安喜乐');
 await blank.locator('.poem-backup summary').click();await blank.locator('[data-text-restore]').setInputFiles({name:'bad.json',mimeType:'application/json',buffer:Buffer.from('{"format":"xingya-text-task-1","model":{}}')});await expect(blank.locator('[data-text-status]')).toContainText('当前草稿没有改动');await expect(blank.locator('[data-text-preview]')).toContainText('平安喜乐');
 await blank.goto('http://127.0.0.1:4173'+route(3));await blank.locator('.poem-backup summary').click();await blank.locator('[data-text-restore]').setInputFiles(backup);await expect(blank.locator('[data-text-status]')).toContainText('不是本课');await fresh.close();
});

test('旧文字仍可读，无法持久保存时能下载当前作品',async({page})=>{
 await page.goto(route(2));await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('xingya-camp-v1'));s.drafts['earth-02']={templateDesign:{text:['原来的祝福诗稿']}};localStorage.setItem('xingya-camp-v1',JSON.stringify(s));});await page.reload();await page.getByText('查看原来的文字草稿',{exact:true}).click();await expect(page.locator('.poem-import')).toContainText(['原来的祝福诗稿']);
 await page.addInitScript(()=>{Storage.prototype.setItem=function(){throw new DOMException('full','QuotaExceededError');};});await page.reload();await page.locator('[data-text-load]').click();await expect(page.locator('#save-state')).toContainText('无法持久保存');await page.goto(route(2,4));await page.locator('#submit-work button[type=submit]').click();await expect(page.locator('.poem-mode')).toHaveText('仅本次页面暂存');await expect(page.locator('[data-text-download]')).toBeVisible();
});
