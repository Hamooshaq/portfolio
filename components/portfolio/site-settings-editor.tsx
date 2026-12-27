"use client";
import { useEffect, useState } from "react";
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
    <details className="cms-backup">
      <summary>Profile & website settings</summary>
      {settings && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void save();
          }}
        >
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
            CV PDF replacement remains pending the owner’s approval of the
            original document.
          </p>
        </form>
      )}
      <p role="status">{message}</p>
    </details>
  );
}
