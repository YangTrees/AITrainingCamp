import test from 'node:test';
import assert from 'node:assert/strict';
import {createTowerDefense} from '../dist/tower-defense-engine.js';
import {towerDefenseDocument} from '../dist/tower-defense.js';
import {earthGameDocument} from '../dist/earth-game-document.js';
import {lessonById} from '../dist/course-data.js';
import {initialEarth} from '../dist/earth-classroom-model.js';
import {gameRequest} from '../dist/project-studio-model.js';
const run=(g,seconds)=>{for(let i=0;i<Math.ceil(seconds/.05);i++)g.step(.05);};
const enemy=(id,d=20)=>({id,kind:'paper',d,hp:100,maxHP:100,speed:0,reward:12,leak:1,slow:0,flash:0});

test('塔发射真实飞行子弹，未命中前不直接扣血',()=>{
 const g=createTowerDefense();g.start();g.build(0,'seed');g.nextWave();for(let i=0;i<20&&!g.state.shots;i++)g.step(.05);
 assert.equal(g.state.shots,1);assert.equal(g.state.projectiles.length,1);assert.equal(g.state.enemies[0].hp,g.state.enemies[0].maxHP);
 const x=g.state.projectiles[0].x;g.step(.05);assert.notEqual(g.state.projectiles[0].x,x);run(g,.5);assert(g.state.hits>0);assert(g.state.enemies[0].hp<g.state.enemies[0].maxHP);
});
test('范围伤害命中多个怪物，冰弹让目标减速',()=>{
 for(const type of ['star','frost']){const g=createTowerDefense();g.start();g.build(0,type);Object.assign(g.state,{status:'wave',wave:1,queue:['paper'],spawnIn:100,enemies:[enemy(100,20),enemy(101,30)]});run(g,1);if(type==='star')assert(g.state.enemies.every(e=>e.hp<100));else assert(g.state.enemies.some(e=>e.slow>0));}
 const slow=createTowerDefense();slow.start();Object.assign(slow.state,{status:'wave',wave:1,queue:['paper'],spawnIn:100,enemies:[{...enemy(1),speed:66,slow:2}]});run(slow,1);assert(slow.state.enemies[0].d<60);
});
test('金币、升级、收回和满级限制实际生效，不会重复领金币',()=>{
 const g=createTowerDefense();g.start();assert(g.build(0,'seed'));assert.equal(g.state.coins,170);assert.equal(g.build(0,'star'),false);assert.equal(g.state.coins,170);assert(g.upgrade(0));assert(g.stats(g.towerAt(0)).damage>22);assert.equal(g.upgrade(0),false);assert(g.sell(0));assert.equal(g.towerAt(0),undefined);assert(g.state.coins>100);
 Object.assign(g.state,{status:'wave',wave:1,spawnIn:100,queue:['paper'],enemies:[{...enemy(50),hp:1}]});const before=g.state.coins;g.support();const reward=g.state.coins;assert.equal(reward,before+12);g.support();assert.equal(g.state.coins,reward);
});
test('暂停冻结移动和弹道，星光支援次数有限，重新开始清空整局',()=>{
 const g=createTowerDefense();g.start();g.build(0,'seed');g.nextWave();run(g,.3);g.pause();const before=structuredClone(g.state);run(g,3);assert.deepEqual(g.state,before);g.pause();g.support();g.support();assert.equal(g.state.charges,0);assert.equal(g.support(),false);g.start();assert.equal(g.state.wave,0);assert.equal(g.state.coins,240);assert.equal(g.state.lives,10);assert.equal(g.state.charges,2);assert.equal(g.state.projectiles.length+g.state.towers.length+g.state.enemies.length,0);
});
test('不建塔会失守；可通过普通建塔升级策略守完六波，包含大王',()=>{
 const lose=createTowerDefense();lose.start();for(let i=0;i<10000&&lose.state.status!=='lost';i++){if(lose.state.status==='build')lose.nextWave();lose.step(.05);}assert.equal(lose.state.status,'lost');assert.equal(lose.state.lives,0);assert.equal(lose.nextWave(),false);
 const g=createTowerDefense();g.start();const plan=[[0,'seed'],[3,'star'],[1,'frost'],[5,'star'],[6,'seed'],[2,'seed'],[4,'frost']];let sawBoss=false;
 for(let i=0;i<10000&&!['won','lost'].includes(g.state.status);i++){
  for(const [pad,type]of plan)if(!g.towerAt(pad)&&g.state.coins>=g.types[type].cost)g.build(pad,type);
  for(const pad of [0,3,5,6,1,2,4]){const t=g.towerAt(pad);if(t&&t.level<3&&g.state.coins>=g.upgradeCost(t))g.upgrade(pad);}
  if(g.state.status==='build')g.nextWave();g.step(.05);sawBoss||=g.state.enemies.some(e=>e.kind==='boss');
 }assert.equal(g.state.status,'won');assert.equal(g.state.wave,6);assert(sawBoss);assert(g.state.lives>0);assert(g.state.shots>100);assert(g.state.hits>100);
});
test('击败各类怪物只播放一次碎片效果，命中未击败和逃脱不播放',()=>{
 for(const kind of ['paper','swift','armor','boss']){
  const g=createTowerDefense();g.start();Object.assign(g.state,{status:'wave',wave:1,spawnIn:100,queue:['paper'],enemies:[{...enemy(77,240),kind,hp:76}]});
  g.support();assert.equal(g.state.effects.filter(f=>f.kind==='defeat').length,0);
  const before=g.state.coins;g.support();const effects=g.state.effects.filter(f=>f.kind==='defeat');assert.equal(effects.length,1);assert.equal(g.state.coins,before+12);assert.equal(g.state.kills,1);assert.equal(effects[0].creature,kind);assert.deepEqual({x:effects[0].x,y:effects[0].y},g.point(240));assert(effects[0].max>=1);g.step(.05);assert.equal(g.state.effects.filter(f=>f.kind==='defeat').length,1);
 }
 const escape=createTowerDefense();escape.start();Object.assign(escape.state,{status:'wave',wave:1,queue:['paper'],spawnIn:100,enemies:[{...enemy(1,escape.total-1),speed:100}]});escape.step(.05);assert.equal(escape.state.kills,0);assert.equal(escape.state.coins,240);assert.equal(escape.state.effects.filter(f=>f.kind==='defeat').length,0);assert.equal(escape.state.lives,9);
});

