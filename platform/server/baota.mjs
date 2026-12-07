process.env.NODE_ENV='production';
const {startServer}=await import('./http-server.mjs');
await startServer();
