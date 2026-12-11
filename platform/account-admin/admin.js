const $=selector=>document.querySelector(selector);
const $$=selector=>[...document.querySelectorAll(selector)];
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
let me=null,users=[],stats=null,targetId=null;

const status=(form,text,ok=false)=>{const node=form.querySelector('[data-status]');if(node){node.textContent=text;node.classList.toggle('ok',ok);}};
const fmt=value=>value?new Date(value).toLocaleString('zh-CN',{dateStyle:'short',timeStyle:'short'}):'—';
const remaining=value=>{
 if(!value)return null;
 const days=Math.ceil((Date.parse(value)-Date.now())/86400000);
 return Number.isFinite(days)?days:null;
};

async function api(path,{method='GET',body}={}){
 const response=await fetch(path,{method,credentials:'same-origin',headers:body?{'Content-Type':'application/json'}:{},...(body?{body:JSON.stringify(body)}:{})});
 let data={};try{data=await response.json();}catch{}
 if(!response.ok)throw Object.assign(new Error(data.message||'操作没有完成'),{status:response.status});
 return data;
}

function showLogin(message=''){
 $('#workspace').hidden=true;$('#loginPanel').hidden=false;$('#logout').hidden=true;$('#whoName').textContent='';
 $('#loginStatus').textContent=message;$('#loginStatus').classList.remove('ok');
}
function showWorkspace(){
 $('#loginPanel').hidden=true;$('#workspace').hidden=false;$('#logout').hidden=false;
 $('#whoName').textContent=`${me.displayName}（管理员）`;
}

function renderStats(){
 const data=stats||{};
 const cards=[['总学员',data.total??0],['试用',data.trial??0],['正式',data.full??0],['7天内到期',data.expiringSoon??0]];
 $('#stats').innerHTML=cards.map(([label,value])=>`<article><strong>${Number(value)}</strong><span>${esc(label)}</span></article>`).join('');
}

function renderUsers(){
 const body=$('#rows');
 if(!users.length){body.innerHTML='<tr><td colspan="7" class="empty">还没有学员账号。点右上角「新建账号」开始。</td></tr>';return;}
 body.innerHTML=users.map(user=>{
  const days=remaining(user.fullAccessExpiresAt);
  const typeTag=user.role==='admin'?'<span class="tag full">管理员</span>':user.accountType==='full'?`<span class="tag full">正式</span>`:'<span class="tag">试用</span>';
  const expire=user.role==='admin'?'长期有效':user.accountType!=='full'?'—':`${fmt(user.fullAccessExpiresAt)}${days===null?'':days<0?'（已过期）':`（剩${days}天）`}`;
  const stateTag=user.status==='active'?'<span class="tag">启用</span>':'<span class="tag off">已停用</span>';
  const ops=[];
  if(user.role!=='admin'){
   ops.push(`<button data-act="toggle" data-id="${esc(user.id)}">${user.status==='active'?'停用':'启用'}</button>`);
   ops.push(`<button data-act="renew" data-id="${esc(user.id)}">${user.accountType==='full'?'续期':'转正式'}</button>`);
   ops.push(`<button data-act="reset" data-id="${esc(user.id)}">重置密码</button>`);
  }else ops.push('<span class="hint">—</span>');
  return `<tr><td>${esc(user.username)}</td><td>${esc(user.displayName)}${user.note?`<br><small class="hint">${esc(user.note)}</small>`:''}</td><td>${typeTag}</td><td>${esc(expire)}</td><td>${stateTag}</td><td>${user.lastLoginAt?`${fmt(user.lastLoginAt)}<br><small class="hint">第${Number(user.loginCount||0)}次</small>`:'—'}</td><td><div class="ops">${ops.join('')}</div></td></tr>`;
 }).join('');
}

async function load(){
 try{
  const data=await api('/api/admin/users');
  users=data.users||[];stats=data.stats||null;
  renderStats();renderUsers();$('#listStatus').textContent='';
 }catch(error){
  if(error.status===401){me=null;showLogin('登录已过期，请重新登录。');return;}
  if(error.status===403){me=null;showLogin('这个账号没有管理权限，请用管理员账号登录。');return;}
  $('#listStatus').textContent=error.message;
 }
}

async function boot(){
 try{
  const data=await api('/api/auth/me');
  if(data.user.role!=='admin'){showLogin('这个账号没有管理权限，请用管理员账号登录。');return;}
  me=data.user;showWorkspace();await load();
 }catch{me=null;showLogin('');}
}

