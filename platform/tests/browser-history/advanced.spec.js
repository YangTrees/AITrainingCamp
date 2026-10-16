import {openSupportAfterNavigation} from './open-support.js';
test.beforeEach(({page})=>openSupportAfterNavigation(page));
import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {curriculumScenes} from '../../dist/curriculum-scenes.js';
const advancedLessons=Object.fromEntries(Object.entries(curriculumScenes).filter(([id])=>!id.startsWith('low')));
import {templateSpecs as advancedTemplates} from '../../dist/work-template.js';
const png={name:'我的素材.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j7v8AAAAASUVORK5CYII=','base64')};
test('火星与工坊九课的材料、案例、模板保存导出和宽屏手机显示',async({page})=>{
 test.setTimeout(120000);const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const[id,c]of Object.entries(advancedLessons)){
  await page.goto(`/#lesson/${id}/m/1`);await expect(page.locator('.earth-material-cards article')).toHaveCount(4);await expect(page.locator('.earth-source')).not.toBeEmpty();
  await page.goto(`/#lesson/${id}/m/4`);if(c.quiz){await page.locator(`[data-earth-answer="${c.quiz.answer}"]`).click();await expect(page.locator('[data-earth-feedback]')).toHaveText(c.quiz.feedback);await page.reload();await expect(page.locator(`[data-earth-answer="${c.quiz.answer}"]`)).toHaveAttribute('aria-pressed','true');}else await expect(page.locator('[name=check]')).toHaveCount(3);
  await page.goto(`/#lesson/${id}/m/3`);await expect(page.locator('[data-template-title]')).toBeVisible();await page.locator('[data-template-title]').fill('我的'+advancedTemplates[id].name);await page.locator('[data-template-text]').first().fill('我自己检查了作品。');if(!advancedTemplates[id].textOnly){await page.locator('[data-template-image]').first().setInputFiles(png);await expect(page.locator('.template-preview img').first()).toBeVisible();}
  await page.reload();await expect(page.locator('[data-template-title]')).toHaveValue('我的'+advancedTemplates[id].name);const downloaded=page.waitForEvent('download');await page.locator('[data-template-export="html"]').click();const html=await readFile(await(await downloaded).path(),'utf8');expect(html).toContain('我自己检查了作品。');expect(html).not.toContain('src="./assets');
  await page.setViewportSize({width:390,height:844});for(let i=0;i<6;i++){await page.goto(`/#lesson/${id}/m/${i}`);await expect(page.locator('.learning-module')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);}
  await page.setViewportSize({width:1440,height:1000});
 }expect(errors).toEqual([]);
});
test('工坊素材接续、分镜时长验证、WebM成片播放与视频恢复',async({page})=>{
 test.setTimeout(120000);const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/#lesson/studio-01/m/3');for(let c=0;c<5;c++){if(c)await page.locator('.template-cell-editor').nth(c).locator('summary').click();await page.locator(`[data-template-image="0-${c}"]`).setInputFiles(png);await expect(page.locator('.template-preview img')).toHaveCount(c+1);}
 const refs=await page.evaluate(()=>JSON.parse(localStorage.getItem('xingya-camp-v1')).drafts['studio-01'].templateDesign.images);
 await page.goto('/#lesson/studio-02/m/3');await expect(page.locator('.template-preview img')).toHaveCount(5);expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('xingya-camp-v1')).drafts['studio-01'].templateDesign.images['0-1'].id)).toBe(refs['0-1'].id);
 for(let c=0;c<5;c++){if(c)await page.locator('.template-cell-editor').nth(c).locator('summary').click();await page.locator(`[data-template-duration="0-${c}"]`).fill('3');}await expect(page.locator('[data-timeline-total]')).toContainText('15秒');
 await page.goto('/#lesson/studio-03/m/3');await expect(page.locator('[data-timeline-total]')).toContainText('15秒');await page.locator('[data-template-duration="0-0"]').fill('1');await page.locator('[data-film-play]').click();await expect(page.locator('[data-template-status]')).toContainText('15–30秒');await page.locator('[data-template-duration="0-0"]').fill('3');
 const event=page.waitForEvent('download');await page.locator('[data-film-export]').click();const download=await event;const bytes=await readFile(await download.path());expect(bytes.readUInt32BE(0)).toBe(0x1a45dfa3);expect(bytes.length).toBeGreaterThan(1000);await expect(page.locator('[data-film-result]')).toBeVisible();await expect.poll(()=>page.locator('[data-film-result]').evaluate(v=>v.videoWidth)).toBe(960);await expect(page.locator('#draft-files')).toContainText('.webm');
 await page.locator('[data-template-image="0-0"]').setInputFiles({name:'我的片段.webm',mimeType:'video/webm',buffer:bytes});await expect(page.locator('.template-preview video')).toBeVisible();const backup=page.waitForEvent('download');await page.locator('[data-template-export="project"]').click();const json=await readFile(await(await backup).path(),'utf8');await page.locator('[data-template-import]').setInputFiles({name:'时间线.json',mimeType:'application/json',buffer:Buffer.from(json)});await expect(page.locator('[data-template-status]')).toContainText('编辑备份已打开');await expect(page.locator('.template-preview video')).toBeVisible();expect(errors).toEqual([]);
});
