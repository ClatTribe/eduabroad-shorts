import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFonts } from "../fonts";
import { fitSize } from "../text";
import type { VisaSuccessProps } from "./VisaSuccess";

loadFonts();

/**
 * More visa-success celebration designs (1080 x 1350), each its own idea:
 *   VisaStamps    passport page with a big "STUDENT VISA APPROVED" stamp
 *   VisaDoctor    "Future Dr." with a heartbeat line (for MBBS students)
 *   VisaNextStop  "Next stop: <country>" in the destination's flag colours with a golden sun
 * Great Vibes is loaded by VisaSuccess.tsx (same bundle). Never show the visa or passport itself.
 */
const HEAD = "Montserrat, sans-serif";
const BODY = "Lato, sans-serif";
const SCRIPT = "'Great Vibes', cursive";

const Logo: React.FC<{ chip?: boolean; height?: number }> = ({ chip = true, height = 54 }) => (
  <div style={{ background: chip ? "#fff" : "transparent", borderRadius: 16, padding: chip ? "10px 18px" : 0, display: "inline-flex", boxShadow: chip ? "0 10px 26px rgba(0,0,0,0.15)" : "none" }}>
    <Img src={staticFile("brand/edulogo-clean.png")} style={{ height }} />
  </div>
);

const Check: React.FC<{ size: number; color: string; stroke?: string }> = ({ size, color, stroke = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="12" fill={color} />
    <path d="M6.5 12.5l3.5 3.5 7.5-8" stroke={stroke} strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ---------- 1. Passport stamps ----------
const SmallStamp: React.FC<{ x: number; y: number; r: number; color: string; shape: "circle" | "rect" | "oval"; lines: string[] }> = ({ x, y, r, color, shape, lines }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: `rotate(${r}deg)`,
      border: `5px solid ${color}`,
      outline: `2px solid ${color}`,
      outlineOffset: 4,
      borderRadius: shape === "circle" ? "50%" : shape === "oval" ? "50% / 40%" : 10,
      width: shape === "circle" ? 200 : undefined,
      height: shape === "circle" ? 200 : undefined,
      padding: shape === "circle" ? 0 : "10px 20px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      color,
      opacity: 0.55,
      fontFamily: HEAD,
      fontWeight: 900,
      textAlign: "center",
    }}
  >
    {lines.map((l, i) => (
      <div key={i} style={{ fontSize: shape === "circle" ? (i === 0 ? 19 : 16) : i === 0 ? 24 : 18, letterSpacing: shape === "circle" ? 1 : 2 }}>
        {l}
      </div>
    ))}
  </div>
);

