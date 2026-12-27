"use client";
import {useEffect,useState} from "react";
const slots = [
  ["portfolio","Portfolio CV with portrait","/resume-mohammad.pdf"],
  ["full-stack","Full-Stack Developer ATS","/resume-full-stack.pdf"],
  ["ai-engineer","AI Engineer ATS","/resume-ai-engineer.pdf"],
] as const;
type Slot = typeof slots[number][0];
type Active = {variant:Slot;created_at:string;bytes:number};
export function CvUpload(){
  const [active,setActive]=useState<Active[]>([]),[variant,setVariant]=useState<Slot>("portfolio"),[approved,setApproved]=useState(false),[busy,setBusy]=useState(false),[message,setMessage]=useState("");
  async function refresh(){const r=await fetch("/api/cms/cv-status");if(!r.ok)throw new Error("Could not load CV status.");setActive(await r.json());}
  useEffect(()=>{let current=true;fetch("/api/cms/cv-status").then(async r=>{if(!r.ok)throw new Error("Could not load CV status.");const data=await r.json();if(current)setActive(data);}).catch(e=>{if(current)setMessage(e.message);});return()=>{current=false;};},[]);
  async function upload(file:File){setBusy(true);setMessage("");try{if(file.size>2000000)throw new Error("Choose a PDF under 2 MB.");const r=await fetch(`/api/cms/cv/${variant}`,{method:"POST",headers:{"Content-Type":"application/pdf","X-CV-Approved":"true"},body:file});const result=await r.json();if(!r.ok)throw new Error(result.error);setApproved(false);await refresh();setMessage("CV published. Earlier versions remain in private storage.");}catch(e){setMessage(e instanceof Error?e.message:"CV was not saved.");}finally{setBusy(false);}}
  return <section className="cms-backup cms-cv-panel"><h2>Resume library</h2><p>Three independent public download slots. Upload a PDF only after reviewing it. Each replacement preserves the earlier version privately. Maximum 2 MB per PDF.</p>
    <div className="cms-cv-slots">{slots.map(([key,title,fallback])=>{const doc=active.find(d=>d.variant===key);return <article key={key}><h3>{title}</h3><p>{doc?`Database copy · ${new Date(doc.created_at).toLocaleDateString("en-GB")} · ${Math.ceil(doc.bytes/1024)} KB`:"Bundled release PDF"}</p><a href={doc?`/api/cms/cv/${key}`:fallback}>Download current PDF ↗</a></article>})}</div>
    <fieldset disabled={busy}><legend>Replace a resume</legend><label>Resume version<select value={variant} onChange={e=>{setVariant(e.target.value as Slot);setApproved(false);}}>{slots.map(([key,title])=><option key={key} value={key}>{title}</option>)}</select></label>
    <label><input type="checkbox" checked={approved} onChange={e=>setApproved(e.target.checked)}/> I have reviewed this PDF and approve public download.</label>
    <label>PDF document<input type="file" accept="application/pdf,.pdf" disabled={!approved||busy} onChange={e=>{const file=e.target.files?.[0];e.target.value="";if(file)void upload(file);}}/></label></fieldset><p role="status">{message}</p></section>;
}
