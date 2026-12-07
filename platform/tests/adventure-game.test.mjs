import test from 'node:test';
import assert from 'node:assert/strict';
import {createAdventure} from '../dist/adventure-engine.js';
import {adventureDocument} from '../dist/adventure-game.js';
import {annualProgramSource} from '../dist/annual-programs.js';
import {readDemoRequest} from '../dist/annual-program-lab.js';
const run=(g,seconds,input)=>{for(let i=0;i<Math.ceil(seconds/.05);i++)g.step(.05,input);};

test('贪吃蛇吃星变长，连续按键不能掉头，碰墙结束可重开',()=>{
 const g=createAdventure('snake',{delay:500});g.start();assert.equal(g.turn(-1,0),false);run(g,1.55);assert.equal(g.state.score,1);assert.equal(g.state.body.length,4);assert(!g.state.body.some(p=>p.x===g.state.food.x&&p.y===g.state.food.y));assert(g.turn(0,-1));assert.equal(g.turn(0,1),false);run(g,20);assert.equal(g.state.status,'lost');const score=g.state.score;g.start();assert.equal(g.state.score,0);assert.equal(g.state.best,score);assert.equal(g.state.body.length,3);assert.equal(g.state.effects.length,0);
});
test('贪吃蛇速度设置和暂停真实影响移动',()=>{
 const slow=createAdventure('snake',{delay:500}),fast=createAdventure('snake',{delay:180});slow.start();fast.start();run(slow,.8);run(fast,.8);assert(fast.state.body[0].x>slow.state.body[0].x);slow.pause();const before=structuredClone(slow.state);run(slow,2);assert.deepEqual(slow.state,before);
});
test('迷宫全部能量球和星门可达，门先锁后开，走到门才获胜',()=>{
 const g=createAdventure('maze');g.start();
 const routeTo=goal=>{const start={x:(g.state.hero.x-30)/60,y:(g.state.hero.y-30)/60},seen=new Set([start.x+','+start.y]),queue=[{...start,path:[]}];while(queue.length){const p=queue.shift();if(p.x===goal.x&&p.y===goal.y)return p.path;for(const [x,y]of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=p.x+x,ny=p.y+y,k=nx+','+ny;if(nx<0||nx>=16||ny<0||ny>=9||seen.has(k)||g.walls.some(w=>w[0]===nx&&w[1]===ny))continue;seen.add(k);queue.push({x:nx,y:ny,path:[...p.path,[x,y]]});}}throw Error('任务地点不可达');};
 const walk=goal=>routeTo(goal).forEach(([x,y])=>assert(g.move(x,y)));
 walk(g.portal);assert.notEqual(g.state.status,'won');for(const o of [...g.state.orbs])walk(o);assert.equal(g.state.score,3);assert.equal(g.state.status,'playing');walk(g.portal);assert.equal(g.state.status,'won');assert.equal(g.move(1,0),false);
});
test('迷宫墙体不能穿越，碰墙有反馈且不移动',()=>{
 const g=createAdventure('maze');g.start();const before={...g.state.hero};assert.equal(g.move(0,-1),false);assert.deepEqual(g.state.hero,before);assert(g.state.effects.some(f=>f.kind==='bump'));assert(g.walls.length>60);
});
test('森林子弹实际飞行，命中减少怪物血量，击败后有碎片',()=>{
 const g=createAdventure('forestPlan');g.start();g.state.enemies=[{id:100,x:270,y:270,hp:20,maxHP:60,speed:0,hit:0,boss:false}];g.step(.05);assert.equal(g.state.enemies[0].hp,20);assert.equal(g.state.shots.length,1);run(g,.6);assert.equal(g.state.enemies.length,0);assert.equal(g.state.kills,1);assert(g.state.effects.some(f=>f.kind==='defeat'));
});
test('森林礼物选择期间冻结时间，奖励实际生效，不能重复领取',()=>{
 const g=createAdventure('forestRoles');g.setRole('小飞鸟');g.start();assert.equal(g.state.hearts,4);g.state.stars=[{...g.state.hero},{...g.state.hero}];g.step(.05);assert(g.state.reward);const remaining=g.state.remaining;run(g,4);assert.equal(g.state.remaining,remaining);assert(g.chooseReward('heart'));assert.equal(g.state.hearts,5);assert.equal(g.chooseReward('heart'),false);g.step(.05);assert.equal(g.state.reward,false);assert.equal(g.setRole('团团'),false);
});
test('森林接触伤害有保护时间，支援次数有限，退出或重开不留旧子弹',()=>{
 const g=createAdventure('forestRelease');g.start();g.state.enemies=[{id:10,...g.state.hero,hp:600,maxHP:600,speed:0,hit:0,boss:true}];g.step(.05);assert.equal(g.state.hearts,2);run(g,.5);assert.equal(g.state.hearts,2);assert(g.support());assert(g.support());assert.equal(g.support(),false);g.start();assert.equal(g.state.charges,2);assert.equal(g.state.shots.length+g.state.effects.length,0);assert.equal(g.state.hearts,3);
});
test('完整森林版收星后大王挡门，打败大王才能结束',()=>{
 const g=createAdventure('forestRelease');g.start();Object.assign(g.state,{score:5,rewarded:true,stars:[],enemies:[],hero:{x:870,y:450}});g.step(.05);assert(g.state.enemies.some(e=>e.boss));assert.equal(g.state.status,'playing');g.state.enemies[0].hp=1;g.support();g.step(.05);assert.equal(g.state.status,'won');
});
test('森林移动受障碍阻挡，倒计时结束和重新开始正确',()=>{
 const g=createAdventure('forestScene',{seconds:20});g.start();g.state.hero={x:220,y:150};const x=g.state.hero.x;run(g,.2,{x:1,y:0});assert(g.state.hero.x<x+20);g.state.enemies=[];run(g,21);assert.equal(g.state.status,'lost');g.start();assert.equal(g.state.remaining,20);assert.equal(g.state.status,'playing');assert.equal(g.state.score,0);
});
test('六个课程游戏独立导出，脚本完整、标题转义，不依赖素材网络请求',()=>{
 for(const mode of ['snake','maze','forestPlan','forestRoles','forestScene','forestRelease']){
  const html=annualProgramSource(mode,{title:'</script><img src=x>'});assert(html.includes('data-game="camp-game-v3"'));assert(!html.includes('<img src=x>'));assert(html.includes('&lt;/script&gt;'));for(const [,js]of html.matchAll(/<script>([\s\S]*?)<\/script>/g))assert.doesNotThrow(()=>new Function(js));assert(html.includes('data:image/webp;base64,'));assert(!/src=["']https?:/.test(html));assert(!html.includes('fetch('));
 }
 assert(adventureDocument('forestRelease').includes('纸箱大王'));assert(adventureDocument('forestRoles').includes('小飞鸟'));
});

test('森林项目文字修改改变真实主角、场景与时限，未知要求不会部分执行',()=>{
 const initial={title:'森林探险',color:'#4a8c71',seconds:60},r=readDemoRequest('主角换成小飞鸟，时限改成90秒。场景换成月光森林。',initial,'forestRelease');assert(r.settings);const g=createAdventure('forestRelease',r.settings);g.start();assert.equal(g.state.role,'小飞鸟');assert.equal(g.state.hearts,4);assert.equal(g.state.scene,'月光森林');assert.equal(g.state.remaining,90);assert.equal(initial.seconds,60);
 assert(readDemoRequest('主角换成小飞鸟。加上联网排行榜。',initial,'forestRelease').error);assert(readDemoRequest('场景换成月光森林。',initial,'forestPlan').error);assert(readDemoRequest('时限改成999秒。',initial,'forestRelease').error);
});
import {compactGameProgram,hydrateGameProgram} from '../dist/quality-game-art.js';

test('游戏插画离线保留，交给AI的程序使用短素材标记且能完整还原',()=>{
 for(const mode of ['forestPlan','forestRoles','forestScene','forestRelease','tower']){
  const html=annualProgramSource(mode,{title:'插画游戏'}),compact=compactGameProgram(html);
  assert(compact.length<125000);assert(compact.includes('camp-asset:background'));assert(!compact.includes('data:image/webp;base64,'));assert.equal(hydrateGameProgram(compact),html);
 }
});