export const VisaStamps: React.FC<VisaSuccessProps> = ({ name, country, course }) => (
  <AbsoluteFill style={{ background: "#F5EEDC", overflow: "hidden" }}>
    {/* security-paper pattern */}
    <AbsoluteFill
      style={{
        backgroundImage:
          "repeating-radial-gradient(circle at 20% 30%, rgba(122,90,40,0.06) 0 2px, transparent 2px 22px), repeating-linear-gradient(115deg, rgba(122,90,40,0.05) 0 1px, transparent 1px 16px)",
      }}
    />
    <div style={{ position: "absolute", top: 40, left: 60, right: 60, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Logo />
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 22, letterSpacing: 6, color: "#8B6B3E" }}>VISAS</div>
    </div>
    <SmallStamp x={60} y={930} r={-16} color="#1E4E8C" shape="circle" lines={["EDUABROAD", "STUDENT", "★ ★ ★"]} />
    <SmallStamp x={820} y={170} r={12} color="#2F7D4F" shape="oval" lines={["DEPARTURE", "SOON"]} />
    <SmallStamp x={790} y={960} r={9} color="#7A3E9D" shape="rect" lines={[course.toUpperCase(), "BOUND"]} />

    <div style={{ position: "absolute", top: 200, left: 70, right: 70 }}>
      <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 84, color: "#A51C30", lineHeight: 1, letterSpacing: -2 }}>Stamped &amp;</div>
      <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 84, color: "#A51C30", lineHeight: 1.05, letterSpacing: -2 }}>approved!</div>
    </div>

    {/* the big stamp */}
    <div
      style={{
        position: "absolute",
        top: 470,
        left: 120,
        right: 120,
        transform: "rotate(-7deg)",
        border: "10px solid #B0182E",
        borderRadius: 26,
        padding: "26px 30px",
        color: "#B0182E",
        textAlign: "center",
        fontFamily: HEAD,
        fontWeight: 900,
        boxShadow: "inset 0 0 0 4px rgba(176,24,46,0.35)",
        background: "rgba(176,24,46,0.04)",
      }}
    >
      <div style={{ fontSize: fitSize([country.toUpperCase()], 92, 760, () => 0.15 * country.length, 50), letterSpacing: 8, lineHeight: 1 }}>{country.toUpperCase()}</div>
      <div style={{ height: 5, background: "#B0182E", margin: "16px 40px", opacity: 0.8 }} />
      <div style={{ fontSize: 46, letterSpacing: 6 }}>STUDENT VISA</div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, marginTop: 12 }}>
        <Check size={54} color="#B0182E" stroke="#F5EEDC" />
        <span style={{ fontSize: 62, letterSpacing: 8 }}>APPROVED</span>
      </div>
    </div>

    <div style={{ position: "absolute", top: 860, left: 0, right: 0, textAlign: "center" }}>
      <div style={{ fontFamily: SCRIPT, fontSize: fitSize([name], 130, 860, () => 0, 70), color: "#1E3A5F", lineHeight: 1.1 }}>{name}</div>
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 36, color: "#5B4524", letterSpacing: 2, marginTop: 6 }}>
        {course} in {country}
      </div>
    </div>
    <div style={{ position: "absolute", bottom: 60, left: 0, right: 0, textAlign: "center", fontFamily: BODY, fontWeight: 700, fontSize: 32, color: "#5B4524" }}>
      Congratulations from the whole EduAbroad team · app.goeduabroad.com
    </div>
  </AbsoluteFill>
);

