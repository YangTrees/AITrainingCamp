import {escapeHtml as e} from './state.js';
const layout=`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font:16px system-ui;margin:16px;color:#274c43;background:#fbfcf5}button,select{font:inherit;padding:8px;margin:4px}canvas{display:block;max-width:100%;height:auto;background:#e8f3e8;border:2px solid #629c82}p{min-height:24px}</style>`;
export const snakeSource=layout+`<h2>我的太空贪吃蛇</h2>
<button onclick="startGame()">开始 / 重新开始</button>
<p id="info">按方向键移动，也可以使用下方按钮</p>
<canvas id="board" width="360" height="360"></canvas>
<div><button onclick="turn(0,-1)" aria-label="向上" title="向上">↑</button><button onclick="turn(-1,0)" aria-label="向左" title="向左">←</button><button onclick="turn(1,0)" aria-label="向右" title="向右">→</button><button onclick="turn(0,1)" aria-label="向下" title="向下">↓</button></div>
<script>
// 第一项任务：把300改成700，让蛇慢下来。
const STEP_MS = 300;
const SNAKE_COLOR = '#328873';
const SIZE = 12;
let snake, direction, nextDirection, food, score, status, timer;
const ctx = document.getElementById('board').getContext('2d');
function startGame() {
  clearInterval(timer); // 重开先停止旧计时器
  snake = [{x:3,y:5},{x:2,y:5},{x:1,y:5}];
  direction = {x:1,y:0}; nextDirection = direction;
  score = 0; status = 'playing'; food = {x:5,y:5};
  draw(); timer = setInterval(moveOneStep, STEP_MS);
}
function turn(x,y) {
  if (status !== 'playing') return;
  if (x === -direction.x && y === -direction.y) return;
  nextDirection = {x,y};
}
function newFood() {
  const free = [];
  for (let x=0;x<SIZE;x++) for (let y=0;y<SIZE;y++) {
    if (!snake.some(p=>p.x===x && p.y===y)) free.push({x,y});
  }
  if (!free.length) {finish('填满棋盘，你赢了！'); return null;}
  return free[Math.floor(Math.random()*free.length)];
}
function moveOneStep() {
  if (status !== 'playing') return;
  direction = nextDirection;
  const head = {x:snake[0].x+direction.x, y:snake[0].y+direction.y};
  const eating = food && head.x===food.x && head.y===food.y;
  const body = eating ? snake : snake.slice(0,-1);
  if (head.x<0 || head.x>=SIZE || head.y<0 || head.y>=SIZE || body.some(p=>p.x===head.x && p.y===head.y)) {
    finish('碰到了，重新开始试试'); return;
  }
  snake.unshift(head);
  if (eating) {score += 1; food = newFood();} else snake.pop();
  draw();
}
function finish(message) {
  clearInterval(timer); status = 'ended';
  document.getElementById('info').textContent = message+' · 得分 '+score;
}
function draw() {
  ctx.clearRect(0,0,360,360);
  ctx.fillStyle = SNAKE_COLOR;
  snake.forEach(p=>ctx.fillRect(p.x*30+2,p.y*30+2,26,26));
  if (food) {ctx.fillStyle='#ed9c58';ctx.fillRect(food.x*30+6,food.y*30+6,18,18);}
  if (status==='playing') document.getElementById('info').textContent='得分 '+score+' · 每步 '+STEP_MS+' 毫秒';
}
document.addEventListener('keydown',event=>{
  const arrows={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
  if(arrows[event.key]) {event.preventDefault();turn(...arrows[event.key]);}
});
snake=[{x:3,y:5},{x:2,y:5},{x:1,y:5}];
direction={x:1,y:0};nextDirection=direction;
score=0;status='ready';food={x:5,y:5};draw();
document.getElementById('info').textContent='点击开始，预览内按方向键或按钮移动';
<\/script></html>`;
export const pveSource=layout+`<h2>星光采集员</h2>
<label>模式 <select id="mode"><option value="60">普通60秒</option><option value="90">新手90秒</option></select></label>
<button onclick="startGame()">开始 / 重新开始</button>
<p id="info">收集5颗星，避开巡逻者</p><canvas id="board" width="400" height="320"></canvas>
<div><button onclick="move(0,-1)" aria-label="向上" title="向上">↑</button><button onclick="move(-1,0)" aria-label="向左" title="向左">←</button><button onclick="move(1,0)" aria-label="向右" title="向右">→</button><button onclick="move(0,1)" aria-label="向下" title="向下">↓</button></div>
<script>
const TARGET = 5;
const LIVES = 3;
let player, stars, enemy, score, hearts, remaining, status, timer;
const ctx=document.getElementById('board').getContext('2d');
function startGame() {
  clearInterval(timer);
  player={x:0,y:0}; enemy={x:7,y:3};
  stars=[{x:2,y:0},{x:3,y:2},{x:5,y:4},{x:8,y:1},{x:9,y:7}];
  score=0; hearts=LIVES;
  // 任务：改为Number(document.getElementById('mode').value)，接上模式选项。
  remaining=60;
  status='playing'; draw();
  timer=setInterval(()=>{
    if(status!=='playing') return;
    remaining-=1;
    enemy.x=enemy.x===7?8:7;
    checkCollision();
    if(status==='playing' && remaining<=0) finish('lost');
    draw();
  },1000);
}
function move(dx,dy) {
  if(status!=='playing') return; // 结束后不能继续移动
  player.x=Math.max(0,Math.min(9,player.x+dx));
  player.y=Math.max(0,Math.min(7,player.y+dy));
  const index=stars.findIndex(p=>p.x===player.x && p.y===player.y);
  if(index>=0) {stars.splice(index,1);score+=1;}
  if(score>=TARGET) {finish('won');draw();return;}
  checkCollision(); draw();
}
function checkCollision() {
  if(status!=='playing') return;
  if(player.x===enemy.x && player.y===enemy.y) {
    hearts-=1; player={x:0,y:0};
    if(hearts<=0) finish('lost');
  }
}
function finish(result) {
  status=result;
  clearInterval(timer);
}
function draw() {
  ctx.clearRect(0,0,400,320);
  ctx.fillStyle='#edac45';stars.forEach(p=>ctx.fillRect(p.x*40+12,p.y*40+12,16,16));
  ctx.fillStyle='#d47579';ctx.fillRect(enemy.x*40+6,enemy.y*40+6,28,28);
  ctx.fillStyle='#328873';ctx.fillRect(player.x*40+6,player.y*40+6,28,28);
  document.getElementById('info').textContent=(status==='won'?'获胜':status==='lost'?'游戏结束':'游戏进行中')+' · 星 '+score+'/'+TARGET+' · 心 '+hearts+' · '+remaining+'秒';
}
document.addEventListener('keydown',event=>{
  const arrows={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
  if(arrows[event.key]) {event.preventDefault();move(...arrows[event.key]);}
});
player={x:0,y:0};enemy={x:7,y:3};
stars=[{x:2,y:0},{x:3,y:2},{x:5,y:4},{x:8,y:1},{x:9,y:7}];
score=0;hearts=LIVES;remaining=60;status='ready';draw();
document.getElementById('info').textContent='收集5颗星，避开巡逻者。点击开始试玩。';
<\/script></html>`;
export function mountCodeLab(el,lesson,draft,onSave,options={}){
 const starter=options.starter||(lesson.id==='high-05'?pveSource:snakeSource);
 const readyDrawing=lesson.id==='high-05'?"player={x:0,y:0};enemy={x:7,y:3};\nstars=[{x:2,y:0},{x:3,y:2},{x:5,y:4},{x:8,y:1},{x:9,y:7}];\nscore=0;hearts=LIVES;remaining=60;status='ready';draw();\ndocument.getElementById('info').textContent='收集5颗星，避开巡逻者。点击开始试玩。';\n":"snake=[{x:3,y:5},{x:2,y:5},{x:1,y:5}];\ndirection={x:1,y:0};nextDirection=direction;\nscore=0;status='ready';food={x:5,y:5};draw();\n";
 // Update only an unchanged earlier classroom starter; preserve students' edits.
 const previousSource=draft.source?.replace(/<button onclick="((?:turn|move)\([^"]*\))">(上|左|右|下)<\/button>/g,(_,action,label)=>`<button onclick="${action}" aria-label="向${label}" title="向${label}">${{上:'↑',左:'←',右:'→',下:'↓'}[label]}</button>`);
 const savedSource=previousSource===starter.replace(readyDrawing,'')?starter:previousSource;
 let state={...draft,source:savedSource||starter,versions:draft.versions||[]},frame,closed=false,failed=false;
 const save=patch=>{state={...state,...patch};onSave(state);};
 el.innerHTML=`<section class="code-lab"><h3>${e(options.title||'读代码，改一处，再运行')}</h3><p>${e(options.intro||'这是可运行的课堂源代码。AI接口待接入；你可以直接修改、试玩和导出自己的程序。')}</p><div class="code-word-cards"><article><strong>变量</strong><p>${e(options.variable||'给数据起名字，如速度、心数。')}</p></article><article><strong>函数</strong><p>${e(options.fn||'把一件事放进一段代码，如重开。')}</p></article><article><strong>if条件</strong><p>${e(options.condition||'条件成立，才执行里面的动作。')}</p></article></div><label class="field"><span>这次只改什么</span><textarea name="request" maxlength="5000">${e(draft.request||lesson.prompt)}</textarea></label><div class="code-layout"><label class="field"><span>HTML / JavaScript 源代码</span><textarea data-code-source spellcheck="false" maxlength="30000">${e(state.source)}</textarea></label><div><h4>我的程序预览</h4><div data-code-preview></div></div></div><div class="row"><button class="btn primary" data-code-run>运行代码</button><button class="btn" data-code-reset>恢复课堂原版</button><button class="btn" data-code-export>导出HTML源文件</button><button class="btn" data-version>保存一版源代码</button></div><p data-code-status role="status">先运行原版，再修改一行；点击预览内按钮或使用方向键。</p><label class="field"><span>操作、实际结果、期待结果</span><textarea name="observation" maxlength="3000" placeholder="我改了____，运行后____，原本想要____。">${e(draft.observation||'')}</textarea></label><div data-versions></div></section>`;
 const source=el.querySelector('[data-code-source]'),status=el.querySelector('[data-code-status]');
 source.oninput=()=>{save({source:source.value});status.textContent='代码已修改，点击“运行代码”更新右侧演示。';};
 for(const field of el.querySelectorAll('[name]'))field.oninput=()=>save({[field.name]:field.value});
 const paint=()=>{el.querySelector('[data-versions]').innerHTML=state.versions.map((v,i)=>`<article class="code-version"><strong>v0.${i+1}</strong><p>${e(v.request||'课堂源代码')}</p><button class="btn" data-restore="${i}">恢复这一版</button></article>`).join('');el.querySelectorAll('[data-restore]').forEach(b=>b.onclick=()=>{const v=state.versions[Number(b.dataset.restore)];save({source:v.source||starter,request:v.request||'',observation:v.observation||''});source.value=state.source;el.querySelector('[name=request]').value=state.request;el.querySelector('[name=observation]').value=state.observation;status.textContent='这一版代码已恢复，请运行验证。';});};
 const receive=event=>{if(closed||event.source!==frame?.contentWindow||event.data?.type!=='xingya-code-result')return;failed=true;status.textContent=String(event.data.message).slice(0,800);};window.addEventListener('message',receive);
 const runPreview=(persist=true)=>{
   const code=source.value;if(persist)save({source:code});failed=false;
   // The preview has no same-origin permission and no network access.
   frame=document.createElement('iframe');frame.className='code-preview';frame.title='我编写的程序';frame.setAttribute('sandbox','allow-scripts');
   const guard=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; frame-src 'none'; form-action 'none'; base-uri 'none'"><script>window.addEventListener('error',e=>parent.postMessage({type:'xingya-code-result',message:'代码出错：'+e.message+'。回源代码检查拼写、括号和这一段代码。'},'*'));window.addEventListener('unhandledrejection',e=>parent.postMessage({type:'xingya-code-result',message:'运行错误：'+String(e.reason)},'*'));<\/script>`;
   const current=frame;current.onload=()=>{current.dataset.ready='true';if(current===frame&&!failed&&!closed)status.textContent=options.ready||'演示已打开，点击预览中的“开始 / 重新开始”就能试玩。修改代码后点击“运行代码”更新。';};current.srcdoc=guard+code;el.querySelector('[data-code-preview]').replaceChildren(current);status.textContent='正在载入程序演示…';
 };
 el.querySelector('[data-code-run]').onclick=()=>runPreview();
 el.querySelector('[data-code-reset]').onclick=()=>{source.value=starter;save({source:starter});runPreview(false);};
 el.querySelector('[data-version]').onclick=()=>{save({source:source.value,versions:[...state.versions,{source:source.value,request:state.request,observation:state.observation,date:new Date().toISOString()}]});paint();status.textContent='已保存这一版源代码、修改要求和测试记录。';};
 el.querySelector('[data-code-export]').onclick=()=>{const url=URL.createObjectURL(new Blob([source.value],{type:'text/html'})),a=document.createElement('a');a.href=url;a.download=lesson.id+'-我的程序.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='源文件已导出。双击HTML文件可重新运行，也可在本课上传保存。';};paint();runPreview(false);
 return()=>{closed=true;window.removeEventListener('message',receive);frame?.remove();};
}
