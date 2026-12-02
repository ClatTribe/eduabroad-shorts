import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { theme } from "../theme";
import type { PostContent, Step } from "./post";

/**
 * The cream-and-gold look for the MBBS Abroad, Parents' Corner MBBS and Scholarship of the Week series
 * (the style the owner chose for the first MBBS visa post). Condensed crimson headlines (Oswald),
 * a gold script line (Great Vibes), soft sunrise glow, gold confetti, and one series artwork made once.
 */
const CRIMSON = "#A61B29";
const CRIMSON_DEEP = "#7E1220";
const GOLD = "#C9971C";
const GOLD_SOFT = "#E3C27A";
const INK = "#2B1A14";
const BODY = "#4A3A33";
const CREAM = { mbbs: "#F7EAD6", scholarship: "#FEF7E9" } as const;
const ART = { mbbs: "series/mbbs-art.png", scholarship: "series/scholarship-art.png" } as const;
type Look = keyof typeof CREAM;

const DISPLAY = "Oswald, 'Montserrat', sans-serif";
const SCRIPT = "'Great Vibes', cursive";
const SANS = "Lato, sans-serif";
const W = 1080;
const PAD = 84;

// Oswald 700 uppercase is about 0.47em per character on average; keep a margin.
const fitDisplay = (text: string, max: number, width = W - 2 * PAD) =>
  Math.min(max, Math.floor(width / (Math.max(...text.split("\n").map((l) => l.length)) * 0.56)));

// deterministic confetti, kept to the edges
const rand = (s: number) => {
  const x = Math.sin(s * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const CONFETTI = Array.from({ length: 34 }, (_, i) => {
  const side = rand(i + 1) < 0.5;
  return {
    x: side ? rand(i + 3) * 120 + 10 : 950 + rand(i + 3) * 110,
    y: 150 + rand(i + 5) * 1050,
    w: 6 + rand(i + 7) * 10,
    h: 4 + rand(i + 9) * 6,
    r: rand(i + 11) * 360,
    o: 0.35 + rand(i + 13) * 0.5,
  };
});

const Backdrop: React.FC<{ look: Look }> = ({ look }) => (
  <AbsoluteFill style={{ backgroundColor: CREAM[look] }}>
    <AbsoluteFill
      style={{ background: "radial-gradient(ellipse 70% 45% at 85% 8%, rgba(255,214,140,0.55), transparent 70%)" }}
    />
    <AbsoluteFill
      style={{ background: "radial-gradient(ellipse 60% 40% at 10% 100%, rgba(255,226,170,0.45), transparent 70%)" }}
    />
    {CONFETTI.map((p, i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          left: p.x,
          top: p.y,
          width: p.w,
          height: p.h,
          borderRadius: 2,
          background: GOLD_SOFT,
          opacity: p.o,
          transform: `rotate(${p.r}deg)`,
        }}
      />
    ))}
  </AbsoluteFill>
);

