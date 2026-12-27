"use client";
import { createContext, useContext } from "react";
import { defaultSettings, type SiteSettings } from "@/lib/cms/settings";
const SettingsContext = createContext<SiteSettings>(defaultSettings);
export const useSiteSettings = () => useContext(SettingsContext);
export function SettingsProvider({
  settings,
  children,
}: {
  settings: SiteSettings;
  children: React.ReactNode;
}) {
  return (
    <SettingsContext.Provider value={settings}>
      {children}
    </SettingsContext.Provider>
  );
}
