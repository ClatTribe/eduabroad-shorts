import React from "react";
import { AbsoluteFill, cancelRender, continueRender, delayRender, Img, staticFile } from "remotion";
import { loadFonts } from "../fonts";
import { fitSize } from "../text";

loadFonts();

// Great Vibes (SIL OFL), the gold script for "Congratulations"
let scriptStarted = false;
const loadScript = () => {
  if (scriptStarted || typeof document === "undefined") return;
  scriptStarted = true;
  const handle = delayRender("Loading Great Vibes");
  new FontFace("Great Vibes", `url(${staticFile("fonts/great-vibes.woff2")}) format("woff2")`)
    .load()
    .then((f) => {
      document.fonts.add(f);
      continueRender(handle);
    })
    .catch((e) => cancelRender(e));
};
loadScript();

/**
 * Visa success celebration post (1080 x 1350): festive crimson with gold confetti, a script
 * "Congratulations", and a boarding-pass ticket with a "VISA APPROVED" stamp.
 * Only what the student agreed to share goes on it (name, countries, course): never the visa or passport.
 */
export type VisaSuccessProps = {
  name: string;
  country: string; // destination
  course: string;
  from?: string; // home country, default India
  university?: string;
  flag: [string, string]; // destination flag colours, used on the ticket stub
};

const GOLD = "#F4C95D";
const GOLD_DEEP = "#C9971C";
const CREAM = "#FFF9EE";
const INK = "#2A0D12";
const HEAD = "Montserrat, sans-serif";

// deterministic confetti so every render is identical
const rand = (s: number) => {
  const x = Math.sin(s * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};
const COLORS = [GOLD, GOLD, "#FFFFFF", "#FCA5A5", GOLD_DEEP, "#FFE7A8"];
const CONFETTI = Array.from({ length: 110 }, (_, i) => {
  const edge = rand(i + 1);
  // keep most pieces around the edges and the top, away from the ticket text
  const x = edge < 0.5 ? rand(i + 7) * 1080 : rand(i + 7) < 0.5 ? rand(i + 11) * 170 : 910 + rand(i + 11) * 170;
  const y = edge < 0.5 ? rand(i + 13) * 330 : rand(i + 13) * 1350;
  return { x, y, w: 8 + rand(i + 17) * 16, h: 5 + rand(i + 19) * 10, r: rand(i + 23) * 360, c: COLORS[Math.floor(rand(i + 29) * COLORS.length)], round: rand(i + 31) > 0.7, o: 0.55 + rand(i + 37) * 0.45 };
});

// keep confetti off the heading, the name and the footer text
const clear = (x: number, y: number) =>
  !(y > 150 && y < 470 && x > 100 && x < 980) && !(y > 1090 && y < 1240 && x > 60 && x < 1020);

const Field: React.FC<{ label: string; value: string; size?: number; align?: "left" | "right" }> = ({ label, value, size = 40, align = "left" }) => (
  <div style={{ display: "grid", gap: 4, textAlign: align, minWidth: 0 }}>
    <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 19, letterSpacing: 3, color: "#9B6B72", textTransform: "uppercase" }}>{label}</div>
    <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: size, color: INK, lineHeight: 1.05, whiteSpace: "nowrap" }}>{value}</div>
  </div>
);