/** Header (real logo + gold-ringed series pill) and footer (site + swipe dots). */
const Shell: React.FC<{ look: Look; series: string; index: number; total: number; children: React.ReactNode }> = ({
  look,
  series,
  index,
  total,
  children,
}) => (
  <AbsoluteFill style={{ fontFamily: SANS }}>
    <Backdrop look={look} />
    <div
      style={{
        position: "absolute",
        top: 54,
        left: PAD,
        right: PAD,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Img src={staticFile("brand/edulogo-clean.png")} style={{ height: 64 }} />
      <div
        style={{
          padding: "11px 24px",
          borderRadius: 999,
          border: `2.5px solid ${GOLD}`,
          background: "rgba(255,255,255,0.6)",
          color: CRIMSON,
          fontFamily: DISPLAY,
          fontWeight: 600,
          fontSize: 25,
          letterSpacing: 3,
          textTransform: "uppercase",
        }}
      >
        {series}
      </div>
    </div>
    {children}
    <div
      style={{
        position: "absolute",
        bottom: 48,
        left: PAD,
        right: PAD,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        fontFamily: SANS,
        fontWeight: 700,
        fontSize: 25,
        color: BODY,
      }}
    >
      <span>app.goeduabroad.com</span>
      {total > 1 ? (
        <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {Array.from({ length: total }).map((_, i) => (
            <span
              key={i}
              style={{
                width: i === index ? 32 : 11,
                height: 11,
                borderRadius: 6,
                background: i === index ? CRIMSON : GOLD_SOFT,
              }}
            />
          ))}
          {index < total - 1 ? <span style={{ marginLeft: 8, color: CRIMSON }}>Swipe →</span> : null}
        </span>
      ) : null}
    </div>
  </AbsoluteFill>
);

const Script: React.FC<{ children: React.ReactNode; size?: number; color?: string }> = ({ children, size = 76, color = GOLD }) => (
  <div style={{ fontFamily: SCRIPT, fontSize: size, color, lineHeight: 1.1 }}>{children}</div>
);

const Display: React.FC<{ text: string; max: number; color?: string; width?: number }> = ({ text, max, color = CRIMSON, width }) => (
  <div
    style={{
      fontFamily: DISPLAY,
      fontWeight: 700,
      fontSize: fitDisplay(text.toUpperCase(), max, width),
      lineHeight: 1.02,
      letterSpacing: 0.5,
      color,
      textTransform: "uppercase",
      whiteSpace: "pre-line",
    }}
  >
    {text}
  </div>
);

const GoldRule: React.FC<{ width?: number }> = ({ width = 360 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, width }}>
    <div style={{ flex: 1, height: 2, background: GOLD_SOFT }} />
    <div style={{ width: 10, height: 10, transform: "rotate(45deg)", background: GOLD }} />
    <div style={{ flex: 1, height: 2, background: GOLD_SOFT }} />
  </div>
);

/** The series artwork, faded into the cream at its edges. */
const Art: React.FC<{ look: Look; size: number; style?: React.CSSProperties }> = ({ look, size, style }) => (
  <Img
    src={staticFile(ART[look])}
    style={{
      position: "absolute",
      width: size,
      height: size,
      WebkitMaskImage: "radial-gradient(circle at 50% 50%, black 52%, transparent 71%)",
      maskImage: "radial-gradient(circle at 50% 50%, black 52%, transparent 71%)",
      ...style,
    }}
  />
);

// ---------------------------------------------------------------- MBBS (students and parents)

type Mbbs = Extract<PostContent, { type: "mbbs" }>;

const MbbsCover: React.FC<{ c: Mbbs }> = ({ c }) => (
  <>
    <Art look="mbbs" size={620} style={{ right: 10, bottom: 50 }} />
    <div style={{ position: "absolute", top: 190, left: PAD, right: PAD, display: "flex", flexDirection: "column", gap: 18 }}>
      <Script>{c.kicker}</Script>
      <Display text={c.title} max={150} />
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: 1.35, color: BODY, maxWidth: 820, marginTop: 6 }}>
        {c.subtitle}
      </div>
      <GoldRule />
      <div style={{ fontFamily: DISPLAY, fontWeight: 600, fontSize: 34, letterSpacing: 2, color: CRIMSON_DEEP, textTransform: "uppercase" }}>
        {c.points.length} {c.variant === "parents" ? "honest answers" : "things to know"} →
      </div>
    </div>
  </>
);

const MbbsPoint: React.FC<{ p: Step; n: number; c: Mbbs }> = ({ p, n, c }) => (
  <>
    <Art look="mbbs" size={500} style={{ right: -40, bottom: 40, opacity: 0.95 }} />
    <div style={{ position: "absolute", top: 210, left: PAD, right: PAD, display: "flex", flexDirection: "column", gap: 26 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
        <div style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 190, lineHeight: 0.9, color: GOLD }}>{String(n).padStart(2, "0")}</div>
        <Script size={58} color={CRIMSON}>
          {c.variant === "parents" ? "for parents" : "MBBS abroad"}
        </Script>
      </div>
      <Display text={p.title} max={104} color={INK} />
      <GoldRule width={300} />
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 46, lineHeight: 1.42, color: BODY, maxWidth: 860 }}>{p.detail}</div>
      {p.tip ? (
        <div
          style={{
            alignSelf: "flex-start",
            marginTop: 8,
            padding: "14px 24px",
            borderRadius: 18,
            border: `2px solid ${GOLD_SOFT}`,
            background: "rgba(255,255,255,0.65)",
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: 30,
            color: CRIMSON_DEEP,
            maxWidth: 640,
          }}
        >
          {p.tip}
        </div>
      ) : null}
    </div>
  </>
);

