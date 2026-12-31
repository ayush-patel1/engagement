import {spawn} from 'node:child_process';
const args=process.argv.slice(2).filter(x=>x!=='--strictPort').map(x=>x==='--host'?'--hostname':x);
const p=spawn(process.execPath,['node_modules/next/dist/bin/next','dev',...args],{stdio:'inherit'});
for(const s of ['SIGINT','SIGTERM'])process.on(s,()=>p.kill(s));
p.on('exit',n=>process.exit(n??0));
