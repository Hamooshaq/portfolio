"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import type { SiteSettings } from "@/lib/cms/settings";
export function SiteSettingsEditor() {
  const [settings, setSettings] = useState<SiteSettings | null>(null),
    [version, setVersion] = useState(0),
    [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false);
  useEffect(() => {
    let active = true;
    fetch("/api/cms/settings")
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) throw new Error(data.error);
        if (active) {
          setSettings(data.content);
          setVersion(data.version);
        }
      })
      .catch((e) => {
        if (active) setMessage(e.message);
      });
    return () => {
      active = false;
    };
  }, []);
  async function save() {
    setBusy(true);
    setMessage("");
    try {
      const r = await fetch("/api/cms/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: settings, version }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error);
      setVersion(data.version);
      setMessage(
        "Website settings saved. Published content updates immediately.",
      );
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Settings were not saved.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="cms-backup">
      <h2>Profile & website settings</h2>
      {settings && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void save();
          }}
        >
          <fieldset disabled={busy}>
            <legend>Profile portrait</legend>
            <Image src={settings.portraitUrl} alt="Current profile portrait" width={120} height={150} unoptimized style={{objectFit:"cover"}}/>
            <label>Upload a new portrait<input type="file" accept="image/*" onChange={async e=>{
              const file=e.target.files?.[0];e.target.value="";if(!file)return;setBusy(true);setMessage("");
              try{const r=await fetch("/api/cms/media",{method:"POST",headers:{"Content-Type":file.type,"X-Image-Alt":"Mohammad professional portrait"},body:file});const data=await r.json();if(!r.ok)throw new Error(data.error);setSettings({...settings,portraitUrl:data.url});setMessage("Portrait uploaded privately. Save settings to publish it.");}
              catch(error){setMessage(error instanceof Error?error.message:"Upload failed.");}finally{setBusy(false);}
            }}/></label>
            <button type="button" onClick={()=>setSettings({...settings,portraitUrl:"/portfolio-artifacts/profile.webp"})}>Use bundled portrait</button>
          </fieldset>
          <fieldset disabled={busy}>
            <legend>Contact & social links</legend>
            {(["email", "githubUrl", "linkedinUrl"] as const).map((key) => (
              <label key={key}>
                {key}
                <input
                  required
                  type={key === "email" ? "email" : "url"}
                  value={settings[key]}
                  onChange={(e) =>
                    setSettings({ ...settings, [key]: e.target.value })
                  }
                />
              </label>
            ))}
          </fieldset>
          {(["en", "id"] as const).map((locale) => (
            <fieldset disabled={busy} key={locale}>
              <legend>
                {locale === "en" ? "English" : "Bahasa Indonesia"}
              </legend>
              {(["headline", "description", "profile"] as const).map((key) => (
                <label key={key}>
                  {key}
                  <textarea
                    value={settings[locale][key]}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        [locale]: {
                          ...settings[locale],
                          [key]: e.target.value,
                        },
                      })
                    }
                  />
                </label>
              ))}
              <details className="cms-resume-editor">
                <summary>Web resume content</summary>
                {(["role","location","summary","credentials","languages"] as const).map(key=><label key={key}>{key}<textarea value={settings.resume[locale][key]} onChange={e=>setSettings({...settings,resume:{...settings.resume,[locale]:{...settings.resume[locale],[key]:e.target.value}}})}/></label>)}
                {(["experience","education","skills"] as const).map(group=><fieldset key={group}><legend>{group}</legend>
                  {settings.resume[locale][group].map((entry,index)=><div className="cms-resume-entry" key={index}>
                    {Object.entries(entry).map(([key,value])=><label key={key}>{key}<textarea value={value} onChange={e=>{
                      const next=structuredClone(settings);Object.assign(next.resume[locale][group][index],{[key]:e.target.value});setSettings(next);
                    }}/></label>)}
                    <button type="button" onClick={()=>{const next=structuredClone(settings);next.resume[locale][group].splice(index,1);setSettings(next);}}>Remove entry</button>
                  </div>)}
                  <button type="button" onClick={()=>{const next=structuredClone(settings);if(group==="skills")next.resume[locale].skills.push({title:"New skill",description:"Describe your skill"});else next.resume[locale][group].push({title:"New entry",period:"Date",description:"Describe this experience"});setSettings(next);}}>Add {group==="skills"?"skill":"entry"}</button>
                </fieldset>)}
              </details>
              {settings.services.map((service, index) => (
                <div key={index}>
                  <label>
                    Service {index + 1} title
                    <input
                      value={service[locale][0]}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          services: settings.services.map((s, i) =>
                            i === index
                              ? {
                                  ...s,
                                  [locale]: [e.target.value, s[locale][1]],
                                }
                              : s,
                          ),
                        })
                      }
                    />
                  </label>
                  <label>
                    Service {index + 1} description
                    <textarea
                      value={service[locale][1]}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          services: settings.services.map((s, i) =>
                            i === index
                              ? {
                                  ...s,
                                  [locale]: [s[locale][0], e.target.value],
                                }
                              : s,
                          ),
                        })
                      }
                    />
                  </label>
                </div>
              ))}
            </fieldset>
          ))}
          <button disabled={busy}>
            {busy ? "Saving…" : "Save website settings"}
          </button>
          <p>
            Resume PDFs are managed separately in the Resume library.
          </p>
        </form>
      )}
      <p role="status">{message}</p>
    </section>
  );
}
