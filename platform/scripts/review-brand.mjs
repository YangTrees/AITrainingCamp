import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'../..'),out=path.join(root,'platform/artifacts/brand-review');await mkdir(out,{recursive:true});await mkdir(path.join(root,'output/pdf'),{recursive:true});
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[];page.on('pageerror',err=>errors.push(err.message));
const goto=async route=>{await page.goto('http://127.0.0.1:4173/'+route,{waitUntil:'domcontentloaded'});await page.locator('#app .brand').waitFor();await page.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(im=>{im.loading="eager";return im.decode().catch(()=>{});})));};
const report={};
try{
 await goto('#courses');await page.screenshot({path:path.join(out,'home-desktop.png')});
 report.home=await page.evaluate(()=>({title:document.title,cards:document.querySelectorAll('.lesson-card').length,columns:getComputedStyle(document.querySelector('.course-grid')).gridTemplateColumns,overflow:document.documentElement.scrollWidth>innerWidth,brokenImages:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src)}));
 await page.locator('#course-route').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(out,'courses-desktop.png')});
 await page.locator('[data-track="high"]').click();report.mars=await page.locator('.lesson-card').count();await page.locator('#course-route').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(out,'mars-courses.png')});
 await goto('#lesson/earth-09/m/1');await page.screenshot({path:path.join(out,'expressions.png'),fullPage:true});
 await goto('#lesson/earth-12/m/1');await page.screenshot({path:path.join(out,'game-assets.png'),fullPage:true});
 await goto('#lesson/earth-16/m/1');const frame=page.frameLocator('iframe.program-effect');await frame.locator('#start').click();report.game=await frame.locator('main').getAttribute('data-status');await page.screenshot({path:path.join(out,'game.png')});
 await page.setViewportSize({width:390,height:844});await goto('#courses');await page.screenshot({path:path.join(out,'home-mobile.png')});report.mobile=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,columns:getComputedStyle(document.querySelector('.course-grid')).gridTemplateColumns}));
 await page.setViewportSize({width:1000,height:1300});await page.goto('http://127.0.0.1:4173/camp-introduction.html',{waitUntil:'load'});await page.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(im=>{im.loading="eager";return im.decode().catch(()=>{});})));
 report.introduction=await page.evaluate(()=>({pages:document.querySelectorAll('.page').length,lessons:document.querySelectorAll('.lesson').length,overflow:[...document.querySelectorAll('.page')].map((p,i)=>({page:i+1,bottom:Math.max(...[...p.children].filter(x=>!x.matches('footer')).map(x=>x.getBoundingClientRect().bottom)),footer:p.querySelector('footer').getBoundingClientRect().top})).filter(x=>x.bottom>x.footer-5)}));
 await page.pdf({path:path.join(root,'output/pdf/团团点点AIGC训练营-32课课程介绍.pdf'),preferCSSPageSize:true,printBackground:true});await page.locator('.page').first().screenshot({path:path.join(out,'brochure-cover.png')});
 report.errors=errors;await writeFile(path.join(out,'review.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
}finally{await browser.close();}


