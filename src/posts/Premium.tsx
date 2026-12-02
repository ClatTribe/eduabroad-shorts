import React from "react";
import { fitSize } from "../text";
import { theme } from "../theme";
import { BOTTOM, Card, CheckDot, Frame, Headline, PAD, TOP } from "./Frame";
import type { PostContent, Step } from "./post";

/**
 * MBBS Abroad, Parents' Corner MBBS and Scholarship of the Week, in the house theme (grid paper, crimson,
 * Montserrat / Lato, same header and footer as every post) but each with a layout of its own:
 *  - MBBS Abroad: "rule cards", each with a source strip naming the official NMC document
 *  - Parents' Corner MBBS: a chat between a parent (pink bubble) and EduAbroad (white bubble)
 *  - Scholarship of the Week: a ticket with the value in big crimson type and a tear-off info stub
 */
const C = theme.color;
const H = theme.font.heading;
const B = theme.font.body;
const W = 1080;
const INNER = W - 2 * PAD;

const DEFAULT_COUNTRIES = ["Kyrgyzstan", "Georgia", "Italy", "Uzbekistan", "Germany", "Kazakhstan"];

// ------------------------------------------------------------------ small pieces

/** Line icon of a stethoscope (drawn, so no artwork is needed). */
const Stethoscope: React.FC<{ size: number; color: string; opacity?: number; style?: React.CSSProperties }> = ({
  size,
  color,
  opacity = 1,
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 120 120" fill="none" style={{ opacity, ...style }}>
    <path d="M30 14v26c0 16 12 28 26 28s26-12 26-28V14" stroke={color} strokeWidth="7" strokeLinecap="round" />
    <path d="M22 14h16M74 14h16" stroke={color} strokeWidth="7" strokeLinecap="round" />
    <path d="M56 68v14c0 14 10 24 24 24s20-10 20-22V74" stroke={color} strokeWidth="7" strokeLinecap="round" />
    <circle cx="100" cy="64" r="11" stroke={color} strokeWidth="7" />
  </svg>
);

const Shield: React.FC<{ size?: number; color?: string }> = ({ size = 30, color = C.crimson }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 2.5l8 3v6c0 5-3.5 8.6-8 10-4.5-1.4-8-5-8-10v-6l8-3z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
    <path d="M8.5 12l2.5 2.5 4.5-5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Pill: React.FC<{ children: React.ReactNode; onDark?: boolean; style?: React.CSSProperties }> = ({
  children,
  onDark,
  style,
}) => (
  <div
    style={{
      alignSelf: "flex-start",
      padding: "12px 26px",
      borderRadius: 999,
      border: `2.5px solid ${onDark ? "rgba(255,255,255,0.55)" : C.pinkBorder}`,
      background: onDark ? "rgba(255,255,255,0.1)" : C.white,
      color: onDark ? C.white : C.crimson,
      fontFamily: H,
      fontWeight: 800,
      fontSize: 26,
      letterSpacing: 2,
      textTransform: "uppercase",
      ...style,
    }}
  >
    {children}
  </div>
);

const Area: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    style={{
      position: "absolute",
      top: TOP,
      bottom: 1350 - BOTTOM,
      left: PAD,
      right: PAD,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: 36,
      ...style,
    }}
  >
    {children}
  </div>
);

const headSize = (text: string, max: number) =>
  Math.min(max, fitSize(text.split("\n"), max, INNER, () => 0, 56));

// ------------------------------------------------------------------ MBBS Abroad (students): rule cards

type Mbbs = Extract<PostContent, { type: "mbbs" }>;

const StudentsCover: React.FC<{ c: Mbbs }> = ({ c }) => {
  const lines = c.title.split("\n");
  const size = headSize(c.title, 104);
  return (
    <>
      <Stethoscope size={520} color={C.white} opacity={0.1} style={{ position: "absolute", right: -60, bottom: 120 }} />
      <Area style={{ justifyContent: "center", gap: 34 }}>
        <Pill onDark>{c.kicker}</Pill>
        <div style={{ fontFamily: H, fontWeight: 900, fontSize: size, lineHeight: 1.05, letterSpacing: -2, color: C.white }}>
          {lines.map((l, i) => (
            <div key={i} style={{ color: i === lines.length - 1 ? C.pinkBorder : C.white }}>
              {l}
            </div>
          ))}
        </div>
        <div style={{ fontFamily: B, fontWeight: 700, fontSize: 42, lineHeight: 1.4, color: "rgba(255,255,255,0.9)", maxWidth: 860 }}>
          {c.subtitle}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 10 }}>
          <div
            style={{
              padding: "16px 30px",
              borderRadius: theme.radius.button,
              background: C.white,
              color: C.crimson,
              fontFamily: H,
              fontWeight: 900,
              fontSize: 34,
            }}
          >
            {c.points.length} {c.points.every((x) => x.source) ? "rule cards" : c.points.some((x) => x.source) ? "cards" : "tips"} →
          </div>
          <div style={{ fontFamily: B, fontWeight: 700, fontSize: 30, color: "rgba(255,255,255,0.8)" }}>Swipe and save</div>
        </div>
      </Area>
    </>
  );
};