const MbbsClosing: React.FC<{ c: Mbbs }> = ({ c }) => (
  <>
    <Art look="mbbs" size={620} style={{ left: 230, bottom: 60 }} />
    <div style={{ position: "absolute", top: 200, left: PAD, right: PAD, display: "flex", flexDirection: "column", alignItems: "center", gap: 20, textAlign: "center" }}>
      <Script>{c.variant === "parents" ? "Send this to your family" : "Save this for later"}</Script>
      <Display text={c.closing} max={110} />
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 36, color: BODY, lineHeight: 1.4, maxWidth: 820 }}>
        MBBS with EduAbroad: {c.countries ?? "Kyrgyzstan, Georgia, Italy, Uzbekistan, Germany, Kazakhstan"}
      </div>
      {c.checkedLine ? (
        <div
          style={{
            marginTop: 6,
            padding: "12px 22px",
            borderRadius: 999,
            border: `2px solid ${GOLD}`,
            background: "rgba(255,255,255,0.7)",
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: 26,
            color: CRIMSON_DEEP,
          }}
        >
          {c.checkedLine}
        </div>
      ) : null}
    </div>
  </>
);

export const MbbsSlide: React.FC<{ c: Mbbs; index: number; total: number }> = ({ c, index, total }) => {
  const series = c.variant === "parents" ? "Parents' Corner · MBBS" : "MBBS Abroad";
  let inner: React.ReactNode;
  if (index === 0) inner = <MbbsCover c={c} />;
  else if (index === total - 1) inner = <MbbsClosing c={c} />;
  else inner = <MbbsPoint p={c.points[index - 1]} n={index} c={c} />;
  return (
    <Shell look="mbbs" series={series} index={index} total={total}>
      {inner}
    </Shell>
  );
};

// ---------------------------------------------------------------- Scholarship of the Week

type Sch = Extract<PostContent, { type: "scholarship" }>;

const Chip: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div
    style={{
      padding: "12px 22px",
      borderRadius: 20,
      background: "rgba(255,255,255,0.75)",
      border: `2px solid ${GOLD_SOFT}`,
      display: "flex",
      flexDirection: "column",
      gap: 4,
      minWidth: 0,
    }}
  >
    <div style={{ fontFamily: DISPLAY, fontWeight: 600, fontSize: 22, letterSpacing: 2.5, color: GOLD, textTransform: "uppercase" }}>{label}</div>
    <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 32, color: INK, lineHeight: 1.2 }}>{value}</div>
  </div>
);

export const ScholarshipSlide: React.FC<{ c: Sch }> = ({ c }) => (
  <Shell look="scholarship" series="Scholarship of the Week" index={0} total={1}>
    <Art look="scholarship" size={430} style={{ right: 10, top: 118 }} />
    <div style={{ position: "absolute", top: 190, left: PAD, width: 600, display: "flex", flexDirection: "column", gap: 10 }}>
      <Script size={70}>This week's pick</Script>
      <div style={{ fontFamily: DISPLAY, fontWeight: 600, fontSize: 30, letterSpacing: 3, color: CRIMSON_DEEP, textTransform: "uppercase" }}>
        {c.country}
      </div>
    </div>
    <div style={{ position: "absolute", top: 545, left: PAD, right: PAD, display: "flex", flexDirection: "column", gap: 18 }}>
      <Display text={c.name} max={88} />
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 38, color: BODY }}>{c.provider}</div>
      <GoldRule />
      <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginTop: 4 }}>
        <div style={{ fontFamily: DISPLAY, fontWeight: 600, fontSize: 30, letterSpacing: 2.5, color: GOLD, textTransform: "uppercase" }}>Worth</div>
        <div style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: fitDisplay(c.value, 92, 760), color: INK, lineHeight: 1 }}>{c.value}</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 6 }}>
        <Chip label="Deadline" value={c.deadline} />
        <Chip label="Open to" value={c.openTo} />
        <Chip label="Field of study" value={c.field} />
        <Chip label="For" value={c.level} />
      </div>
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 27, color: BODY, lineHeight: 1.35, marginTop: 4 }}>
        Find it on <span style={{ color: CRIMSON }}>EduAbroad Scholarship Finder</span>. Details as listed there; always confirm on the official page before applying.
      </div>
    </div>
  </Shell>
);
