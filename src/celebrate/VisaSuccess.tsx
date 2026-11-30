import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFonts } from "../fonts";
import { Card, CheckDot, Frame } from "../posts/Frame";
import { fitSize } from "../text";
import { theme } from "../theme";

loadFonts();

/**
 * "Visa success" congratulations post (1080 x 1350), in the feed-post style.
 * Shows only what the student agreed to share: name, country, course. Never the visa or passport itself.
 */
export type VisaSuccessProps = {
  name: string;
  country: string;
  course: string;
  university?: string;
  /** Two flag colours for the country stripe, e.g. Kazakhstan sky blue + gold. */
  flag: [string, string];
};

// light confetti, placed by hand so it never sits on the text
const CONFETTI: [number, number, number, string, number][] = [
  [120, 250, 18, "#A51C30", 20], [930, 300, 14, "#FCA5A5", -15], [980, 520, 20, "#F2B705", 35],
  [70, 560, 12, "#00AFCA", 10], [1000, 760, 12, "#A51C30", -30], [60, 900, 16, "#F2B705", 45],
  [210, 205, 10, "#00AFCA", 0], [860, 210, 10, "#A51C30", 60],
];

export const VisaSuccess: React.FC<VisaSuccessProps> = ({ name, country, course, university, flag }) => {
  const nameSize = fitSize([name], 128, 920, () => 0, 64);
  const rows: [string, string][] = [["Country", country], ["Course", course], ...(university ? ([["University", university]] as [string, string][]) : [])];
  return (
    <AbsoluteFill>
      <Frame series="Visa success" index={0} total={1}>
        {CONFETTI.map(([x, y, s, c, r], i) => (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s * 0.5, background: c, borderRadius: 3, transform: `rotate(${r}deg)`, opacity: 0.85 }} />
        ))}
        <div style={{ position: "absolute", top: 200, bottom: 130, left: 80, right: 80, display: "flex", flexDirection: "column", justifyContent: "center", gap: 34 }}>
          <div style={{ fontFamily: theme.font.body, fontWeight: 700, fontSize: 44, color: theme.color.muted }}>Congratulations,</div>
          <div
            style={{
              fontFamily: theme.font.heading,
              fontWeight: 900,
              fontSize: nameSize,
              lineHeight: 1.0,
              letterSpacing: -3,
              backgroundImage: theme.gradient.headlineText,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              paddingBottom: 8,
            }}
          >
            {name}!
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <CheckDot size={72} />
            <div style={{ fontFamily: theme.font.heading, fontWeight: 900, fontSize: 54, color: theme.color.ink }}>Student visa approved</div>
          </div>
          <Card style={{ padding: "34px 40px", display: "grid", gap: 18 }}>
            {rows.map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 24 }}>
                <span style={{ fontFamily: theme.font.heading, fontWeight: 800, fontSize: 26, letterSpacing: 2.5, textTransform: "uppercase", color: theme.color.crimson }}>{k}</span>
                <span style={{ fontFamily: theme.font.heading, fontWeight: 900, fontSize: 46, color: theme.color.ink, textAlign: "right" }}>{v}</span>
              </div>
            ))}
            <div style={{ height: 12, borderRadius: 6, background: `linear-gradient(to right, ${flag[0]} 0 75%, ${flag[1]} 75% 100%)`, marginTop: 6 }} />
          </Card>
          <div style={{ fontFamily: theme.font.body, fontWeight: 700, fontSize: 40, lineHeight: 1.4, color: theme.color.body }}>
            A new chapter starts now. All the best for your journey, from the whole EduAbroad team.
          </div>
        </div>
      </Frame>
    </AbsoluteFill>
  );
};
