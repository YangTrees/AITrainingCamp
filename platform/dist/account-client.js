// 学员账号前端：登录页、个人中心、课程访问判断。
// 静态课堂版没有账号服务，/api/auth/me 不可达时自动降级为「课堂体验版」，不拦截课程。
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const state={available:null,user:null,loading:false,error:''};
const dispatch=()=>window.dispatchEvent(new Event('camp-account'));

export function accountState(){return state;}
export function accountUser(){return state.user;}
export function accountAvailable(){return state.available;}

export function canAccessLesson(number){
 if(state.available!==true)return true; // 账号状态未知或静态版：先不拦，避免首屏误锁
 if(!state.user)return false;
 if(state.user.role==='admin'||state.user.accountType==='full')return true;
 const allowed=state.user.allowedLessons;
 return allowed==='all'||(Array.isArray(allowed)&&allowed.includes(Number(number)));
}

export function accessHint(number){
 if(state.available!==true)return '';
 if(!state.user)return '登录后即可学习这一课';
 if(state.user.accountType==='trial')return `第 ${number} 课不在试用范围（试用可学第 ${(state.user.allowedLessons||[]).join('、')} 课）`;
 return '需要正式账号才能学习这一课';
}

async function readJson(response){try{return await response.json();}catch{return {};}}

export async function initAccount(){
 if(state.loading)return state;
 state.loading=true;
 try{
  const response=await fetch('/api/auth/me',{credentials:'same-origin',cache:'no-store'});
  if(response.ok){
   // 静态站点常把未知路径回退成 index.html（200 HTML）；必须按内容类型判断，
   // 否则会被误判成「有账号服务但未登录」，把所有课程锁死。
   const type=response.headers.get('content-type')||'';
   if(!/json/i.test(type)){state.available=false;state.user=null;state.error='';}
   else{const data=await readJson(response);state.user=data.user||null;state.available=true;state.error='';}
  }
  else if(response.status===401){state.user=null;state.available=true;state.error='';}
  else if([404,405,501,502,503].includes(response.status)){state.available=false;state.user=null;state.error='';}
  else {const data=await readJson(response);state.available=true;state.user=null;state.error=data.message||'';}
 }catch{state.available=false;state.user=null;state.error='';}
 finally{state.loading=false;dispatch();}
 return state;
}

export async function login(username,password){
 const response=await fetch('/api/auth/login',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({username,password})});
 const data=await readJson(response);
 if(!response.ok)throw Error(data.message||'登录没有完成，请稍后再试');
 state.user=data.user||null;state.available=true;dispatch();
 return state.user;
}

export async function logout(){
 try{await fetch('/api/auth/logout',{method:'POST',credentials:'same-origin'});}catch{}
 state.user=null;state.available=true;dispatch();
}

export async function changePassword(currentPassword,password){
 const response=await fetch('/api/auth/password',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({currentPassword,password})});
 const data=await readJson(response);
 if(!response.ok)throw Error(data.message||'密码没有改成功');
 await initAccount();
 return true;
}

export function accountSlot(){
 if(state.available===false)return `<span class="badge amber">课堂体验版</span><span class="avatar"><img src="./assets/brand/diandian.webp" alt="点点"></span><span>小小创作者</span>`;
 if(state.available===null)return `<span class="account-pending">正在确认账号…</span>`;
 if(!state.user)return `<a class="account-link" href="#login">登录 <span aria-hidden="true">↗</span></a>`;
 const label=state.user.role==='admin'?'管理员':state.user.accountType==='full'?'正式账号':'试用账号';
 const badge=state.user.role==='admin'||state.user.accountType==='full'?'green':'amber';
 return `<a class="account-link" href="#account"><span class="avatar"><img src="./assets/brand/diandian.webp" alt=""></span><span>${esc(state.user.displayName)}</span><span class="badge ${badge}">${label}</span></a>`;
}

