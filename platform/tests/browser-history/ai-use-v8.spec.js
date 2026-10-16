import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {lessons} from '../../dist/course-data.js';
import {aiUsePages} from '../../dist/ai-use-courses.js';

test('16课统一五环节，学生不被要求改代码或学习专业语法，80页手机可用',async({page})=>{
 test.setTimeout(120000);const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const l of lessons){for(let i=0;i<5;i++){await page.goto(`/#lesson/${l.id}/m/${i}`);await expect(page.locator('.module-header h2')).toHaveText(aiUsePages[i]);await expect(page.locator('.module-roadmap li')).toHaveCount(5);await expect(page.locator('h1')).toHaveText(l.theme);expect(await page.locator('main').innerText()).not.toMatch(/activities|chooseActivity|定向修复|改一行代码|变量|函数|数组|版本控制/);if(i===0)await expect(page.locator('.curriculum-objectives article')).toHaveCount(3);if(i===1)await expect(page.locator('[data-ai-example]')).toHaveCount(5);if(i===2)await expect(page.locator('.practice-list article')).toHaveCount(3);if(i===3)await expect(page.locator('#prompt')).toHaveValue(l.prompt);if(i===4)await expect(page.locator('#submit-work')).toBeVisible();}
  await page.setViewportSize({width:390,height:844});for(let i=0;i<5;i++){await page.goto(`/#lesson/${l.id}/m/${i}`);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);}await page.setViewportSize({width:1440,height:1000});
 }expect(errors).toEqual([]);await page.goto('/#lesson/low-01/m/5');await expect(page.locator('.module-header h2')).toHaveText('结果呈现');
});

test('参考示例可以切换和恢复，图片放大，提示词编辑刷新保留',async({page})=>{
 await page.goto('/#lesson/low-02/m/1');await page.locator('[data-ai-example="3"]').click();await expect(page.locator('[data-ai-example-panel]')).toContainText('抬头看月亮');await page.reload();await expect(page.locator('[data-ai-example="3"]')).toHaveAttribute('aria-pressed','true');await page.locator('.reference-image [data-image-zoom]').click();await expect(page.locator('dialog[open]')).toBeVisible();await page.getByRole('button',{name:'关闭放大图片'}).click();
 await page.goto('/#lesson/low-02/m/3');await page.locator('#prompt').fill('我想画月夜，人物抬头望月。');await page.reload();await expect(page.locator('#prompt')).toHaveValue('我想画月夜，人物抬头望月。');await page.locator('[data-prompt="continuation"]').click();await expect(page.locator('#prompt')).toHaveValue(/抬头看月亮/);
});

test('转盘真实旋转停止、指针与四个结果一致，可用文字改活动标题颜色次数并独立导出',async({page})=>{
 await page.goto('/#lesson/low-05/m/3');await expect(page.locator('.program-source')).not.toHaveAttribute('open');await expect(page.locator('[data-program-source]')).not.toBeVisible();const frame=page.frameLocator('.program-effect');
 for(const [i,item]of ['跳绳','羽毛球','伸展','拍球'].entries()){await frame.locator('body').evaluate((_,n)=>{window.demoRandom=n;Math.random=()=>window.demoRandom;},i/4+.01);await frame.getByRole('button',{name:'开始转盘'}).click();await expect(frame.locator('button')).toBeDisabled();await expect(frame.locator('[data-result]')).toHaveText('转起来了…');await expect(frame.locator('[data-result]')).toHaveText('这次选中：'+item);expect(await frame.locator('[data-result]').getAttribute('data-selected')).toBe(String(i));const angle=await frame.locator('canvas').evaluate(c=>Number(c.style.transform.match(/rotate\(([-\d.]+)deg\)/)[1]));expect(((angle+45+i*90)%360+360)%360).toBe(0);}
 await page.locator('[data-program-request]').fill('把活动换成读书、散步、画画、跳绳。标题改为“我的快乐课间”，颜色换成蓝色，再显示抽选次数。');await page.locator('[data-program-apply]').click();await expect(page.locator('[data-program-status]')).toContainText('不是实时AI');await expect(frame.locator('h1')).toHaveText('我的快乐课间');await frame.locator('body').evaluate(()=>Math.random=()=>.999);await frame.getByRole('button',{name:'开始转盘'}).click();await expect(frame.locator('[data-result]')).toHaveText('这次选中：跳绳');await expect(frame.locator('[data-count]')).toHaveText('已抽选 1 次');await page.reload();await expect(frame.locator('h1')).toHaveText('我的快乐课间');
 const dl=page.waitForEvent('download');await page.locator('[data-program-export]').click();const html=await readFile(await(await dl).path(),'utf8');const result=await page.context().newPage();await result.setContent(html);await result.getByRole('button',{name:'开始转盘'}).click();await expect(result.locator('[data-result]')).toContainText('这次选中');await result.close();
});

