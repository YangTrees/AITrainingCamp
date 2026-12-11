// 账号接口：/api/auth/* 与 /api/admin/*。
// 统一用 Fetch API 的 Request/Response，便于本地 server.mjs 与部署用 http-server.mjs 共用。
const MAX_BODY=65536;

function json(status,payload,headers={}){
 return new Response(JSON.stringify(payload),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store',...headers}});
}
async function readJson(request){
 const text=await request.text();
 if(text.length>MAX_BODY)return null;
 if(!text)return {};
 try{const data=JSON.parse(text);return data&&typeof data==='object'?data:null;}catch{return null;}
}
function clientIp(request){
 const forwarded=request.headers.get('x-forwarded-for')||'';
 return (forwarded.split(',')[0]||request.headers.get('x-real-ip')||'local').trim();
}
function jsonHeaders(extra={}){return {'content-type':'application/json; charset=utf-8','cache-control':'no-store',...extra};}

export function createAccountHandler({store}={}){
 if(!store)throw Error('账号接口需要 store');

 async function current(request){
  return store.userFromCookie(request.headers.get('cookie'));
 }

 return async function handle(request){
  const url=new URL(request.url,'http://local'),path=url.pathname,method=request.method;
  const cookies=store.cookieName;

  if(path==='/api/auth/me'&&method==='GET'){
   const user=await current(request);
   // 未登录返回 200 + user:null，避免每个页面在控制台留下 401 噪音。
   return json(200,{user:user?store.publicUser(user):null});
  }

  if(path==='/api/auth/login'&&method==='POST'){
   const body=await readJson(request);
   if(!body)return json(400,{message:'请求内容不正确'});
   const result=await store.login(body.username,body.password,clientIp(request));
   if(!result.ok)return json(result.status,{message:result.message});
   return json(200,{user:result.user},{'set-cookie':result.cookie});
  }

  if(path==='/api/auth/logout'&&method==='POST'){
   return json(200,{ok:true},{'set-cookie':store.sessionCookie('',true)});
  }

  if(path==='/api/auth/password'&&method==='POST'){
   const user=await current(request);
   if(!user)return json(401,{message:'请先登录'});
   const body=await readJson(request);
   if(!body)return json(400,{message:'请求内容不正确'});
   const result=await store.changeOwnPassword(user.id,body.currentPassword,body.password);
   if(!result.ok)return json(result.status,{message:result.message});
   return json(200,{ok:true},{'set-cookie':result.cookie});
  }

  if(!path.startsWith('/api/admin/'))return null;

  const user=await current(request);
  if(!user)return json(401,{message:'请先登录'});
  if(user.role!=='admin')return json(403,{message:'没有管理权限'});

  if(path==='/api/admin/users'&&method==='GET'){
   const [users,stats]=await Promise.all([store.listUsers(),store.stats()]);
   return json(200,{users,stats});
  }

  if(path==='/api/admin/users'&&method==='POST'){
   const body=await readJson(request);
   if(!body)return json(400,{message:'请求内容不正确'});
   const result=await store.createUser(body);
   return result.ok?json(201,{user:result.user}):json(result.status,{message:result.message});
  }

  const update=path.match(/^\/api\/admin\/users\/([^/]+)$/);
  if(update&&method==='PATCH'){
   const body=await readJson(request);
   if(!body)return json(400,{message:'请求内容不正确'});
   const result=await store.updateUser(decodeURIComponent(update[1]),body);
   return result.ok?json(200,{user:result.user}):json(result.status,{message:result.message});
  }

  const reset=path.match(/^\/api\/admin\/users\/([^/]+)\/reset-password$/);
  if(reset&&method==='POST'){
   const body=await readJson(request);
   if(!body)return json(400,{message:'请求内容不正确'});
   const result=await store.resetPassword(decodeURIComponent(reset[1]),body.password);
   if(!result.ok)return json(result.status,{message:result.message});
   const own=user.id===result.user.id?{'set-cookie':store.sessionCookie(await store.makeSession(result.user))}:{};
   return json(200,{ok:true},{...own});
  }

  return json(404,{message:'接口不存在'});
 };
}

export {jsonHeaders};
