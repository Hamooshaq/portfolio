import { spawn } from 'node:child_process';
import { randomBytes,scryptSync } from 'node:crypto';
import { writeFile,mkdir } from 'node:fs/promises';
const salt=randomBytes(16).toString('hex'),password=randomBytes(24).toString('hex');
await mkdir('.checkpoints',{recursive:true});await writeFile('.checkpoints/qa-password',password,{mode:0o600});
const child=spawn('node',['node_modules/next/dist/bin/next','dev','--port','3100'],{stdio:'inherit',env:{...process.env,PORTFOLIO_LOCAL_TEST:'1',PORTFOLIO_CONTENT_MODE:'managed',PORTFOLIO_ORIGIN:'http://localhost:3100',PORTFOLIO_ADMIN_HASH:`${salt}:${scryptSync(password,salt,64).toString('hex')}`}});
process.on('SIGINT',()=>child.kill('SIGINT'));process.on('SIGTERM',()=>child.kill('SIGTERM'));