$('#loginForm').addEventListener('submit',async event=>{
 event.preventDefault();
 const form=event.currentTarget,data=new FormData(form);
 status(form,'正在登录…',true);
 try{
  await api('/api/auth/login',{method:'POST',body:{username:data.get('username'),password:data.get('password')}});
  form.reset();status(form,'');
  await boot();
 }catch(error){status(form,error.message);}
});

$('#logout').addEventListener('click',async()=>{
 try{await api('/api/auth/logout',{method:'POST'});}catch{}
 me=null;showLogin('已经退出登录。');
});

function openDialog(id){const dialog=$(id);dialog.showModal();return dialog;}
function closeDialog(dialog){dialog.close();}
$$('[data-close]').forEach(button=>button.addEventListener('click',()=>closeDialog(button.closest('dialog'))));

$('#createBtn').addEventListener('click',()=>{
 const form=$('#createForm');form.reset();status(form,'');
 form.querySelector('[name=accountType]').value='trial';
 form.querySelector('[name=activationDays]').value='365';
 openDialog('#createDialog');
});

$('#createForm').addEventListener('submit',async event=>{
 event.preventDefault();
 const form=event.currentTarget,data=new FormData(form),dialog=$('#createDialog');
 if(data.get('accountType')!=='full'){status(form,'试用账号不需要填有效期，创建后只能进入试用课。',true);}
 try{
  const body={username:data.get('username'),displayName:data.get('displayName'),password:data.get('password'),accountType:data.get('accountType'),note:data.get('note')};
  if(body.accountType==='full')body.activationDays=Number(data.get('activationDays'));
  await api('/api/admin/users',{method:'POST',body});
  closeDialog(dialog);form.reset();await load();
 }catch(error){status(form,error.message);}
});

$('#rows').addEventListener('click',async event=>{
 const button=event.target.closest('button[data-act]');
 if(!button)return;
 const user=users.find(item=>item.id===button.dataset.id);
 if(!user)return;
 if(button.dataset.act==='toggle'){
  button.disabled=true;
  try{await api('/api/admin/users/'+encodeURIComponent(user.id),{method:'PATCH',body:{status:user.status==='active'?'disabled':'active'}});await load();}
  catch(error){$('#listStatus').textContent=error.message;button.disabled=false;}
  return;
 }
 if(button.dataset.act==='renew'){
  targetId=user.id;
  const form=$('#renewForm');form.reset();status(form,'');
  form.querySelector('[name=activationDays]').value='365';
  const isFull=user.accountType==='full';
  $('#renewTitle').textContent=isFull?'续期':'转为正式账号';
  $('#renewHint').textContent=isFull?`当前到期：${fmt(user.fullAccessExpiresAt)}（剩${remaining(user.fullAccessExpiresAt)??'?'}天）。`:'转为正式账号后，可在有效期内进入全部课程。';
  form.querySelector('[name=extendAccess]').closest('label').hidden=!isFull;
  openDialog('#renewDialog');
  return;
 }
 if(button.dataset.act==='reset'){
  targetId=user.id;
  const form=$('#resetForm');form.reset();status(form,'');
  $('#resetTitle').textContent='重置密码：'+user.username;
  openDialog('#resetDialog');
 }
});

$('#renewForm').addEventListener('submit',async event=>{
 event.preventDefault();
 const form=event.currentTarget,data=new FormData(form),dialog=$('#renewDialog');
 try{
  await api('/api/admin/users/'+encodeURIComponent(targetId),{method:'PATCH',body:{accountType:'full',activationDays:Number(data.get('activationDays')),extendAccess:data.get('extendAccess')==='on'}});
  closeDialog(dialog);targetId=null;await load();
 }catch(error){status(form,error.message);}
});

$('#resetForm').addEventListener('submit',async event=>{
 event.preventDefault();
 const form=event.currentTarget,data=new FormData(form),dialog=$('#resetDialog');
 try{
  await api('/api/admin/users/'+encodeURIComponent(targetId)+'/reset-password',{method:'POST',body:{password:data.get('password')}});
  if(targetId===me?.id){me=null;closeDialog(dialog);targetId=null;showLogin('你自己的密码已重置，请用新密码重新登录。');return;}
  closeDialog(dialog);targetId=null;$('#listStatus').textContent='密码已重置，旧登录已失效。';$('#listStatus').classList.add('ok');
 }catch(error){status(form,error.message);}
});

void boot();