// ---------- 2. Future doctor ----------
export const VisaDoctor: React.FC<VisaSuccessProps> = ({ name, country, course }) => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #EAF7F6 100%)", overflow: "hidden" }}>
    {/* soft plus pattern */}
    <AbsoluteFill
      style={{
        backgroundImage:
          "linear-gradient(#0E9F94 0 0), linear-gradient(#0E9F94 0 0)",
        backgroundSize: "4px 22px, 22px 4px",
        backgroundPosition: "center, center",
        opacity: 0,
      }}
    />
    <svg width={1080} height={1350} style={{ position: "absolute", inset: 0 }}>
      {[...Array(18)].map((_, i) => {
        const x = (i % 6) * 190 + 60 + (Math.floor(i / 6) % 2) * 95;
        const y = Math.floor(i / 6) * 450 + 90;
        return <path key={i} d={`M${x - 11} ${y}h22M${x} ${y - 11}v22`} stroke="#0E9F94" strokeWidth={5} strokeLinecap="round" opacity={0.12} />;
      })}
    </svg>
    <div style={{ position: "absolute", top: 50, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <Logo />
    </div>
    <div style={{ position: "absolute", top: 210, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 30px 14px 16px", borderRadius: 999, background: "#E3F5EA", border: "3px solid #9AD8B1" }}>
        <Check size={46} color="#1F8A4C" />
        <span style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 34, color: "#1F6B3D", letterSpacing: 1 }}>Student visa approved</span>
      </div>
    </div>
    <div style={{ position: "absolute", top: 340, left: 60, right: 60, textAlign: "center" }}>
      <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 150, color: "#0E8C83", lineHeight: 1, letterSpacing: -4 }}>Future Dr.</div>
      <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: fitSize([name], 104, 940, () => 0, 60), color: "#A51C30", lineHeight: 1.1, letterSpacing: -2, marginTop: 12 }}>{name}</div>
    </div>
    {/* heartbeat line */}
    <svg width={1080} height={200} style={{ position: "absolute", top: 640, left: 0 }}>
      <polyline
        points="0,100 300,100 340,100 365,40 395,170 430,15 465,150 490,100 560,100 590,70 615,100 1080,100"
        fill="none"
        stroke="#A51C30"
        strokeWidth={9}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx={1010} cy={100} r={14} fill="#A51C30" />
    </svg>
    <div style={{ position: "absolute", top: 880, left: 100, right: 100, display: "flex", justifyContent: "center", gap: 20 }}>
      {[course, country].map((t) => (
        <div key={t} style={{ padding: "22px 40px", borderRadius: 26, background: "#fff", border: "3px solid #BFE6E2", boxShadow: "0 18px 40px -24px rgba(14,140,131,0.6)", fontFamily: HEAD, fontWeight: 900, fontSize: 50, color: "#0F172A" }}>
          {t}
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", top: 1060, left: 80, right: 80, textAlign: "center", fontFamily: BODY, fontWeight: 700, fontSize: 40, color: "#334155", lineHeight: 1.35 }}>
      Your white coat journey starts now!
    </div>
    <div style={{ position: "absolute", bottom: 60, left: 0, right: 0, textAlign: "center", fontFamily: HEAD, fontWeight: 800, fontSize: 28, color: "#0E8C83" }}>
      From the whole EduAbroad team · app.goeduabroad.com
    </div>
  </AbsoluteFill>
);

// ---------- 3. Next stop ----------
export const VisaNextStop: React.FC<VisaSuccessProps> = ({ name, country, course, flag }) => {
  const [sky, gold] = flag;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(160deg, ${sky} 0%, #0B8AA6 60%, #075E77 100%)`, overflow: "hidden" }}>
      {/* golden sun with rays */}
      <svg width={1080} height={1350} style={{ position: "absolute", inset: 0 }}>
        <g transform="translate(930 170)" opacity={0.9}>
          {[...Array(32)].map((_, i) => (
            <rect key={i} x={-6} y={-260} width={12} height={80} rx={6} fill={gold} opacity={0.55} transform={`rotate(${(i * 360) / 32})`} />
          ))}
          <circle r={140} fill={gold} opacity={0.95} />
        </g>
      </svg>
      {/* ornament band on the left, like the flag's hoist pattern */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: 70,
          backgroundImage: `linear-gradient(45deg, ${gold} 25%, transparent 25%, transparent 75%, ${gold} 75%), linear-gradient(45deg, ${gold} 25%, transparent 25%, transparent 75%, ${gold} 75%)`,
          backgroundSize: "36px 36px",
          backgroundPosition: "0 0, 18px 18px",
          opacity: 0.85,
        }}
      />
      <div style={{ position: "absolute", top: 50, left: 130 }}>
        <Logo />
      </div>
      <div style={{ position: "absolute", top: 400, left: 130, right: 60 }}>
        <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 64, color: "#fff", letterSpacing: 1 }}>Next stop:</div>
        <div
          style={{
            fontFamily: HEAD,
            fontWeight: 900,
            fontSize: fitSize([country.toUpperCase()], 170, 880, () => 0.04 * country.length, 80),
            color: "#fff",
            lineHeight: 1,
            letterSpacing: -2,
            textShadow: "0 10px 30px rgba(0,0,0,0.25)",
          }}
        >
          {country.toUpperCase()}
        </div>
      </div>
      <div style={{ position: "absolute", top: 690, left: 130, right: 70 }}>
        <div style={{ fontFamily: SCRIPT, fontSize: 96, color: gold, lineHeight: 1, textShadow: "0 6px 16px rgba(0,0,0,0.3)" }}>Congratulations,</div>
        <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: fitSize([name], 92, 860, () => 0, 50), color: "#fff", lineHeight: 1.1, marginTop: 8 }}>{name}!</div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1000,
          left: 130,
          right: 70,
          background: "#fff",
          borderRadius: 30,
          padding: "26px 34px",
          display: "flex",
          alignItems: "center",
          gap: 20,
          boxShadow: "0 24px 50px -24px rgba(0,0,0,0.5)",
        }}
      >
        <Check size={64} color="#1F8A4C" />
        <div>
          <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 42, color: "#0F172A" }}>Student visa approved</div>
          <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 32, color: "#475569" }}>
            {course} in {country}. Your journey begins!
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 50, left: 130, right: 60, fontFamily: HEAD, fontWeight: 800, fontSize: 26, color: "rgba(255,255,255,0.85)" }}>
        From the whole EduAbroad team · app.goeduabroad.com
      </div>
    </AbsoluteFill>
  );
};
