import test from 'node:test';
import assert from 'node:assert/strict';
import {localConnector} from '../server/local-transport.mjs';

test('本地网络在发送HTTP前尝试下一个TLS地址，保留原域名验证，只交付一次连接',async()=>{
 const attempts=[],socket={destroy(){}},error=Object.assign(new Error('TLS handshake failed'),{code:'ECONNRESET'});let delivered=0;
 const connect=localConnector({resolve:async()=>[{address:'192.0.2.1'},{address:'192.0.2.2'}],connect(options,callback){attempts.push(options);queueMicrotask(()=>callback(attempts.length===1?error:null,socket));return socket;}});
 const result=await new Promise((ok,no)=>connect({hostname:'dashscope.aliyuncs.com',protocol:'https:',port:443},(err,s)=>{delivered++;err?no(err):ok(s);}));
 assert.equal(result,socket);assert.equal(delivered,1);assert.deepEqual(attempts.map(x=>x.hostname),['192.0.2.1','192.0.2.2']);assert.ok(attempts.every(x=>x.servername==='dashscope.aliyuncs.com'));assert.ok(attempts.every(x=>x.rejectUnauthorized!==false));
});

test('本地连接全部失败时只返回错误；其他域名不使用百炼连接逻辑',async()=>{
 const error=new Error('connect failed');let calls=0;
 const connect=localConnector({resolve:async()=>[{address:'192.0.2.1'},{address:'192.0.2.2'}],connect(_opts,callback){calls++;queueMicrotask(()=>callback(error,null));return {destroy(){}};}});
 const failed=await new Promise(ok=>connect({hostname:'dashscope.aliyuncs.com',protocol:'https:'},(err,socket)=>ok({err,socket})));assert.equal(calls,2);assert.equal(failed.err,error);assert.equal(failed.socket,null);
 calls=0;await new Promise(ok=>connect({hostname:'example.com',protocol:'https:'},()=>ok()));assert.equal(calls,1);
});