export const VisaSuccess: React.FC<VisaSuccessProps> = ({ name, country, course, from = "India", university, flag }) => {
  const nameSize = fitSize([name.toUpperCase()], 96, 900, () => 0.05 * name.length, 52);
  const code = (s: string) => s.slice(0, 3).toUpperCase();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 90% 70% at 50% 38%, #B3213A 0%, #8A1828 45%, #4A0B16 100%)", overflow: "hidden" }}>
      {/* soft light burst behind the heading */}
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 22%, rgba(255,215,120,0.28), transparent 42%)" }} />
      {/* streamers */}
      <svg width={1080} height={1350} style={{ position: "absolute", inset: 0 }}>
        <path d="M-20 120 C 120 60, 180 220, 320 150 S 520 40, 600 120" stroke={GOLD} strokeWidth={6} fill="none" opacity={0.7} />
        <path d="M1100 210 C 960 140, 900 300, 760 230 S 560 120, 500 190" stroke="#FCA5A5" strokeWidth={5} fill="none" opacity={0.6} />
        <path d="M-30 1300 C 120 1250, 200 1360, 360 1310" stroke={GOLD} strokeWidth={5} fill="none" opacity={0.55} />
        <path d="M1110 1290 C 960 1240, 900 1360, 740 1320" stroke="#FFE7A8" strokeWidth={5} fill="none" opacity={0.55} />
      </svg>
      {CONFETTI.filter((p) => clear(p.x, p.y)).map((p, i) => (
        <div key={i} style={{ position: "absolute", left: p.x, top: p.y, width: p.w, height: p.round ? p.w : p.h, borderRadius: p.round ? "50%" : 2, background: p.c, opacity: p.o, transform: `rotate(${p.r}deg)` }} />
      ))}

      {/* logo */}
      <div style={{ position: "absolute", top: 60, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ background: "#fff", borderRadius: 18, padding: "12px 22px", display: "flex", boxShadow: "0 12px 30px rgba(0,0,0,0.25)" }}>
          <Img src={staticFile("brand/edulogo-clean.png")} style={{ height: 56 }} />
        </div>
      </div>

      {/* heading */}
      <div style={{ position: "absolute", top: 175, left: 0, right: 0, textAlign: "center" }}>
        <div
          style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: 168,
            lineHeight: 1,
            backgroundImage: `linear-gradient(180deg, #FFF1C4 0%, ${GOLD} 45%, ${GOLD_DEEP} 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 6px 14px rgba(0,0,0,0.35))",
            paddingBottom: 10,
          }}
        >
          Congratulations
        </div>
        <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: nameSize, letterSpacing: 5, color: "#fff", marginTop: 6, textShadow: "0 6px 18px rgba(0,0,0,0.35)" }}>
          {name.toUpperCase()}
        </div>
      </div>

      {/* boarding pass */}
      <div style={{ position: "absolute", top: 560, left: 70, right: 70, height: 470, transform: "rotate(-2.5deg)", filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.45))" }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", borderRadius: 30, overflow: "hidden", background: CREAM }}>
          {/* main part */}
          <div style={{ flex: 1, padding: "34px 40px", display: "flex", flexDirection: "column", justifyContent: "space-between", minWidth: 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 24, letterSpacing: 4, color: "#A51C30" }}>BOARDING PASS</div>
              <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: "#9B6B72" }}>EDUABROAD</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
              <div>
                <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 92, color: INK, lineHeight: 1 }}>{code(from)}</div>
                <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 24, color: "#7A4A52" }}>{from}</div>
              </div>
              <svg width={150} height={60} viewBox="0 0 150 60">
                <path d="M5 40 Q 75 -5 145 40" stroke="#C9A9AE" strokeWidth={3} strokeDasharray="8 8" fill="none" />
                <g transform="translate(64 2) rotate(8)">
                  <path d="M0 14 L 22 12 L 30 0 L 36 0 L 32 12 L 44 11 L 48 6 L 52 6 L 50 14 L 52 22 L 48 22 L 44 17 L 32 16 L 36 28 L 30 28 L 22 16 L 0 14 Z" fill="#A51C30" />
                </g>
              </svg>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 92, color: INK, lineHeight: 1 }}>{code(country)}</div>
                <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 24, color: "#7A4A52" }}>{country}</div>
              </div>
            </div>
            <div style={{ display: "grid", gap: 16, width: 360 }}>
              <Field label="Passenger" value={name} size={fitSize([name], 38, 360, () => 0, 26)} />
              <Field label="Course" value={university ? `${course}, ${university}` : course} size={fitSize([university ? `${course}, ${university}` : course], 40, 360, () => 0, 22)} />
            </div>
          </div>
          {/* stub */}
          <div style={{ width: 170, borderLeft: "4px dashed #E4CDD0", background: `linear-gradient(180deg, ${flag[0]} 0%, ${flag[0]} 70%, ${flag[1]} 70%, ${flag[1]} 100%)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ transform: "rotate(90deg)", fontFamily: HEAD, fontWeight: 900, fontSize: 30, letterSpacing: 6, color: "#fff", whiteSpace: "nowrap" }}>{country.toUpperCase()}</div>
          </div>
        </div>
        {/* notch holes on the perforation */}
        <div style={{ position: "absolute", right: 150, top: -20, width: 40, height: 40, borderRadius: "50%", background: "#7A1426" }} />
        <div style={{ position: "absolute", right: 150, bottom: -20, width: 40, height: 40, borderRadius: "50%", background: "#5C0E1C" }} />
      </div>

      {/* stamp */}
      <div
        style={{
          position: "absolute",
          top: 835,
          left: 520,
          transform: "rotate(-14deg)",
          border: "8px solid #1F8A4C",
          borderRadius: 22,
          padding: "12px 26px 10px",
          color: "#1F8A4C",
          fontFamily: HEAD,
          fontWeight: 900,
          textAlign: "center",
          background: "rgba(255,255,255,0.55)",
          boxShadow: "inset 0 0 0 3px rgba(31,138,76,0.35)",
        }}
      >
        <div style={{ fontSize: 58, letterSpacing: 4, lineHeight: 1 }}>VISA</div>
        <div style={{ fontSize: 40, letterSpacing: 6, lineHeight: 1.1 }}>APPROVED</div>
      </div>

      {/* footer */}
      <div style={{ position: "absolute", top: 1105, left: 60, right: 60, textAlign: "center" }}>
        <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 52, color: "#fff", lineHeight: 1.15 }}>
          The {course} journey <span style={{ color: GOLD }}>begins!</span>
        </div>
        <div style={{ fontFamily: "Lato, sans-serif", fontWeight: 700, fontSize: 30, color: "#FDE1E5", marginTop: 14 }}>With love from the whole EduAbroad team · app.goeduabroad.com</div>
      </div>
    </AbsoluteFill>
  );
};
