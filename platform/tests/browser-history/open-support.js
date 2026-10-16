// Regression tests exercise supplementary records as well as the main task.
export function openSupportAfterNavigation(page){
 for(const method of ['goto','reload']){const original=page[method].bind(page);page[method]=async(...args)=>{const result=await original(...args);await page.locator('.learning-module').waitFor({state:'attached',timeout:3000}).catch(()=>{});await page.locator('details').evaluateAll(nodes=>nodes.forEach(d=>{if(/^(制作记录与文件|作品类型与保存说明|项目记录与作品说明|整理本课结果|课堂参考与选做练习)$/.test(d.querySelector(':scope>summary')?.textContent.trim()))d.open=true;}));return result;};}
}