const RuleCard: React.FC<{ p: Step & { source?: string }; n: number; total: number; label: string }> = ({ p, n, total, label }) => (
  <Area style={{ gap: 0 }}>
    {/* folder tab */}
    <div style={{ display: "flex" }}>
      <div
        style={{
          padding: "16px 34px 26px",
          borderRadius: "28px 28px 0 0",
          background: theme.gradient.button,
          color: C.white,
          fontFamily: H,
          fontWeight: 900,
          fontSize: 30,
          letterSpacing: 2,
          textTransform: "uppercase",
          marginBottom: -14,
        }}
      >
        {label} {String(n).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>
    </div>
    <Card style={{ padding: "64px 56px 0", borderRadius: "0 36px 36px 36px", overflow: "hidden" }}>
      <div style={{ display: "flex", gap: 30, alignItems: "flex-start" }}>
        <CheckDot size={84} />
        <div
          style={{
            fontFamily: H,
            fontWeight: 900,
            fontSize: Math.min(74, fitSize([p.title], 74, INNER - 230, () => 0, 50)),
            lineHeight: 1.08,
            letterSpacing: -1.5,
            color: C.ink,
          }}
        >
          {p.title}
        </div>
      </div>
      <div style={{ fontFamily: B, fontWeight: 700, fontSize: 46, lineHeight: 1.45, color: C.body, marginTop: 34 }}>{p.detail}</div>
      {p.tip ? (
        <div
          style={{
            marginTop: 30,
            padding: "20px 26px",
            borderRadius: 22,
            background: C.pinkBg,
            border: `2px solid ${C.pinkBorder}`,
            fontFamily: B,
            fontWeight: 900,
            fontSize: 34,
            lineHeight: 1.35,
            color: C.crimson,
          }}
        >
          ⚠ {p.tip}
        </div>
      ) : null}
      <div
        style={{
          margin: "48px -56px 0",
          padding: "22px 56px",
          background: C.pinkBg,
          borderTop: `2px dashed ${C.pinkBorder}`,
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontFamily: B,
          fontWeight: 700,
          fontSize: 28,
          color: C.crimsonDeep,
          minHeight: 40,
        }}
      >
        {p.source ? (
          <>
            <Shield />
            <span>Source: {p.source}</span>
          </>
        ) : (
          <span style={{ color: C.muted }}>Good practice from the EduAbroad team</span>
        )}
      </div>
    </Card>
  </Area>
);

const Closing: React.FC<{ c: Mbbs; parents: boolean }> = ({ c, parents }) => {
  const countries = c.countries ? c.countries.split(/,\s*/) : DEFAULT_COUNTRIES;
  return (
    <>
      <Stethoscope size={440} color={C.white} opacity={0.08} style={{ position: "absolute", left: -80, bottom: 140 }} />
      <Area style={{ alignItems: "center", textAlign: "center", gap: 34 }}>
        <Pill onDark style={{ alignSelf: "center" }}>
          {parents ? "Send this to your family" : "Save this for later"}
        </Pill>
        <Headline line1={c.closing} size={headSize(c.closing, 84)} onDark align="center" />
        <div style={{ fontFamily: H, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: "rgba(255,255,255,0.8)", textTransform: "uppercase", marginTop: 10 }}>
          MBBS with EduAbroad in
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14, maxWidth: 900 }}>
          {countries.map((k) => (
            <div
              key={k}
              style={{
                padding: "12px 24px",
                borderRadius: 999,
                border: "2.5px solid rgba(255,255,255,0.55)",
                color: C.white,
                fontFamily: H,
                fontWeight: 800,
                fontSize: 30,
              }}
            >
              {k}
            </div>
          ))}
        </div>
        {c.checkedLine ? (
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: B, fontWeight: 700, fontSize: 28, color: "rgba(255,255,255,0.85)", marginTop: 12 }}>
            <Shield color={C.white} />
            {c.checkedLine}
          </div>
        ) : null}
      </Area>
    </>
  );
};