test('最后一只被击败后效果继续播放并清空，暂停冻结效果，重开立即清空',()=>{
 for(const wave of [1,6]){
  const g=createTowerDefense();g.start();Object.assign(g.state,{status:'wave',wave,queue:[],spawnIn:100,enemies:[{...enemy(1,80),hp:1}]});g.support();g.step(.05);assert.equal(g.state.status,wave===6?'won':'build');assert(g.state.effects.some(f=>f.kind==='defeat'));run(g,2);assert.equal(g.state.effects.length+g.state.labels.length,0);
 }
 const g=createTowerDefense();g.start();Object.assign(g.state,{status:'wave',wave:1,queue:['paper'],spawnIn:100,enemies:[{...enemy(1),hp:1}]});g.support();g.pause();const effects=structuredClone(g.state.effects);run(g,2);assert.deepEqual(g.state.effects,effects);g.start();assert.equal(g.state.effects.length+g.state.labels.length,0);
});

test('飞行子弹击败怪物时生成原地碎片效果',()=>{
 const g=createTowerDefense();g.start();g.build(0,'seed');Object.assign(g.state,{status:'wave',wave:1,queue:['paper'],spawnIn:100,enemies:[{...enemy(100,100),hp:1}]});run(g,.7);assert(g.state.shots>0);assert.equal(g.state.kills,1);const f=g.state.effects.find(f=>f.kind==='defeat');assert(f);assert.equal(f.enemyId,100);assert.equal(f.creature,'paper');assert.deepEqual({x:f.x,y:f.y},g.point(100));
});

test('自然语言修改改变真实开局规则，混入不支持的要求时整条不执行',()=>{
 const l=lessonById('earth-16'),m=initialEarth(l).model,before=structuredClone(m.settings),r=gameRequest(l,'初始金币改成300，怪物慢一点。波数改成4。',m.settings);
 assert(r.settings);const g=createTowerDefense(r.settings);g.start();assert.equal(g.state.coins,300);assert.equal(g.rules.speed,.75);assert.equal(g.rules.waves,4);assert.deepEqual(m.settings,before);
 assert(gameRequest(l,'初始金币改成300。加一个联网排行榜。',m.settings).error);assert(gameRequest(l,'波数改成99。',m.settings).error);assert(gameRequest(l,'初始金币改成99999。',m.settings).error);
});
test('下载游戏为独立完整文档，脚本闭合、标题安全，课堂使用实际射击作为试玩证据',async()=>{
 const source=towerDefenseDocument({title:'</script><img src=x>',startingCoins:300});assert(!source.includes('<img src=x>'));assert(source.includes('&lt;/script&gt;'));for(const [,js]of source.matchAll(/<script>([\s\S]*?)<\/script>/g))assert.doesNotThrow(()=>new Function(js));
 const l=lessonById('earth-16'),html=await earthGameDocument(l,initialEarth(l).model,'probe-token');assert.match(html,/data-game="tower-defense-v2"/);assert.match(html,/tower-shot/);assert.match(html,/connect-src 'none'/);assert(!html.includes('canvas{width:min(100%,calc(166.667vh'));
});