export function loginMarkup(){
 if(state.available===false)return `<section class="account-page"><div class="account-card"><h1>这一版没有账号功能</h1><p>当前是静态课堂版：没有账号服务，课程和作品都照常可用。</p><p>要用学员账号，请部署「宝塔完整版」，再在 <code>/admin</code> 建号。</p><a class="btn primary" href="#courses">回到课程 →</a></div></section>`;
 return `<section class="account-page"><div class="account-card"><span class="account-kicker">同学，欢迎回来</span><h1>登录学习空间</h1><p>用老师发给你的账号登录，就能进入这一学期的课程，作品和进度仍然保存在这台电脑上。</p><form class="account-form" data-login-form><label>账号<input name="username" autocomplete="username" required></label><label>密码<input name="password" type="password" autocomplete="current-password" required></label><button class="btn primary" type="submit">登录</button><p class="account-status" data-login-status role="status"></p></form><p class="account-help">还没有账号？请找课程老师开通；账号与有效期由老师统一管理。</p><a class="account-back" href="#courses">先随便看看课程 →</a></div></section>`;
}

export function accountMarkup(){
 if(state.available===false)return `<section class="account-page"><div class="account-card"><h1>这一版没有账号功能</h1><p>静态课堂版不提供登录，学习进度仍保存在当前浏览器。</p><a class="btn primary" href="#courses">回到课程 →</a></div></section>`;
 if(!state.user)return `<section class="account-page"><div class="account-card"><h1>请先登录</h1><p>登录后可以查看自己的账号类型与到期时间。</p><a class="btn primary" href="#login">去登录 →</a></div></section>`;
 const user=state.user,full=user.role==='admin'||user.accountType==='full';
 const expires=user.fullAccessExpiresAt?new Date(user.fullAccessExpiresAt).toLocaleDateString('zh-CN'):null;
 const days=user.fullAccessExpiresAt?Math.ceil((Date.parse(user.fullAccessExpiresAt)-Date.now())/86400000):null;
 const typeText=user.role==='admin'?'管理员':user.accountType==='full'?'正式账号':'试用账号';
 const accessText=full?'全部 32 课':`试用可学第 ${(user.allowedLessons||[]).join('、')} 课`;
 return `<section class="account-page"><div class="account-card"><span class="account-kicker">我的账号</span><h1>${esc(user.displayName)}</h1><dl class="account-facts"><div><dt>账号</dt><dd>${esc(user.username)}</dd></div><div><dt>类型</dt><dd><span class="badge ${full?'green':'amber'}">${typeText}</span></dd></div><div><dt>可进入</dt><dd>${esc(accessText)}</dd></div>${full&&expires?`<div><dt>到期</dt><dd>${esc(expires)}${days===null?'':days<0?'（已过期）':`（剩 ${days} 天）`}</dd></div>`:'<div><dt>到期</dt><dd>长期有效</dd></div>'}</dl><details class="account-password"><summary>修改密码</summary><form class="account-form" data-password-form><label>当前密码<input name="currentPassword" type="password" autocomplete="current-password" required></label><label>新密码（至少8位）<input name="password" type="password" minlength="8" autocomplete="new-password" required></label><button class="btn" type="submit">保存新密码</button><p class="account-status" data-password-status role="status"></p></form></details><div class="account-actions"><button class="btn" type="button" data-logout>退出登录</button><a class="btn" href="#courses">回到课程</a></div><p class="account-help">学习进度和作品保存在这台设备上；换电脑或清除浏览器数据后不会自动同步，可在「我的作品」里下载备份。</p></div></section>`;
}

export function mountLoginPage(root,{go}={}){
 const form=root.querySelector('[data-login-form]');
 if(!form)return;
 const status=form.querySelector('[data-login-status]');
 form.addEventListener('submit',async event=>{
  event.preventDefault();
  const data=new FormData(form);
  status.textContent='正在登录…';status.classList.remove('ok');
  try{
   await login(data.get('username'),data.get('password'));
   status.textContent='登录成功，正在回到课程…';status.classList.add('ok');
   if(go)go('courses');
  }catch(error){status.textContent=error.message;status.classList.remove('ok');}
 });
}

export function mountAccountPage(root,{go}={}){
 const logoutButton=root.querySelector('[data-logout]');
 if(logoutButton)logoutButton.addEventListener('click',async()=>{await logout();if(go)go('login');});
 const form=root.querySelector('[data-password-form]');
 if(!form)return;
 const status=form.querySelector('[data-password-status]');
 form.addEventListener('submit',async event=>{
  event.preventDefault();
  const data=new FormData(form);
  status.textContent='正在保存…';status.classList.remove('ok');
  try{
   await changePassword(data.get('currentPassword'),data.get('password'));
   form.reset();status.textContent='密码已更新，其它设备上的旧登录已失效。';status.classList.add('ok');
  }catch(error){status.textContent=error.message;status.classList.remove('ok');}
 });
}
