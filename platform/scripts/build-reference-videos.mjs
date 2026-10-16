import {chromium} from '@playwright/test';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import path from 'node:path';
import {writeFile} from 'node:fs/promises';
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const page=await browser.newPage();await page.setContent('<canvas width="640" height="360"></canvas>');
await page.evaluate(()=>{
 const c=document.querySelector('canvas'),x=c.getContext('2d');
 const ellipse=(cx,cy,rx,ry,color)=>{x.fillStyle=color;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);x.fill();};
 const hero=(cx,cy,t,action)=>{ellipse(cx,cy+69,63,13,'#456c4320');const g=x.createRadialGradient(cx-30,cy-40,6,cx,cy,85);g.addColorStop(0,'#beeeb8');g.addColorStop(1,'#72bc92');ellipse(cx,cy,58,64,g);ellipse(cx-20,cy-68,22,12,'#70b68d');ellipse(cx+12,cy-72,24,11,'#8aca96');ellipse(cx-21,cy-7,7,9,'#33584b');ellipse(cx+22,cy-7,7,9,'#33584b');ellipse(cx-35,cy+13,11,6,'#eab9a3');ellipse(cx+35,cy+13,11,6,'#eab9a3');x.strokeStyle='#f0a35e';x.lineWidth=10;x.beginPath();x.moveTo(cx-45,cy+5);x.lineTo(cx+40,cy+38);x.stroke();x.fillStyle='#e9a561';x.fillRect(cx+17,cy+24,36,27);x.strokeStyle='#4f9079';x.lineWidth=15;x.lineCap='round';x.beginPath();x.moveTo(cx+48,cy-8);const a=action==='wave'?Math.sin(t*7)*.4-.8:action==='collect'?Math.sin(t*3)*.8:.3;x.lineTo(cx+63+Math.sin(a)*16,cy-22+Math.cos(a)*25);x.stroke();x.strokeStyle='#426d53';x.lineWidth=3;x.beginPath();x.arc(cx+1,cy+8,12,.15,Math.PI-.15);x.stroke();};
 const bird=(cx,cy,t)=>{ellipse(cx,cy,15,9,'#8eb7c6');x.strokeStyle='#6794aa';x.lineWidth=4;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx-10,cy-15+Math.sin(t*10)*10);x.stroke();};
 const flower=(cx,cy)=>{for(let i=0;i<5;i++)ellipse(cx+Math.cos(i*1.256)*7,cy+Math.sin(i*1.256)*7,5,5,'#efb1b2');ellipse(cx,cy,4,4,'#e8c873');};
 const bottle=(cx,cy)=>{x.fillStyle='#a6d5dd';x.fillRect(cx-12,cy-23,24,42);x.fillStyle='#71b5bd';x.fillRect(cx-7,cy-31,14,10);x.fillStyle='#d2eee9';x.fillRect(cx-9,cy-6,18,10);};
 window.drawFrame=(kind,t,duration,part=-1)=>{
  x.fillStyle='#faf5e6';x.fillRect(0,0,640,360);x.fillStyle='#e0ecd0';x.fillRect(0,255,640,105);ellipse(500,72,30,30,'#efcd83');
  const scene=part>=0?part:Math.min(4,Math.floor(t/duration*(kind==='spring'?4:5)));
  if(kind==='wave'){hero(320,198,t,'wave');}
  else if(kind==='city'){x.fillStyle='#c9dce0';x.fillRect(180,140,92,135);x.fillStyle='#debda2';x.fillRect(355,170,85,105);x.fillStyle='#80b597';x.fillRect(342,154,110,18);x.strokeStyle='#b4c5bf';x.lineWidth=9;x.beginPath();x.moveTo(110,138);x.lineTo(520,116);x.stroke();const bus=130+t/duration*360;x.fillStyle='#99cfb0';x.fillRect(bus,104,70,27);x.fillStyle='#e2f4e9';x.fillRect(bus+8,110,40,12);ellipse(bus+12,134,7,7,'#738b76');ellipse(bus+55,134,7,7,'#738b76');}
  else if(kind==='spring'){
   if(scene===0){x.fillStyle='#e2cbb8';x.fillRect(155,235,245,30);hero(275,205,0,'idle');}
   if(scene===1){hero(235,220,t,'idle');bird(390+Math.sin(t*2)*48,115,t);bird(470+Math.sin(t*2+.8)*45,151,t);}
   if(scene===2){x.fillStyle='#899fba';x.fillRect(0,0,640,360);ellipse(520,60,20,20,'#fff1c0');x.strokeStyle='#d8e6eb';x.lineWidth=3;for(let i=0;i<24;i++){const yy=(i*29+t*100)%370;x.beginPath();x.moveTo((i*43)%640,yy);x.lineTo((i*43)%640-8,yy+18);x.stroke();}hero(280,245,0,'idle');}
   if(scene===3){hero(260,200,t,'idle');for(let i=0;i<12;i++)flower(360+(i%4)*32+Math.sin(t+i)*9,150+(i*19+t*15)%150);}
  }else if(kind==='space'){x.fillStyle='#dbe5ef';x.fillRect(0,0,640,360);for(let i=0;i<16;i++)ellipse((i*79)%640,(i*37)%290,2,2,'#fff');ellipse(530,140,60,60,'#ebc4ad');const bus=80+t/duration*410;x.fillStyle='#b5d9c1';x.fillRect(bus,165,110,55);ellipse(bus+55,160,55,24,'#b5d9c1');x.fillStyle='#eef5e6';x.fillRect(bus+15,171,70,23);ellipse(bus+25,222,10,10,'#91aea0');ellipse(bus+84,222,10,10,'#91aea0');}
  else if(kind==='invention'){hero(165,215,t,'wave');const cx=310+Math.sin(t*2)*35;x.fillStyle='#8fbfc5';x.fillRect(cx,226,65,42);ellipse(cx+12,275,10,10,'#6b8f88');ellipse(cx+53,275,10,10,'#6b8f88');x.fillStyle='#ddac77';x.fillRect(470,215,65,73);bottle(cx+35,212);}
  else {x.fillStyle='#a6d0d8';x.fillRect(0,286,640,74);x.strokeStyle='#7fb8c0';x.lineWidth=3;for(let i=0;i<6;i++){x.beginPath();x.moveTo(30+i*100,310+Math.sin(t*2+i)*8);x.lineTo(86+i*100,310+Math.sin(t*2+i)*8);x.stroke();}hero(230,213,t,scene===1?'wave':scene===2?'collect':'idle');if(scene===0||scene===1)bottle(410,270);if(scene===2)bottle(290,220-35*Math.sin(Math.min(1,t/duration)*Math.PI/2));if(scene===3){x.fillStyle='#deb283';x.fillRect(375,220,60,66);bottle(405,236);}if(scene===4){flower(420,270);flower(465,257);hero(470,210,t,'wave');}}
  x.fillStyle='#fffdf4';x.fillRect(0,326,640,34);x.fillStyle='#8b816b';x.font='13px sans-serif';x.textAlign='center';x.fillText('课堂预制动画参考 · 非实时AI生成',320,348);
  return c.toDataURL('image/png').split(',')[1];
 };
});
async function video(name,kind,duration,part=-1){
 const target=path.resolve('dist/assets/'+name+'.webm');
 const p=spawn('C:/ffmpeg/bin/ffmpeg.exe',['-y','-loglevel','error','-f','image2pipe','-vcodec','png','-framerate','12','-i','pipe:0','-an','-c:v','libvpx-vp9','-crf','38','-b:v','0','-pix_fmt','yuv420p',target],{stdio:['pipe','ignore','pipe'],windowsHide:true});let error='';p.stderr.on('data',b=>error+=b);const finished=new Promise((resolve,reject)=>{p.once('error',reject);p.once('close',code=>code===0?resolve():reject(Error(error)));});
 for(let i=0;i<duration*12;i++){const data=await page.evaluate(({kind,t,duration,part})=>window.drawFrame(kind,t,duration,part),{kind,t:i/12,duration,part});if(!p.stdin.write(Buffer.from(data,'base64')))await once(p.stdin,'drain');}p.stdin.end();await finished;console.log(name+' '+duration+'s');
}
try{for(const [n,kind,duration] of [[21,'wave',6],[22,'city',6],[23,'spring',6],[24,'spring',16],[25,'space',6],[26,'invention',10],[27,'river',20],[28,'river',20]])await video('annual-video-'+n,kind,duration,n===23?1:-1);for(let i=0;i<4;i++)await video('annual-clip-spring-'+(i+1),'spring',4,i);for(let i=0;i<5;i++)await video('annual-clip-river-'+(i+1),'river',4,i);await writeFile('artifacts/annual-reference-videos.md','# 课堂动画参考\n\n本组WebM由本地Canvas逐帧绘制并经FFmpeg编码，用于视频播放、顺序与剪辑教学。不是大模型生成视频，画面与页面均有明确说明。真实AI视频生成待后续工具集成。\n');}finally{await browser.close();}