// ------------------------------------------------------------------ Parents' Corner MBBS: a chat

const Bubble: React.FC<{ from: "parent" | "us"; children: React.ReactNode; style?: React.CSSProperties }> = ({ from, children, style }) => {
  const parent = from === "parent";
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: parent ? "flex-start" : "flex-end", gap: 12, ...style }}>
      <div style={{ fontFamily: H, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: parent ? C.crimson : C.muted, textTransform: "uppercase" }}>
        {parent ? "A parent asks" : "EduAbroad"}
      </div>
      <div
        style={{
          maxWidth: 830,
          padding: "34px 40px",
          borderRadius: parent ? "8px 44px 44px 44px" : "44px 8px 44px 44px",
          background: parent ? theme.gradient.button : C.white,
          border: parent ? "none" : `3px solid ${C.pinkBorder}`,
          boxShadow: parent ? theme.shadow.crimsonButton : theme.shadow.card,
          color: parent ? C.white : C.ink,
        }}
      >
        {children}
      </div>
    </div>
  );
};

const ParentsCover: React.FC<{ c: Mbbs }> = ({ c }) => {
  const q = c.title.replace(/\n/g, " ");
  return (
    <Area style={{ gap: 44 }}>
      <Bubble from="parent">
        <div style={{ fontFamily: H, fontWeight: 900, fontSize: Math.min(76, fitSize(q.split(" ").reduce<string[]>((a, w) => {
          const last = a[a.length - 1];
          if (last && (last + " " + w).length <= 18) a[a.length - 1] = last + " " + w;
          else a.push(w);
          return a;
        }, []), 76, 750, () => 0, 52)), lineHeight: 1.12, letterSpacing: -1 }}>{q}</div>
      </Bubble>
      <Bubble from="us">
        <div style={{ fontFamily: B, fontWeight: 700, fontSize: 40, lineHeight: 1.42, color: C.body }}>{c.subtitle}</div>
        <div style={{ fontFamily: H, fontWeight: 900, fontSize: 32, color: C.crimson, marginTop: 18 }}>
          {c.points.length} honest answers →
        </div>
      </Bubble>
    </Area>
  );
};

const ParentsAnswer: React.FC<{ c: Mbbs; p: Step & { source?: string }; n: number }> = ({ c, p, n }) => (
  <Area style={{ gap: 36 }}>
    <Bubble from="parent" style={{ opacity: 0.55 }}>
      <div style={{ fontFamily: H, fontWeight: 900, fontSize: 36, lineHeight: 1.2 }}>{c.title.replace(/\n/g, " ")}</div>
    </Bubble>
    <Bubble from="us">
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <div
          style={{
            flexShrink: 0,
            width: 78,
            height: 78,
            borderRadius: 999,
            background: theme.gradient.button,
            color: C.white,
            fontFamily: H,
            fontWeight: 900,
            fontSize: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {n}
        </div>
        <div style={{ fontFamily: H, fontWeight: 900, fontSize: Math.min(60, fitSize([p.title], 60, 640, () => 0, 44)), lineHeight: 1.1, color: C.crimson }}>
          {p.title}
        </div>
      </div>
      <div style={{ fontFamily: B, fontWeight: 700, fontSize: 44, lineHeight: 1.45, color: C.body, marginTop: 24 }}>{p.detail}</div>
      {p.tip ? (
        <div style={{ fontFamily: B, fontWeight: 900, fontSize: 34, color: C.crimson, marginTop: 20 }}>{p.tip}</div>
      ) : null}
      {p.source ? (
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 24, fontFamily: B, fontWeight: 700, fontSize: 26, color: C.crimsonDeep }}>
          <Shield size={26} />
          Source: {p.source}
        </div>
      ) : null}
    </Bubble>
  </Area>
);

export const MbbsSlide: React.FC<{ c: Mbbs; index: number; total: number }> = ({ c, index, total }) => {
  const parents = c.variant === "parents";
  const last = index === total - 1;
  const tone = index === 0 ? (parents ? "pink" : "crimson") : last ? "crimson" : parents ? "pink" : "light";
  let inner: React.ReactNode;
  if (last) inner = <Closing c={c} parents={parents} />;
  else if (index === 0) inner = parents ? <ParentsCover c={c} /> : <StudentsCover c={c} />;
  else if (parents) inner = <ParentsAnswer c={c} p={c.points[index - 1]} n={index} />;
  else {
    const p = c.points[index - 1];
    const label = /^myth:/i.test(p.title) ? "Myth" : p.source ? "Rule" : "Tip";
    inner = <RuleCard p={p} n={index} total={c.points.length} label={label} />;
  }
  return (
    <Frame series={parents ? "Parents' Corner · MBBS" : "MBBS Abroad"} index={index} total={total} tone={tone}>
      {inner}
    </Frame>
  );
};