test('不支持的自由修改与错误名单不冒充AI处理，旧草稿保留',async({page})=>{
 await page.goto('/');await page.evaluate(()=>localStorage.setItem('xingya-camp-v1',JSON.stringify({schemaVersion:1,drafts:{'low-05':{prompt:'我自己写的要求',workspaces:{code:{source:'我的旧代码'},spinner:{options:'读书\n画画\n散步\n搭积木'}}}},progress:{},artifacts:[]})));
 await page.goto('/#lesson/low-05/m/3');await expect(page.locator('#prompt')).toHaveValue('我自己写的要求');await page.locator('[data-program-request]').fill('活动换成读书、读书、画画、跳绳。');await page.locator('[data-program-apply]').click();await expect(page.locator('[data-program-status]')).toContainText('四个不同');await page.locator('[data-program-request]').fill('增加联网排行榜');await page.locator('[data-program-apply]').click();await expect(page.locator('[data-program-status]')).toContainText('不能处理');expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('xingya-camp-v1')).drafts['low-05'].workspaces.code.source)).toBe('我的旧代码');
});

test('火星游戏通过提示词改变试玩效果，孩子无需打开代码',async({page})=>{
 for(const id of ['high-01','high-05']){await page.goto(`/#lesson/${id}/m/3`);await page.locator('[data-program-sample]').click();await page.locator('[data-program-apply]').click();const f=page.frameLocator('.program-effect');if(id==='high-05')await f.locator('#mode').selectOption('90');await f.getByRole('button',{name:'开始 / 重新开始'}).click();await expect(f.locator('#info')).toContainText(id==='high-01'?'700 毫秒':'90秒');await expect(page.locator('[data-program-source]')).not.toBeVisible();}
});

test('结果页实际预览与附件可用，检查、介绍和作品快照保留',async({page})=>{
 await page.goto('/#lesson/low-05/m/3');await page.locator('[data-program-sample]').click();await page.locator('[data-program-apply]').click();await page.locator('[data-program-observation]').fill('我请它换活动和蓝色，试玩后指针和文字一致。');await page.locator('[data-program-attach]').click();await expect(page.locator('[data-program-status]')).toContainText('收进本课');await page.goto('/#lesson/low-05/m/4');await expect(page.locator('#draft-files')).toContainText('.html');await expect(page.locator('.prompt-change')).not.toBeVisible();const f=page.frameLocator('.program-effect');await f.getByRole('button',{name:'开始转盘'}).click();await expect(f.locator('[data-result]')).toContainText('这次选中');for(const c of await page.locator('[name=check]').all())await c.check();await page.getByText('保存说明',{exact:true}).click();await page.locator('#record-kind').selectOption('external');await page.locator('#reflection').fill('我选了蓝色和四个活动，自己试玩检查。');await page.locator('#submit-work button[type=submit]').click();await expect(page).toHaveURL(/#work\//);await expect(page.locator('#artifact-files')).toContainText('.html');await page.reload();await expect(page.locator('#artifact-files')).toContainText('.html');
});

test('作品模板与工坊连续素材、助手和学习提示仍能操作',async({page})=>{
 await page.goto('/#lesson/low-02/m/3');await page.locator('[data-template-text]').first().fill('我选了月夜望月的画面。');await page.reload();await expect(page.locator('[data-template-text]').first()).toHaveValue('我选了月夜望月的画面。');
 await page.goto('/#lesson/high-03/m/3');await page.locator('[data-agent-next]').click();await expect(page.locator('.assistant-stage')).toContainText('确认');await page.locator('[data-agent-next]').click();await expect(page.locator('.assistant-stage')).toContainText('四页');
 await page.goto('/#lesson/high-04/m/3');await page.locator('[data-study-case="partial"]').click();await expect(page.locator('[data-study-output]')).toContainText('2/3');
 await page.goto('/#lesson/studio-01/m/3');await page.locator('.template-cell-editor').nth(1).locator('summary').click();await page.locator('[data-template-sample="0-1"]').click();await expect(page.locator('.template-preview img')).toHaveCount(1);await page.goto('/#lesson/studio-02/m/3');await expect(page.locator('.template-preview img').first()).toBeVisible();
});
test('冰箱贴的城市选择仍可带入提示词，不依赖旧准备页',async({page})=>{
 await page.goto('/#lesson/low-01/m/2');await page.locator('[data-magnet-city]').fill('厦门');await page.locator('[data-magnet-element="0"]').fill('日光岩');await page.locator('[data-magnet-element="1"]').fill('灯塔');await page.locator('[data-magnet-element="2"]').fill('海边栈道');await page.goto('/#lesson/low-01/m/3');await page.locator('[data-magnet-prompt]').click();await expect(page.locator('#prompt')).toHaveValue(/厦门.*日光岩.*灯塔.*海边栈道/);
});
test('标准提示词可直接带入演示，不需要重复填写或接触代码',async({page})=>{
 await page.goto('/#lesson/low-05/m/3');await page.locator('#prompt').fill('候选活动：读书、散步、画画、跳绳。标题：午间转盘。颜色：紫色。显示抽选次数。');await page.locator('[data-program-use-main]').click();await page.locator('[data-program-apply]').click();await expect(page.locator('[data-program-status]')).toContainText('可识别');const f=page.frameLocator('.program-effect');await expect(f.locator('h1')).toHaveText('午间转盘');await f.locator('body').evaluate(()=>Math.random=()=>.999);await f.getByRole('button',{name:'开始转盘'}).click();await expect(f.locator('[data-result]')).toHaveText('这次选中：跳绳');await expect(f.locator('[data-count]')).toHaveText('已抽选 1 次');
});
