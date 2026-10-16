import {test,expect} from '@playwright/test';

async function loadCovers(page){
 return page.evaluate(async()=>{
  document.querySelectorAll('img').forEach(img=>img.loading='eager');
  await Promise.all([...document.images].map(img=>img.decode()));
  const sources=[...new Set([...document.querySelectorAll('.home-cover-svg image')].map(img=>img.getAttribute('href')))];
  return Promise.all(sources.map(src=>new Promise((resolve,reject)=>{
   const image=new Image();image.onload=()=>resolve({src,width:image.naturalWidth,height:image.naturalHeight});image.onerror=()=>reject(new Error(src));image.src=src;
  })));
 });
}

test('首页两班图片等比例显示，课程介绍围绕具体作品，桌面与手机可浏览',async({page})=>{
 const errors=[];page.on('pageerror',err=>errors.push(err.message));
 await page.goto('/#courses');
 for(const track of ['low','high']){
  await page.locator(`[data-track="${track}"]`).click();
  await expect(page.locator('.lesson-card')).toHaveCount(16);
  await expect(page.locator('.lesson-card .course-subtitle')).toHaveCount(16);
  await expect(page.locator('.lesson-card .course-points li')).toHaveCount(48);
  await expect(page.locator('.lesson-card .course-result')).toHaveCount(16);
  await expect(page.locator('.lesson-card .course-skills')).toHaveCount(0);
  const sources=await loadCovers(page);
  for(const source of sources)expect([source.width,source.height]).toEqual([1536,1024]);
  for(const width of [1440,1024,768,390]){
   await page.setViewportSize({width,height:1000});
   await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
   const pictures=await page.locator('.home-cover-svg').evaluateAll(svgs=>svgs.map(svg=>{
    const scale=svg.getScreenCTM(),clip=svg.querySelector('clipPath rect'),box=svg.viewBox.baseVal;
    return {scaleX:scale.a,scaleY:scale.d,clip:[+clip.getAttribute('x'),+clip.getAttribute('y'),+clip.getAttribute('width'),+clip.getAttribute('height')],view:[box.x,box.y,box.width,box.height]};
   }));
   for(const picture of pictures){expect(picture.scaleX).toBeCloseTo(picture.scaleY,6);expect(picture.clip).toEqual(picture.view);}
   for(const cover of await page.locator('.home-single-cover').all())await expect(cover).toHaveCSS('object-fit','contain');
   if(width===1440)await page.locator('#course-route').screenshot({path:`artifacts/home-${track==='low'?'earth':'mars'}-desktop.png`});
   if(width===390&&track==='low'){
    await page.locator('.lesson-card').first().scrollIntoViewIfNeeded();
    await page.screenshot({path:'artifacts/home-cards-mobile.png'});
   }
  }
 }
 await page.locator('[data-track="low"]').click();
 await expect(page.locator('.lesson-card').first()).toContainText('认识输入、发送和继续提问');
 await expect(page.locator('.lesson-card').first()).toContainText('成果：');
 await page.locator('[data-track="high"]').click();
 await page.locator('.lesson-card').first().click();
 await expect(page).toHaveURL(/#lesson\/mars-17\/m\/0/);
 await expect(page.locator('.module-header h2')).toHaveText('课程目标');
 expect(errors).toEqual([]);
});
