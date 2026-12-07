import {lookup} from 'node:dns/promises';
import {Agent,buildConnector} from 'undici';

// Some local networks cannot reach every IP returned for DashScope. Select a
// working TLS connection before handing a socket to the HTTP client. No HTTP
// request or API key is sent during these attempts; never replay a POST.
export function localConnector({resolve=lookup,connect=buildConnector({timeout:4000})}={}){
 return (options,callback)=>{
  const hostname=options.hostname;
  if(options.protocol!=='https:'||!/(^|\.)aliyuncs\.com$/.test(hostname))return connect(options,callback);
  void resolve(hostname,{all:true,family:4}).then(records=>{
   const addresses=[...new Set(records.map(x=>x.address))].slice(0,4);
   if(!addresses.length)return connect(options,callback);
   let index=0;
   const attempt=()=>{
    let pending;
    pending=connect({...options,hostname:addresses[index++],servername:options.servername||hostname},(error,socket)=>{
     if(!error)return callback(null,socket);
     pending?.destroy();
     if(index<addresses.length)attempt();else callback(error,null);
    });
   };
   attempt();
  },()=>connect(options,callback));
 };
}
const dispatcher=new Agent({connect:localConnector(),connections:4,pipelining:1});
export const localFetch=(url,options)=>fetch(url,{...options,dispatcher});
