import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
const base='http://localhost:3100',results=[];
const check=(name,ok)=>{assert.ok(ok,name);results.push({name,pass:true});};
async function missingProject(){const r=await fetch(base+'/work/api-qa-only');const html=await r.text();return html.includes('404 / PAGE NOT FOUND')&&!html.includes('API QA only');}
const anon=await fetch(base+'/api/cms/projects');check('Anonymous admin API rejected',anon.status===401);
const badOrigin=await fetch(base+'/api/cms/login',{method:'POST',headers:{Origin:'https://attacker.example','Content-Type':'application/json'},body:JSON.stringify({password:'irrelevant'})});check('Cross-origin mutation rejected',badOrigin.status===403);
const signed=await fetch(base+'/api/cms/login',{method:'POST',headers:{Origin:base,'Content-Type':'application/json'},body:JSON.stringify({password:await readFile('.checkpoints/qa-password','utf8')})});check('Admin sign in',signed.ok);const cookie=signed.headers.get('set-cookie').split(';')[0];
async function call(path,method='GET',body){return fetch(base+'/api/cms/'+path,{method,headers:{Cookie:cookie,Origin:base,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});}
let rows=await (await call('projects')).json();const source=rows.find(p=>p.content.slug==='forma');
let create=await call('projects','POST',{...source.content,slug:'api-qa-only',title:'API QA only',visibility:'draft'});check('Create draft',create.status===201);let project=await create.json();
try{
 check('Draft excluded from public route',await missingProject());
 const privatePage=await fetch(base+`/dashboard/preview/${project.id}`,{redirect:'manual'});const privateBody=await privatePage.text();check('Private preview rejects anonymous access',privatePage.status===307 || (privateBody.includes('/dashboard')&&!privateBody.includes('API QA only')));
 const preview=await fetch(base+`/dashboard/preview/${project.id}`,{headers:{Cookie:cookie}});check('Authenticated preview works',preview.ok);
 const image=await readFile('public/portfolio-artifacts/commercial/forma-desktop.webp');
 const upload=await fetch(base+'/api/cms/media',{method:'POST',headers:{Cookie:cookie,Origin:base,'Content-Type':'image/webp','X-Image-Alt':'Actual FORMA screenshot'},body:image});check('Real image upload',upload.status===201);const media=await upload.json();
 check('Unpublished media denied anonymously',(await fetch(base+media.url)).status===401);
 const invalid=await fetch(base+'/api/cms/media',{method:'POST',headers:{Cookie:cookie,Origin:base,'Content-Type':'image/png','X-Image-Alt':'Invalid image'},body:'not an image'});check('Forged image payload rejected',invalid.status===400);
 let saved=await call('projects/'+project.id,'PUT',{version:project.version,content:{...project.content,image:media.url,imageAlt:media.alt,visibility:'published'}});check('Publish project',saved.ok);project=await saved.json();
 check('Published page immediately available',(await fetch(base+'/work/api-qa-only')).status===200);
 check('Published media publicly available',(await fetch(base+media.url)).status===200);
 const stale=await call('projects/'+project.id,'PUT',{version:1,content:project.content});check('Stale update rejected',stale.status===409);
 saved=await call('projects/'+project.id,'PUT',{version:project.version,content:{...project.content,visibility:'draft'}});project=await saved.json();
 check('Unpublish removes public route',await missingProject());
 check('Unpublish removes public media access',(await fetch(base+media.url)).status===401);
 rows=await (await call('projects')).json();check('Changes persist across requests',rows.find(p=>p.id===project.id).content.visibility==='draft');
}finally{await call('projects/'+project.id,'DELETE',{version:project.version});}
await call('logout','POST',{});check('Logout revokes session',(await call('projects')).status===401);
await writeFile('docs/CMS_API_QA.json',JSON.stringify({environment:'Isolated localhost development PGlite, not production Neon',results},null,2));console.log(`${results.length} API workflow checks passed.`);