// ------------------------------------------------------------------ Scholarship of the Week: a ticket

type Sch = Extract<PostContent, { type: "scholarship" }>;

const Globe: React.FC<{ size?: number; color?: string }> = ({ size = 34, color = C.white }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2" />
    <path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" stroke={color} strokeWidth="2" />
  </svg>
);

const Cell: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }}>
    <div style={{ fontFamily: H, fontWeight: 800, fontSize: 22, letterSpacing: 2, color: C.crimson, textTransform: "uppercase" }}>{label}</div>
    <div style={{ fontFamily: H, fontWeight: 900, fontSize: 34, color: C.ink, lineHeight: 1.15 }}>{value}</div>
  </div>
);

export const ScholarshipSlide: React.FC<{ c: Sch }> = ({ c }) => {
  const nameSize = Math.min(66, fitSize([c.name], 66, INNER - 112, () => 0, 44) * (c.name.length > 26 ? 1 : 1));
  const valueSize = Math.min(124, fitSize([c.value], 124, INNER - 112, () => 0, 64));
  return (
    <Frame series="Scholarship of the Week" index={0} total={1} tone="light">
      <Area style={{ gap: 30, justifyContent: "flex-start", top: TOP + 10 }}>
        <div style={{ borderRadius: 40, boxShadow: theme.shadow.card, background: C.white, border: `3px solid ${C.pinkBorder}`, overflow: "hidden", position: "relative" }}>
          {/* band */}
          <div style={{ background: theme.gradient.darkPanel, padding: "28px 56px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: H, fontWeight: 900, fontSize: 30, letterSpacing: 2, color: C.white, textTransform: "uppercase" }}>
              <Globe /> {c.country}
            </div>
            <div style={{ fontFamily: H, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: C.pinkBorder, textTransform: "uppercase" }}>This week's pick</div>
          </div>
          {/* main */}
          <div style={{ padding: "40px 56px 34px", display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontFamily: H, fontWeight: 900, fontSize: nameSize, lineHeight: 1.1, letterSpacing: -1, color: C.ink }}>{c.name}</div>
            <div style={{ fontFamily: B, fontWeight: 700, fontSize: 36, color: C.body }}>{c.provider}</div>
            <div style={{ fontFamily: H, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: C.muted, textTransform: "uppercase", marginTop: 22 }}>Worth</div>
            <div
              style={{
                fontFamily: H,
                fontWeight: 900,
                fontSize: valueSize,
                lineHeight: 1.02,
                letterSpacing: -3,
                backgroundImage: theme.gradient.headlineText,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                paddingBottom: 8,
              }}
            >
              {c.value}
            </div>
          </div>
          {/* perforation */}
          <div style={{ position: "relative", height: 0, borderTop: `4px dashed ${C.pinkBorder}`, margin: "0 40px" }} />
          <div style={{ position: "absolute", left: -26, bottom: 236, width: 52, height: 52, borderRadius: 999, background: C.white, border: `3px solid ${C.pinkBorder}` }} />
          <div style={{ position: "absolute", right: -26, bottom: 236, width: 52, height: 52, borderRadius: 999, background: C.white, border: `3px solid ${C.pinkBorder}` }} />
          {/* stub */}
          <div style={{ padding: "34px 56px 40px", background: C.pinkBg, display: "grid", gridTemplateColumns: "1fr 1fr", rowGap: 28, columnGap: 30, height: 236, boxSizing: "border-box" }}>
            <Cell label="Deadline" value={c.deadline} />
            <Cell label="Open to" value={c.openTo} />
            <Cell label="Field" value={c.field} />
            <Cell label="For" value={c.level} />
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 6 }}>
          <div
            style={{
              padding: "20px 34px",
              borderRadius: theme.radius.button,
              background: theme.gradient.button,
              boxShadow: theme.shadow.crimsonButton,
              color: C.white,
              fontFamily: H,
              fontWeight: 900,
              fontSize: 32,
              whiteSpace: "nowrap",
            }}
          >
            Find it on Scholarship Finder
          </div>
          <div style={{ fontFamily: B, fontWeight: 700, fontSize: 25, lineHeight: 1.35, color: C.muted }}>
            As listed there. Always confirm on the official page.
          </div>
        </div>
      </Area>
    </Frame>
  );
};
