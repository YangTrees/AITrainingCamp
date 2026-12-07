import {escapeHtml as e} from './state.js';

function runWheel(s,token){
 const c=document.querySelector('canvas'),ctx=c.getContext('2d'),button=document.querySelector('#spin'),result=document.querySelector('#result'),log=document.querySelector('#log');
 let rotation=0,busy=false,timer,pool=s.items.map((_,i)=>i),round=[];
 const palette=[s.color,'#efb966','#a9c7a2','#ad9bcd','#8ab9d2','#eaa68c'];
 const send=(type,data={})=>parent.postMessage({type,token,...data},'*');
 const paint=()=>{
  const part=Math.PI*2/s.items.length;ctx.clearRect(0,0,480,480);
  s.items.forEach((label,i)=>{
   const used=s.noRepeat&&!pool.includes(i),start=-Math.PI/2+i*part,angle=start+part/2;
   ctx.save();ctx.beginPath();ctx.moveTo(240,240);ctx.arc(240,240,222,start,start+part);ctx.closePath();
   ctx.fillStyle=used?'#dedbd3':palette[i%palette.length];ctx.fill();ctx.clip();
   const wash=ctx.createLinearGradient(80,40,370,440);wash.addColorStop(0,'#ffffff38');wash.addColorStop(.55,'#ffffff00');wash.addColorStop(1,'#79532712');ctx.fillStyle=wash;ctx.fillRect(0,0,480,480);
   // Fixed pencil flecks add texture without changing the draw's random selection.
   ctx.strokeStyle='#fffdf32b';ctx.lineWidth=1;
   for(let j=0;j<34;j++){const x=(j*73+i*31)%480,y=(j*47+i*83)%480;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+11,y-5);ctx.stroke();}
   ctx.restore();ctx.beginPath();ctx.moveTo(240,240);ctx.arc(240,240,222,start,start+part);ctx.closePath();ctx.strokeStyle='#fff8e8';ctx.lineWidth=4;ctx.stroke();
   ctx.save();ctx.translate(240+141*Math.cos(angle),240+141*Math.sin(angle));ctx.rotate(angle+Math.PI/2);
   const rgb=s.color.slice(1).match(/../g).map(x=>parseInt(x,16)),dark=(rgb[0]*299+rgb[1]*587+rgb[2]*114)/1000<150;
   ctx.fillStyle=used?'#85867d':i===0&&dark?'#fffdf8':'#233d4f';ctx.font=`700 ${label.length>7?20:27}px system-ui`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,0,0,170);
   ctx.fillStyle=used?'#aaa79e':'#fffaf0';ctx.font='22px system-ui';ctx.fillText(used?'✓':'✦',0,-49);ctx.restore();
  });
  ctx.beginPath();ctx.arc(240,240,222,0,Math.PI*2);ctx.strokeStyle='#b38447';ctx.lineWidth=3;ctx.stroke();
  for(let i=0;i<24;i++){const a=i*Math.PI/12;ctx.beginPath();ctx.arc(240+232*Math.cos(a),240+232*Math.sin(a),2.6,0,Math.PI*2);ctx.fillStyle='#fff9df';ctx.fill();}
  ctx.beginPath();ctx.arc(240,240,39,0,Math.PI*2);ctx.fillStyle='#b78c51';ctx.fill();
  ctx.beginPath();ctx.arc(240,237,34,0,Math.PI*2);ctx.fillStyle='#fff8e5';ctx.fill();ctx.strokeStyle='#e5c98f';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#c4803f';ctx.font='30px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('✦',240,238);
 };
 button.onclick=()=>{if(busy||!pool.length)return;busy=true;button.disabled=true;result.textContent='转起来了…';send('wheel-start');
  const bytes=new Uint32Array(1);crypto.getRandomValues(bytes);const index=pool[Math.floor(bytes[0]/4294967296*pool.length)],target=360-(index+.5)*360/s.items.length;
  rotation+=1800+((target-rotation)%360+360)%360;c.style.transform=`rotate(${rotation}deg)`;
  timer=setTimeout(()=>{busy=false;if(s.noRepeat)pool=pool.filter(i=>i!==index);round.push(s.items[index]);const selected=Math.floor((((360-rotation%360)%360)+1e-8)/(360/s.items.length))%s.items.length;
   result.textContent='这次选中：'+s.items[selected];result.dataset.index=String(selected);log.textContent=s.noRepeat?'已抽：'+round.join('、')+'。'+(pool.length?'本轮还剩 '+pool.length+' 个选项':'这一轮抽完了，点“重新开始”恢复选项'):'每次独立抽取，允许重复';button.disabled=!pool.length;
   send('wheel-result',{index:selected,label:s.items[selected],rotation,remaining:pool.length,round:[...round]});paint();
  },matchMedia('(prefers-reduced-motion: reduce)').matches?80:1450);
 };
 window.addEventListener('message',ev=>{if(ev.source===parent&&ev.data?.token===token&&ev.data.type==='wheel-title'&&typeof ev.data.title==='string')document.querySelector('h1').textContent=ev.data.title.slice(0,40);});
 document.querySelector('#reset').onclick=()=>{clearTimeout(timer);busy=false;pool=s.items.map((_,i)=>i);round=[];button.disabled=false;result.textContent='准备好了，转一次吧';result.removeAttribute('data-index');log.textContent=s.noRepeat?'本轮不重复，抽过的选项会变灰':'每次独立抽取，允许重复';paint();send('wheel-reset');};paint();
 send('wheel-ready');
}
export function wheelDocument(settings,token='download'){
 const data=JSON.stringify(settings).replace(/</g,'\\u003c'),key=JSON.stringify(token).replace(/</g,'\\u003c');
 return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'none'; base-uri 'none'; form-action 'none'"><title>${e(settings.title)}</title><style>

*{box-sizing:border-box}
body{margin:0;color:#233d4f;background:radial-gradient(ellipse at 20% 0,#fff9e8 0,transparent 65%),#fbf6ec;font:16px/1.5 system-ui,'Microsoft YaHei',sans-serif;text-align:center}
main{max-width:900px;margin:auto;padding:24px 20px 22px}
h1{font-size:25px;letter-spacing:.04em;margin:0 0 4px}
p{margin:6px 0}
small{color:#536575;font-size:12px}
.wheel{position:relative;isolation:isolate;width:min(75vw,310px);margin:22px auto 32px}
.wheel:before{content:'';position:absolute;z-index:-2;width:42%;height:41%;left:29%;bottom:-8%;background:linear-gradient(100deg,#699bb0,#3e7b9b 70%);border:2px solid #37718b;border-radius:35% 35% 8% 8%;transform:perspective(100px) rotateX(8deg);box-shadow:inset 5px 0 #ffffff35}
.wheel:after{content:'';position:absolute;z-index:-1;width:59%;height:7%;left:20.5%;bottom:-9%;background:linear-gradient(#6896a8,#3f718b);border:2px solid #39718b;border-radius:50% 50% 8px 8px;box-shadow:0 5px 0 #d8c3a1,0 10px 15px #70542b1a}
.rim{position:relative;border:2px solid #b88a4d;border-radius:50%;padding:5px;background:linear-gradient(130deg,#ffe6a6,#d4a45f 50%,#f9d98d);box-shadow:inset 0 0 0 3px #fff2cc,0 6px 0 #b58b55,0 12px 20px #624c2926}
canvas{display:block;width:100%;height:auto;transition:transform 1.4s cubic-bezier(.14,.65,.14,1);border-radius:50%}
.pointer{position:absolute;top:-12px;left:50%;width:30px;height:44px;transform:translateX(-50%);z-index:2;filter:drop-shadow(0 3px 1px #703e2f33)}
.pointer:before{content:'';position:absolute;top:-4px;left:8px;width:14px;height:14px;border-radius:50%;background:#f6d797;border:3px solid #b66e43;z-index:1}
.pointer:after{content:'';display:block;border-left:15px solid transparent;border-right:15px solid transparent;border-top:40px solid #c4644c}
#result{font-size:21px;font-weight:750;margin:14px 0 12px;min-height:32px;color:#315f77}
.actions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
button{font:700 16px system-ui;border-radius:12px;min-height:46px;border:1px solid #d8c5a8;padding:10px 22px;cursor:pointer;color:#506879;background:#fffaf0;box-shadow:0 3px 0 #e0cbaa;transition:transform .15s}
button:hover{transform:translateY(-1px)}
button:active{transform:translateY(2px);box-shadow:none}
#spin{color:white;background:var(--wheel-accent);border-color:var(--wheel-accent);box-shadow:0 3px 0 #294b60;min-width:145px}
button:disabled{opacity:.6;cursor:default;transform:none}
button:focus-visible{outline:3px solid #d68d45;outline-offset:4px}
#log{font-size:12px;min-height:22px;margin:14px auto 0;color:#536575;max-width:270px}
.embedded main{padding:10px 12px 12px}
.embedded h1{font-size:20px;margin-bottom:3px}
.embedded small{display:block;font-size:12px}
.embedded .wheel{width:min(72vw,calc(100vh - 235px),290px);margin:14px auto 25px}
.embedded #result{font-size:18px;min-height:27px;margin:10px 0}
.embedded button{min-height:40px;padding:8px 16px;font-size:14px}
.embedded #log{font-size:12px;min-height:18px;margin-top:10px}
@media(min-width:620px) and (min-aspect-ratio:1.35/1){
 main{display:grid;grid-template-columns:1.1fr 1fr;grid-template-rows:auto auto;align-items:center;column-gap:20px;min-height:100vh;padding:20px 28px}
 .heading{grid-column:2;align-self:end;padding-bottom:10px}
 .wheel{grid-column:1;grid-row:1/3;width:min(40vw,calc(100vh - 100px),350px);margin:10px auto 36px}
 .controls{grid-column:2;align-self:start;padding-top:6px}
 #result{margin:0 0 20px}
 .actions{flex-direction:column;max-width:220px;margin:auto}
 #log{max-width:240px;margin-top:20px}
 .embedded main{padding:20px 24px;column-gap:16px}
 .embedded .wheel{width:min(39vw,calc(100vh - 90px),350px);margin:10px auto 36px}
 .embedded h1{font-size:22px}
 .embedded #result{font-size:19px;margin:0 0 18px}
}
@media(max-height:380px) and (max-width:619px){
 .embedded main{padding:7px 10px}
 .embedded h1{font-size:17px}
 .embedded small{display:none}
 .embedded .wheel{width:min(65vw,calc(100vh - 148px),220px);margin:10px auto 19px}
 .embedded #result{font-size:15px;margin:7px 0}
 .embedded button{min-height:33px;padding:5px 12px;font-size:13px}
 .embedded #log{font-size:10px;margin-top:6px}
}
@media(prefers-reduced-motion:reduce){canvas,button{transition:none}}

</style></head><body class="${token==='download'?'':'embedded'}" style="--wheel-accent:${e(settings.color)}"><main><header class="heading"><h1>${e(settings.title)}</h1><small>固定指针 · 看它停在哪一格</small></header><div class="wheel"><div class="pointer" aria-hidden="true"></div><div class="rim"><canvas width="480" height="480" role="img" aria-label="六个选项：${e(settings.items.join('、'))}"></canvas></div></div><section class="controls" aria-label="转盘操作"><p id="result" role="status" aria-live="polite">准备好了，转一次吧</p><div class="actions"><button id="spin">${e(settings.button||'开始')}</button><button id="reset">重新开始</button></div><p id="log">${settings.noRepeat?'本轮不重复，抽过的选项会变灰':'每次独立抽取，允许重复'}</p></section></main><script>(${runWheel.toString()})(${data},${key})<\/script></body></html>`;
}
