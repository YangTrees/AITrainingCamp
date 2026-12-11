// 学员账号存储：JSON 文件 + scrypt 密码 + HMAC 会话 cookie。
// 设计与参考项目 AIBook3.0 的 account-server 一致，但抽成可测试模块，
// 由本地 server.mjs 与部署用 http-server.mjs 共用。
import {createHmac,randomBytes,randomUUID,scryptSync,timingSafeEqual} from 'node:crypto';
import {existsSync} from 'node:fs';
import {mkdir,readFile,rename,writeFile} from 'node:fs/promises';
import {join} from 'node:path';

// 试用账号可进入的课。每类各留一个入口：入门诗、提示式、海报、关卡、侦探。
export const DEFAULT_TRIAL_LESSONS=[1,5,10,19,29];
export const ACCOUNT_TYPES=['trial','full'];
const MAX_ATTEMPTS=8,ATTEMPT_WINDOW=600000,SESSION_MS=7*24*60*60*1000,DAY_MS=24*60*60*1000;

function normalizeName(value){return String(value||'').trim().toLowerCase();}
function activationDays(value){const days=Number(value);return Number.isInteger(days)&&days>=1&&days<=3650?days:null;}

export function createAccountStore({dataDir,trialLessons=DEFAULT_TRIAL_LESSONS,cookieName='camp_session',now=()=>Date.now()}={}){
 if(!dataDir)throw Error('账号存储需要 dataDir');
 const dataFile=join(dataDir,'accounts.json'),secretFile=join(dataDir,'session-secret.txt'),initialAdminFile=join(dataDir,'initial-admin.txt');
 const attempts=new Map();
 let writeQueue=Promise.resolve();

 const makePassword=(password,salt=randomBytes(16).toString('hex'))=>({salt,hash:scryptSync(password,salt,64).toString('hex')});
 const passwordMatches=(password,user)=>{const saved=Buffer.from(user.passwordHash||'','hex'),entered=scryptSync(String(password||''),user.passwordSalt||'',64);return saved.length===entered.length&&timingSafeEqual(saved,entered);};

 function applyExpiredAccess(db){
  let changed=false;
  for(const user of db.users){
   if(user.role==='admin'||user.accountType!=='full'||!user.fullAccessExpiresAt)continue;
   const expires=Date.parse(user.fullAccessExpiresAt);
   if(Number.isFinite(expires)&&expires<=now()){user.accountType='trial';user.fullAccessExpiredAt=user.fullAccessExpiresAt;user.fullAccessExpiresAt=null;changed=true;}
  }
  return changed;
 }

 async function save(db){
  writeQueue=writeQueue.then(async()=>{
   await mkdir(dataDir,{recursive:true});
   const temp=`${dataFile}.${process.pid}.tmp`;
   await writeFile(temp,JSON.stringify(db,null,2),'utf8');
   await rename(temp,dataFile);
  });
  return writeQueue;
 }

 async function ensureData(adminPassword=process.env.CAMP_ADMIN_PASSWORD){
  await mkdir(dataDir,{recursive:true});
  if(!existsSync(secretFile))await writeFile(secretFile,randomBytes(48).toString('hex'),'utf8');
  if(existsSync(dataFile))return false;
  const password=adminPassword&&String(adminPassword).length>=8?String(adminPassword):`Admin-${randomBytes(6).toString('base64url')}`;
  const credential=makePassword(password);
  await save({version:1,users:[{id:randomUUID(),username:'admin',displayName:'课程管理员',role:'admin',accountType:'full',status:'active',passwordSalt:credential.salt,passwordHash:credential.hash,sessionVersion:1,note:'',createdAt:new Date(now()).toISOString(),lastLoginAt:null,loginCount:0}]});
  await writeFile(initialAdminFile,`账号：admin\n初始密码：${password}\n\n首次登录后请立即修改密码，并删除本文件。\n`,'utf8');
  return {username:'admin',password,file:initialAdminFile};
 }

 async function read(){
  await ensureData();
  const db=JSON.parse(await readFile(dataFile,'utf8'));
  if(applyExpiredAccess(db))await save(db);
  return db;
 }

 const secret=async()=>(await readFile(secretFile,'utf8')).trim();
 const sign=(value,key)=>createHmac('sha256',key).update(value).digest('base64url');

 async function makeSession(user){
  const payload=Buffer.from(JSON.stringify({uid:user.id,sv:user.sessionVersion,exp:now()+SESSION_MS})).toString('base64url');
  return `${payload}.${sign(payload,await secret())}`;
 }

 async function userFromCookie(cookieHeader){
  const raw=String(cookieHeader||'').split(';').map(item=>item.trim()).find(item=>item.startsWith(cookieName+'='));
  if(!raw)return null;
  const token=decodeURIComponent(raw.slice(cookieName.length+1)),[payload,signature]=token.split('.');
  if(!payload||!signature)return null;
  const expected=sign(payload,await secret());
  if(signature.length!==expected.length||!timingSafeEqual(Buffer.from(signature),Buffer.from(expected)))return null;
  try{
   const session=JSON.parse(Buffer.from(payload,'base64url').toString('utf8'));
   if(session.exp<now())return null;
   const db=await read(),user=db.users.find(item=>item.id===session.uid);
   return user&&user.status==='active'&&user.sessionVersion===session.sv?user:null;
  }catch{return null;}
 }

 function sessionCookie(token,clear=false){
  const secure=process.env.NODE_ENV==='production'?'; Secure':'';
  return `${cookieName}=${clear?'':encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${clear?0:Math.floor(SESSION_MS/1000)}${secure}`;
 }

 function allowedFor(user){
  if(!user)return [];
  return user.role==='admin'||user.accountType==='full'?'all':trialLessons;
 }

 function publicUser(user){
  return {id:user.id,username:user.username,displayName:user.displayName,role:user.role,accountType:user.accountType,status:user.status,fullAccessExpiresAt:user.fullAccessExpiresAt||null,allowedLessons:allowedFor(user)};
 }

 function managedUser(user){
  return {...publicUser(user),note:user.note||'',fullAccessStartedAt:user.fullAccessStartedAt||null,fullAccessExpiredAt:user.fullAccessExpiredAt||null,createdAt:user.createdAt,lastLoginAt:user.lastLoginAt||null,loginCount:user.loginCount||0};
 }

 function rateLimited(ip){
  const recent=(attempts.get(ip)||[]).filter(time=>now()-time<ATTEMPT_WINDOW);
  attempts.set(ip,recent);
  return recent.length>=MAX_ATTEMPTS;
 }
 function recordFailure(ip){attempts.set(ip,[...(attempts.get(ip)||[]),now()]);}

 async function login(username,password,ip='local'){
  if(rateLimited(ip))return {ok:false,status:429,message:'尝试次数过多，请十分钟后再试'};
  const db=await read(),user=db.users.find(item=>item.username===normalizeName(username));
  if(!user||!passwordMatches(password,user)){recordFailure(ip);return {ok:false,status:401,message:'账号或密码不正确'};}
  if(user.status!=='active')return {ok:false,status:403,message:'账号已停用，请联系课程老师'};
  user.lastLoginAt=new Date(now()).toISOString();
  user.loginCount=(user.loginCount||0)+1;
  await save(db);
  attempts.delete(ip);
  return {ok:true,user:publicUser(user),cookie:sessionCookie(await makeSession(user))};
 }

 async function changeOwnPassword(userId,currentPassword,nextPassword){
  if(String(nextPassword||'').length<8)return {ok:false,status:400,message:'新密码至少需要8位'};
  const db=await read(),user=db.users.find(item=>item.id===userId);
  if(!user)return {ok:false,status:404,message:'账号不存在'};
  if(!passwordMatches(currentPassword,user))return {ok:false,status:401,message:'当前密码不正确'};
  const credential=makePassword(String(nextPassword));
  user.passwordSalt=credential.salt;user.passwordHash=credential.hash;user.sessionVersion+=1;
  await save(db);
  return {ok:true,cookie:sessionCookie(await makeSession(user))};
 }

 async function listUsers(){
  const db=await read();
  return db.users.map(managedUser).sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));
 }

 async function createUser(input={}){
  const username=normalizeName(input.username),password=String(input.password||'');
  if(!/^[a-zA-Z0-9_.-]{3,32}$/.test(username))return {ok:false,status:400,message:'账号需为3—32位字母、数字、点、横线或下划线'};
  if(password.length<8)return {ok:false,status:400,message:'密码至少需要8位'};
  const db=await read();
  if(db.users.some(item=>item.username===username))return {ok:false,status:409,message:'该账号已经存在'};
  const accountType=input.accountType==='full'?'full':'trial',days=activationDays(input.activationDays);
  if(accountType==='full'&&!days)return {ok:false,status:400,message:'正式账号请选择1—3650天的有效期'};
  const credential=makePassword(password),activatedAt=accountType==='full'?now():null;
  const user={id:randomUUID(),username,displayName:String(input.displayName||username).trim().slice(0,40)||username,role:'student',accountType,status:'active',passwordSalt:credential.salt,passwordHash:credential.hash,sessionVersion:1,note:String(input.note||'').trim().slice(0,200),fullAccessStartedAt:activatedAt?new Date(activatedAt).toISOString():null,fullAccessExpiresAt:activatedAt?new Date(activatedAt+days*DAY_MS).toISOString():null,createdAt:new Date(now()).toISOString(),lastLoginAt:null,loginCount:0};
  db.users.push(user);
  await save(db);
  return {ok:true,user:managedUser(user)};
 }

 async function updateUser(id,input={}){
  const db=await read(),user=db.users.find(item=>item.id===id);
  if(!user)return {ok:false,status:404,message:'账号不存在'};
  if(user.role==='admin'&&input.status==='disabled')return {ok:false,status:400,message:'不能停用管理员账号'};
  if(input.accountType==='trial'&&user.role!=='admin'){user.accountType='trial';user.fullAccessExpiresAt=null;}
  if(input.accountType==='full'&&user.role!=='admin'){
   const days=activationDays(input.activationDays);
   if(!days)return {ok:false,status:400,message:'正式账号请选择1—3650天的有效期'};
   const current=Date.parse(user.fullAccessExpiresAt||''),base=input.extendAccess===true&&Number.isFinite(current)&&current>now()?current:now();
   user.accountType='full';user.fullAccessStartedAt=new Date(now()).toISOString();user.fullAccessExpiresAt=new Date(base+days*DAY_MS).toISOString();user.fullAccessExpiredAt=null;
  }
  if(['active','disabled'].includes(input.status))user.status=input.status;
  if(typeof input.displayName==='string')user.displayName=input.displayName.trim().slice(0,40)||user.username;
  if(typeof input.note==='string')user.note=input.note.trim().slice(0,200);
  user.sessionVersion+=1;
  await save(db);
  return {ok:true,user:managedUser(user)};
 }

 async function resetPassword(id,password){
  if(String(password||'').length<8)return {ok:false,status:400,message:'密码至少需要8位'};
  const db=await read(),user=db.users.find(item=>item.id===id);
  if(!user)return {ok:false,status:404,message:'账号不存在'};
  const credential=makePassword(String(password));
  user.passwordSalt=credential.salt;user.passwordHash=credential.hash;user.sessionVersion+=1;
  await save(db);
  return {ok:true,user:managedUser(user)};
 }

 async function stats(){
  const db=await read(),students=db.users.filter(user=>user.role!=='admin');
  const full=students.filter(user=>user.accountType==='full').length;
  const soon=students.filter(user=>user.accountType==='full'&&Number.isFinite(Date.parse(user.fullAccessExpiresAt||''))&&Date.parse(user.fullAccessExpiresAt)-now()<7*DAY_MS).length;
  return {total:students.length,trial:students.length-full,full,expiringSoon:soon,admins:db.users.length-students.length,adminsTotal:db.users.length};
 }

 return {dataDir,dataFile,trialLessons,cookieName,ensureData,read,save,login,userFromCookie,sessionCookie,changeOwnPassword,listUsers,createUser,updateUser,resetPassword,stats,publicUser,managedUser,allowedFor,makePassword,passwordMatches};
}
