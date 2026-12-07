import {createHash,createHmac,randomUUID,timingSafeEqual} from 'node:crypto';

const digest=value=>createHash('sha256').update(value).digest();
const equal=(a,b)=>timingSafeEqual(digest(a),digest(b));
export function basePath(value=''){
 if(!value||value==='/')return '';
 if(!/^\/[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*\/?$/.test(value))throw Error('APP_BASE_PATH 格式不正确，例如 /AITrainingCamp');
 return value.replace(/\/$/,'');
}
export function serverSettings(env={}){
 const production=env.NODE_ENV==='production',port=Number(env.PORT||4173);
 if(!Number.isInteger(port)||port<1||port>65535)throw Error('PORT must be between 1 and 65535');
 let origin=null;
 if(production){
  try{origin=new URL(env.APP_ORIGIN);}catch{throw Error('请在 .env 中填写 APP_ORIGIN，例如 https://ai.example.com');}
  if(!['http:','https:'].includes(origin.protocol)||origin.username||origin.password||origin.pathname!=='/'||origin.search||origin.hash)throw Error('APP_ORIGIN 只填写完整域名，不带路径或账号');
  if((env.APP_ACCESS_PASSWORD||'').length<16)throw Error('请先运行 node deploy/setup.mjs 域名，生成访问口令');
  if((env.APP_SESSION_SECRET||'').length<32)throw Error('APP_SESSION_SECRET 尚未配置');
 }
 return {production,port,basePath:basePath(env.APP_BASE_PATH),origin:origin?.origin||null,host:origin?.host||null,secure:origin?.protocol==='https:',username:env.APP_ACCESS_USER||'camp',password:env.APP_ACCESS_PASSWORD||'',secret:env.APP_SESSION_SECRET||''};
}
export function requestOrigin(host,settings){
 if(settings.production)return host?.toLowerCase()===settings.host.toLowerCase()?settings.origin:null;
 if(!new Set(['127.0.0.1:'+settings.port,'localhost:'+settings.port]).has(host))return null;
 return 'http://'+host;
}
export function validAccess(header,settings){
 if(!settings.production)return true;
 const match=String(header||'').match(/^Basic ([A-Za-z0-9+/]+=*)$/i);
 if(!match||match[1].length>4096)return false;
 const plain=Buffer.from(match[1],'base64').toString('utf8'),colon=plain.indexOf(':');
 return colon>0&&equal(plain.slice(0,colon),settings.username)&&equal(plain.slice(colon+1),settings.password);
}
export function visitorSession(cookie,settings,now=Date.now()){
 if(!settings.production)return {id:'local-owner',cookie:null};
 const sign=value=>createHmac('sha256',settings.secret).update(value).digest('base64url');
 const raw=String(cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('camp_session='))?.slice(13);
 if(raw?.length<300){const [id,expires,signature,...extra]=raw.split('.'),payload=id+'.'+expires;
  if(!extra.length&&/^[a-f0-9-]{36}$/.test(id)&&/^\d+$/.test(expires)&&Number(expires)>now&&Number(expires)<=now+8*86400000&&signature&&equal(sign(payload),signature))return {id,cookie:null};
 }
 const id=randomUUID(),payload=id+'.'+(now+7*86400000);
 return {id,cookie:`camp_session=${payload}.${sign(payload)}; Path=${settings.basePath||''}/; HttpOnly; SameSite=Lax; Max-Age=604800${settings.secure?'; Secure':''}`};
}
