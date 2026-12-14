// The preview image WhatsApp, LinkedIn and others show when amforge.in is shared.
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { LIME, MarkSvg, SLATE } from "./brand-image";
import { STATS } from "./content";

// Built once into a static file (static export for Cloudflare Pages).
export const dynamic = "force-static";

export const alt = "Amforge India: steel forgings and CNC-machined parts, made to your drawing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TEXT = "#F4F5EF";
const MUTED = "#B7C4C8";
const RULE = "#2A3B42";

export default async function Image() {
  const font = (f: string) => readFile(join(process.cwd(), "assets/og-fonts", f));
  const [sans500, sans600, mono500] = await Promise.all([
    font("plex-sans-500.woff"),
    font("plex-sans-600.woff"),
    font("plex-mono-500.woff"),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: SLATE, color: TEXT, fontFamily: "Plex Sans", padding: "56px 64px" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <MarkSvg size={52} />
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ fontSize: 26, fontWeight: 600, letterSpacing: 4 }}>AMFORGE</div>
              <div style={{ fontFamily: "Plex Mono", fontSize: 15, letterSpacing: 8, color: MUTED }}>INDIA</div>
            </div>
          </div>

          <div style={{ display: "flex", fontSize: 60, fontWeight: 500, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 680 }}>
            Steel forgings and CNC-machined parts, made to your drawing.
          </div>

          <div style={{ display: "flex", gap: 40, borderTop: `1px solid ${RULE}`, paddingTop: 22 }}>
            {STATS.map((s) => (
              <div key={s.label} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ fontSize: 50, fontWeight: 500, color: LIME, lineHeight: 1 }}>{`${s.value}${s.unit ? " " + s.unit : ""}`}</div>
                <div style={{ fontFamily: "Plex Mono", fontSize: 15, letterSpacing: 1.5, color: MUTED }}>
                  {(s.short ?? s.label).toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "flex-end", width: 380 }}>
          <div style={{ fontFamily: "Plex Mono", fontSize: 15, letterSpacing: 2, color: MUTED }}>FIG. 00 · WELD-NECK FLANGE</div>
          <svg width="380" height="300" viewBox="20 16 200 158" fill="none">
            <path d="M140 34L150 34L150 54L168 110L204 110L204 140L170 140L170 146L140 146Z" fill="rgba(224,239,174,0.14)" stroke={TEXT} strokeWidth="1.4" />
            <rect x="184" y="109" width="8" height="32" fill={SLATE} />
            <path d="M184 110V140M192 110V140M120 34L90 34L90 54L72 110L36 110L36 140L70 140L70 146L120 146" stroke={TEXT} strokeWidth="1.4" />
            <path d="M48 110V140M56 110V140" stroke={TEXT} strokeWidth="1" strokeDasharray="4 3" opacity="0.6" />
            <path d="M120 22V158M188 104V146M52 104V146" stroke={LIME} strokeWidth="1" strokeDasharray="14 3 2 3" />
            <path d="M36 168H204M36 143V171M204 143V171" stroke={LIME} strokeWidth="0.9" />
            <path d="M36 168l6 -2.2v4.4ZM204 168l-6 -2.2v4.4Z" fill={LIME} />
          </svg>
          <div style={{ fontFamily: "Plex Mono", fontSize: 22, letterSpacing: 1, color: LIME }}>amforge.in</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Plex Sans", data: sans500, weight: 500, style: "normal" },
        { name: "Plex Sans", data: sans600, weight: 600, style: "normal" },
        { name: "Plex Mono", data: mono500, weight: 500, style: "normal" },
      ],
    },
  );
}
