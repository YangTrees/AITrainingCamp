// Portable game rules shared by the classroom, downloads and regression tests.
export function createAdventure(mode,options={}){
 const snake=mode==='snake'||mode==='rescue',maze=mode==='maze',forest=!snake&&!maze;
 const roleChoice=['forestRoles','forestScene','forestRelease','roles'].includes(mode),sceneChoice=['forestScene','forestRelease'].includes(mode),final=mode==='forestRelease';
 const clamp=(v,a,b,f)=>Number.isFinite(Number(v))?Math.max(a,Math.min(b,Number(v))):f;
 const rules={delay:clamp(options.delay,150,700,280)/1000,seconds:clamp(options.seconds,20,180,60),goal:5,roleChoice,sceneChoice,final};
 const cols=snake?24:16,rows=snake?13:9,cell=snake?40:60;
 const labyrinth=()=>{const floor=new Set(['1,1']);let seed=37;const carve=(x,y)=>{const dirs=[[2,0],[-2,0],[0,2],[0,-2]];for(let i=3;i>0;i--){seed=(seed*1664525+1013904223)>>>0;const j=seed%(i+1);[dirs[i],dirs[j]]=[dirs[j],dirs[i]];}for(const [dx,dy]of dirs){const nx=x+dx,ny=y+dy;if(nx<1||nx>13||ny<1||ny>7||floor.has(nx+','+ny))continue;floor.add((x+dx/2)+','+(y+dy/2));floor.add(nx+','+ny);carve(nx,ny);}};carve(1,1);floor.add('14,7');return Array.from({length:144},(_,i)=>[i%16,Math.floor(i/16)]).filter(([x,y])=>!floor.has(x+','+y));};
 const walls=maze?labyrinth():sceneChoice?[[4,2],[4,3],[9,5],[10,5],[7,1],[7,2],[3,6],[12,2]]:[];
 const orbs=[{x:3,y:1},{x:9,y:5},{x:13,y:3}],portal={x:14,y:7};
 const state={status:'ready',paused:false,time:0,score:0,best:0,hearts:3,remaining:rules.seconds,role:roleChoice&&options.role==='小飞鸟'?'小飞鸟':'团团',scene:sceneChoice&&options.scene==='月光森林'?'月光森林':'森林',hero:{x:90,y:270},body:[],previous:[],direction:[1,0],turns:[],food:null,accumulator:0,orbs:[],stars:[],enemies:[],shots:[],effects:[],reward:false,rewarded:false,fast:false,hurt:0,cooldown:0,charges:2,bossSpawned:false,kills:0,message:'准备好，开始这次冒险。'};
 let nextId=1;
 const burst=(x,y,kind='star',large=false)=>state.effects.push({id:nextId++,x,y,kind,life:large?1.3:.85,max:large?1.3:.85,large});
 const setRole=name=>{if(state.status==='playing'||!roleChoice||!['团团','小飞鸟'].includes(name))return false;state.role=name;return true;};
 const setScene=name=>{if(state.status==='playing'||!sceneChoice||!['森林','月光森林'].includes(name))return false;state.scene=name;return true;};
 const freeFood=()=>{const free=[];for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)if(!state.body.some(p=>p.x===x&&p.y===y))free.push({x,y});return free[Math.floor(Math.random()*free.length)]||null;};
 const blocked=(x,y,r=18)=>x<r||x>960-r||y<r||y>540-r||walls.some(([wx,wy])=>x+r>wx*60+6&&x-r<(wx+1)*60-6&&y+r>wy*60+6&&y-r<(wy+1)*60-6);
 const finish=(status,message)=>{state.status=status;state.message=message;state.reward=false;state.turns=[];if(snake)state.accumulator=0;};
 function start(){const best=state.best,role=state.role,scene=state.scene;Object.assign(state,{status:'playing',paused:false,time:0,score:0,best,hearts:role==='小飞鸟'?4:3,remaining:rules.seconds,role,scene,hero:{x:90,y:maze?90:270},body:[{x:5,y:6},{x:4,y:6},{x:3,y:6}],previous:[],direction:[1,0],turns:[],food:{x:8,y:6},accumulator:0,orbs:orbs.map(p=>({...p})),stars:[{x:240,y:110},{x:500,y:210},{x:780,y:110},{x:220,y:440},{x:750,y:440}],enemies:[],shots:[],effects:[],reward:false,rewarded:false,fast:false,hurt:0,cooldown:0,charges:2,bossSpawned:false,kills:0,message:snake?'吃到星星会变长，注意别碰墙。':maze?'找齐三颗能量球，再去星门。':'收齐五颗星，走向右下角的星门。'});nextId=1;if(snake)state.previous=state.body.map(p=>({...p}));if(forest)for(const [x,y]of [[760,300],[550,470],[880,80]])spawn(x,y);return true;}
 function spawn(x,y,boss=false){state.enemies.push({id:nextId++,x,y,hp:boss?240:60,maxHP:boss?240:60,speed:boss?43:35,hit:0,boss});}
 function turn(x,y){if(!snake||state.status!=='playing'||state.paused||Math.abs(x)+Math.abs(y)!==1)return false;const last=state.turns.at(-1)||state.direction;if(x===-last[0]&&y===-last[1]||x===last[0]&&y===last[1]||state.turns.length>=2)return false;state.turns.push([x,y]);return true;}
 function snakeStep(){const direction=state.turns.shift()||state.direction,head={x:state.body[0].x+direction[0],y:state.body[0].y+direction[1]},eat=state.food&&head.x===state.food.x&&head.y===state.food.y;state.direction=direction;
  if(head.x<0||head.x>=cols||head.y<0||head.y>=rows||(eat?state.body:state.body.slice(0,-1)).some(p=>p.x===head.x&&p.y===head.y)){burst(state.body[0].x*40+20,state.body[0].y*40+20,'bump');finish('lost','碰到了！再开一局，试试提前转弯。');return;}
  state.previous=state.body.map(p=>({...p}));state.body.unshift(head);if(eat){state.score++;state.best=Math.max(state.best,state.score);burst(head.x*40+20,head.y*40+20,'star');state.food=freeFood();if(!state.food)finish('won','整片星空都被你点亮了！');else state.message='吃到一颗星！身体又长了一格。';}else state.body.pop();
 }
 function move(x,y){if(snake)return turn(x,y);if(!maze||state.status!=='playing'||state.paused||Math.abs(x)+Math.abs(y)!==1)return false;const a=state.hero,p={x:a.x+x*60,y:a.y+y*60};if(blocked(p.x,p.y,22)){burst(a.x+x*20,a.y+y*20,'bump');state.message='这里有墙，换一条路。';return false;}state.hero=p;const i=state.orbs.findIndex(o=>o.x*60+30===p.x&&o.y*60+30===p.y);if(i>=0){state.orbs.splice(i,1);state.score++;burst(p.x,p.y,'orb');state.message=state.score===3?'星门打开了，向右下角出发！':'找到能量球了，还差 '+(3-state.score)+' 颗。';}
  if(p.x===portal.x*60+30&&p.y===portal.y*60+30){if(state.score===3)finish('won','星门救援成功！三颗能量球全部找齐。');else{state.message='星门还锁着，先找齐三颗能量球。';burst(p.x,p.y,'bump');}}return true;
 }
 function damage(en,amount){if(en.hp<=0)return;en.hp-=amount;en.hit=.12;if(en.hp<=0){state.kills++;burst(en.x,en.y,'defeat',en.boss);state.message=en.boss?'纸箱大王倒下了，星门已打开！':'击退一只纸团怪！';}}
 function support(){if(!forest||state.status!=='playing'||state.paused||state.reward||!state.charges)return false;state.charges--;for(const en of state.enemies)if(Math.hypot(en.x-state.hero.x,en.y-state.hero.y)<280)damage(en,85);burst(state.hero.x,state.hero.y,'shield',true);state.hurt=1.5;return true;}
 function chooseReward(kind){if(!state.reward||!['speed','heart'].includes(kind))return false;if(kind==='speed')state.fast=true;else state.hearts++;state.reward=false;state.message=kind==='speed'?'轻巧靴到手，跑得更快了！':'多了一颗心，继续出发！';return true;}
 function pause(){if(state.status!=='playing')return false;state.paused=!state.paused;return true;}
 function step(delta,input={x:0,y:0}){const dt=Math.min(.1,Math.max(0,delta));if(!Number.isFinite(dt)||state.paused||state.reward)return;state.time+=dt;for(const f of state.effects)f.life-=dt;state.effects=state.effects.filter(f=>f.life>0);if(state.status!=='playing')return;
  if(snake){state.accumulator+=dt;while(state.accumulator>=rules.delay&&state.status==='playing'){state.accumulator-=rules.delay;snakeStep();}return;}if(maze)return;
  state.remaining=Math.max(0,state.remaining-dt);if(state.remaining===0){finish('lost','时间到了！换条路线再出发。');return;}
  const hero=state.hero,length=Math.hypot(input.x,input.y)||1,speed=(state.role==='小飞鸟'?205:165)*(state.fast?1.35:1),dx=input.x/length*speed*dt,dy=input.y/length*speed*dt;
  if(!blocked(hero.x+dx,hero.y))hero.x+=dx;if(!blocked(hero.x,hero.y+dy))hero.y+=dy;state.hurt=Math.max(0,state.hurt-dt);state.cooldown-=dt;
  for(let i=state.stars.length-1;i>=0;i--)if(Math.hypot(hero.x-state.stars[i].x,hero.y-state.stars[i].y)<29){const p=state.stars.splice(i,1)[0];state.score++;burst(p.x,p.y);state.message='找到第 '+state.score+' 颗星！';}
  if(state.score>=2&&!state.rewarded){state.rewarded=true;state.reward=true;state.message='选一件探险礼物，再继续。';return;}
  if(final&&state.score>=5&&!state.bossSpawned){state.bossSpawned=true;spawn(810,310,true);state.message='纸箱大王挡住了星门，边走边躲，让星光弹击败它！';}
  for(const en of state.enemies){if(en.hp<=0)continue;en.hit=Math.max(0,en.hit-dt);const dist=Math.hypot(hero.x-en.x,hero.y-en.y)||1,xx=(hero.x-en.x)/dist*en.speed*dt,yy=(hero.y-en.y)/dist*en.speed*dt;if(!blocked(en.x+xx,en.y,17))en.x+=xx;if(!blocked(en.x,en.y+yy,17))en.y+=yy;if(dist<(en.boss?45:30)&&!state.hurt){state.hearts--;state.hurt=1.5;burst(hero.x,hero.y,'bump');state.message='碰到怪物了，快走开！';if(state.hearts<=0){finish('lost','爱心用完了，下次试着边走边躲。');return;}}}
  const target=state.enemies.filter(en=>en.hp>0&&Math.hypot(en.x-hero.x,en.y-hero.y)<340).sort((a,b)=>Math.hypot(a.x-hero.x,a.y-hero.y)-Math.hypot(b.x-hero.x,b.y-hero.y))[0];
  if(target&&state.cooldown<=0){state.cooldown=.48;state.shots.push({id:nextId++,x:hero.x,y:hero.y,target:target.id,life:1.8});}
  for(const shot of state.shots){shot.life-=dt;const en=state.enemies.find(e=>e.id===shot.target&&e.hp>0);if(!en){shot.life=0;continue;}const dist=Math.hypot(en.x-shot.x,en.y-shot.y);if(dist<390*dt+10){damage(en,20);shot.life=0;}else{shot.x+=(en.x-shot.x)/dist*390*dt;shot.y+=(en.y-shot.y)/dist*390*dt;}}
  state.shots=state.shots.filter(p=>p.life>0);state.enemies=state.enemies.filter(en=>en.hp>0);const gateOpen=state.score>=5&&(!final||state.bossSpawned&&!state.enemies.some(en=>en.boss));if(gateOpen&&Math.hypot(hero.x-870,hero.y-450)<36)finish('won','森林探险成功！五颗星都带回来了。');
 }
 return {state,rules,mode,snake,maze,forest,cols,rows,cell,walls,portal,start,move,turn,step,pause,support,chooseReward,setRole,setScene,blocked};
}
