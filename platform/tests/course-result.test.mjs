import test from 'node:test';
import assert from 'node:assert/strict';
import {resultSources,resultPanel,draftResultMarkup,safeResultDocument} from '../dist/course-result.js';

test('结果页优先最近的可运行作品或视频，保留旧文件且不修改草稿',()=>{
 const d={files:[{id:'old',name:'旧作品.html',mime:'text/html'},{id:'movie',name:'成片.webm',mime:'video/webm'},{id:'pic',name:'分镜.png',mime:'image/png'},{id:'movie',name:'成片.webm',mime:'video/webm'}]},before=structuredClone(d),r=resultSources(d);
 assert.equal(r.selectedId,'movie');assert.deepEqual(r.files.map(x=>x.id),['movie','pic','old']);assert.deepEqual(d,before);
});
test('未导出的分镜直接展示实际草稿，不冒充完整成片，文字按原样转义',()=>{
 const l={id:'mars-27',globalNumber:27,kind:'video',outcome:'四个镜头'},m={schema:3,title:'我的河岸',labels:['发现','清理'],text:['自己写的动作','<script>不能执行</script>'],files:{1:{id:'clip'}},sources:{1:'自己上传'}};
 const html=draftResultMarkup(l,m);assert(html.includes('自己写的动作'));assert(html.includes('&lt;script&gt;'));assert(!html.includes('<script>'));assert(html.includes('这里是分段素材'));assert(html.includes('data-result-slot="1"'));assert(html.includes('自己上传'));
 assert.match(draftResultMarkup(l,{}),/还没有可以展示的作品/);
});
test('结果页HTML执行限制不开放网络、同源、表单或父页面导航',()=>{
 const html=safeResultDocument('<html><body>我的游戏<script>let score=0;</script></body></html>');assert(html.startsWith('<meta http-equiv="Content-Security-Policy"'));for(const p of ["default-src 'none'","connect-src 'none'","base-uri 'none'","form-action 'none'"])assert(html.includes(p));
 const panel=resultPanel({id:'mars-31',outcome:'册子'},{files:[{id:'f',name:'<img onerror=bad()>',mime:'text/html'}]});assert(panel.includes('&lt;img onerror=bad()&gt;'));assert(!panel.includes('<img onerror'));
});
