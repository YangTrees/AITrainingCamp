const path=require('node:path');
module.exports={apps:[{
 name:'tuantuan-aigc',
 cwd:path.resolve(__dirname,'..'),
 script:'server/baota.mjs',
 instances:1,
 exec_mode:'fork',
 autorestart:true,
 watch:false,
 max_memory_restart:'512M',
 kill_timeout:10000,
 env:{NODE_ENV:'production'}
}]};
