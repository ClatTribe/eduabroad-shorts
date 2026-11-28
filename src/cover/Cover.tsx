import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFonts } from "../fonts";
import { fitSize } from "../text";
import { theme } from "../theme";

loadFonts();

/**
 * Cover image for a Short / Reel (1080 x 1920): crimson, with the hook in big white type, so the
 * video reads at a glance in the Instagram grid and on YouTube instead of showing a blank first frame.
 * Everything important sits between y 300 and 1620, inside the 3:4 crop Instagram uses on the profile grid.
 */
export type CoverProps = {
  series: string; // pill, e.g. "Myth vs Fact" or "SAT Math · Algebra"
  line1: string;
  line2: string; // shown in pink
  sub?: string;
  card?: string[]; // optional white card under the title (the SAT question and its options)
};

export const Cover: React.FC<CoverProps> = ({ series, line1, line2, sub, card }) => {
  // big type that wraps by word; sized so the longest single word still fits the width
  const words = `${line1} ${line2}`.split(/\s+/);
  const titleSize = Math.min(fitSize(words, card ? 130 : 175, 920, () => 0, 64), card ? 130 : 175);
  // the last card line holds the options ("A) 6  B) 8 ..."): show them as a 2 x 2 grid
  const last = card?.[card.length - 1] ?? "";
  const options = /^A\)/.test(last) ? last.split(/\s{2,}/) : null;
  const text = options ? card!.slice(0, -1) : card;
  return (
    <AbsoluteFill style={{ background: theme.gradient.darkPanel, fontFamily: theme.font.heading }}>
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 2px, transparent 2px), linear-gradient(to bottom, rgba(255,255,255,0.06) 2px, transparent 2px)",
          backgroundSize: "120px 120px",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 300,
          bottom: 300,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: card ? 44 : 56,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
          <div style={{ background: "#fff", borderRadius: 20, padding: "14px 20px", display: "flex" }}>
            <Img src={staticFile("brand/edulogo-clean.png")} style={{ height: 62 }} />
          </div>
          <div
            style={{
              padding: "14px 28px",
              borderRadius: 999,
              border: "3px solid rgba(255,255,255,0.55)",
              color: "#fff",
              fontWeight: 900,
              fontSize: 30,
              letterSpacing: 2,
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            {series}
          </div>
        </div>
        <div style={{ fontWeight: 900, fontSize: titleSize, lineHeight: 1.02, letterSpacing: -3, color: "#fff", textWrap: "balance" }}>
          <div>{line1}</div>
          <div style={{ color: theme.color.pinkBorder }}>{line2}</div>
        </div>
        {card ? (
          <div
            style={{
              background: "#fff",
              borderRadius: 32,
              padding: "36px 40px",
              boxShadow: "0 30px 60px -30px rgba(0,0,0,0.6)",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            {(text ?? []).map((l, i) => (
              <div key={i} style={{ fontFamily: theme.font.body, fontWeight: 700, fontSize: 44, lineHeight: 1.35, color: theme.color.ink }}>
                {l}
              </div>
            ))}
            {options ? (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 8 }}>
                {options.map((o) => (
                  <div
                    key={o}
                    style={{
                      padding: "14px 20px",
                      borderRadius: 16,
                      background: theme.color.pinkBg,
                      border: `2px solid ${theme.color.pinkBorder}`,
                      fontWeight: 800,
                      fontSize: 38,
                      color: theme.color.ink,
                    }}
                  >
                    {o}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
        {sub ? <div style={{ fontFamily: theme.font.body, fontWeight: 700, fontSize: 48, color: "rgba(255,255,255,0.88)" }}>{sub}</div> : null}
      </div>
    </AbsoluteFill>
  );
};
