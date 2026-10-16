import {openSupportAfterNavigation} from './open-support.js';
test.beforeEach(({page})=>openSupportAfterNavigation(page));
import {test,expect} from '@playwright/test';
import {curriculumScenes as earthLessons} from '../../dist/curriculum-scenes.js';

test('地球班逐课材料、检查回答与放大交互保留，手机六页无溢出',async({page})=>{
 for(const [id,c] of Object.entries(earthLessons).filter(([id])=>id.startsWith('low')&&id!=='low-01')){
  await page.setViewportSize({width:1440,height:900});await page.goto(`/#lesson/${id}/m/1`);expect((await page.locator('.learning-module').boundingBox()).width).toBeGreaterThan(700);
  await page.locator('[data-module-note="1"]').fill('我已经选好这课的材料。');
  await page.reload();await expect(page.locator('[data-module-note="1"]')).toHaveValue('我已经选好这课的材料。');
  await page.goto(`/#lesson/${id}/m/4`);
  await page.locator(`[data-earth-answer="${c.quiz.answer}"]`).click();
  await expect(page.locator('[data-earth-feedback]')).toHaveText(c.quiz.feedback);
  await page.reload();await expect(page.locator(`[data-earth-answer="${c.quiz.answer}"]`)).toHaveAttribute('aria-pressed','true');
  await page.goto(`/#lesson/${id}/m/0`);await page.locator('[data-image-zoom]').first().click();
  await expect(page.locator('dialog[open]')).toBeVisible();
  await expect.poll(()=>page.locator('dialog[open] img').evaluate(img=>img.naturalWidth)).toBeGreaterThan(0);
  await page.getByRole('button',{name:'关闭放大图片'}).press('Escape');
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  await page.setViewportSize({width:390,height:844});
  for(let i=0;i<6;i++){
   await page.goto(`/#lesson/${id}/m/${i}`);await expect(page.locator('.module-header')).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
   for(const image of await page.locator('.earth-picture img').all())if(await image.isVisible())await expect.poll(()=>image.evaluate(img=>img.complete&&img.naturalWidth>0)).toBe(true);
  }
 }
 await page.goto('/#lesson/low-03/m/3/stickers');
 await page.locator('[data-sample]').click();
 await page.locator('#workshop [data-image-zoom]').click();
 await expect(page.locator('dialog[open]')).toBeVisible();
 await page.getByRole('button',{name:'关闭放大图片'}).click();
 await expect(page.locator('dialog[open]')).toHaveCount(0);
});
