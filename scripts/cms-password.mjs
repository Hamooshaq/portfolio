import { randomBytes,scryptSync } from 'node:crypto';
// Pipe a password from a password manager: never put it in a shell argument/history.
let value='';for await (const chunk of process.stdin)value+=chunk;
const password=value.trimEnd();if(password.length<16)throw new Error('Use at least 16 characters.');
const salt=randomBytes(16).toString('hex');process.stdout.write(`${salt}:${scryptSync(password,salt,64).toString('hex')}\n`);
