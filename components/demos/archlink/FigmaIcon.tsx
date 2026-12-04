/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";

const sources = {
  search: "/archlink/figma/vector-0.svg",
  home: "/archlink/figma/vector-1.svg",
  architects: "/archlink/figma/vector-2.svg",
  projects: "/archlink/figma/vector-3.svg",
  payments: "/archlink/figma/vector-4.svg",
  history: "/archlink/figma/vector-5.svg",
  messages: "/archlink/figma/vector-6.svg",
} as const;

export type FigmaIconName = keyof typeof sources;

type FigmaIconProps = {
  name: FigmaIconName;
  size?: number;
  className?: string;
  style?: CSSProperties;
};

export function FigmaIcon({
  name,
  size = 20,
  className,
  style,
}: FigmaIconProps) {
  return (
    <img
      aria-hidden="true"
      alt=""
      className={className}
      height={size}
      src={sources[name]}
      style={{ width: size, height: size, objectFit: "contain", ...style }}
      width={size}
    />
  );
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className="brand">
      <img alt="" height={44} src="/archlink/figma/brand-frame.svg" width={47} />
      {!compact && <span>Archlink</span>}
    </span>
  );
}
