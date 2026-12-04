import type { CSSProperties, ReactNode } from "react";
import cigaretteImg from "./assets/cigarette.jpg";
import lungsImg from "./assets/lungs.jpg";
import stopImg from "./assets/stop.jpg";
import tobaccoImg from "./assets/tobacco.jpg";

/* delay helper: items appear one after another */
const d = (i: number): CSSProperties => ({ animationDelay: `${500 + i * 200}ms` });

function Header({ color, title, tag }: { color: string; title: string; tag?: string }) {
  return (
    <div className="flex h-[110px] items-center justify-between px-16 text-white" style={{ background: color }}>
      <h2 className="text-[50px] font-extrabold tracking-tight">{title}</h2>
      {tag && <span className="rounded-full bg-white/25 px-6 py-2 text-[24px] font-semibold">{tag}</span>}
    </div>
  );
}

function Hl({ children, color = "#fde68a" }: { children: ReactNode; color?: string }) {
  return (
    <span className="rounded-md px-2 font-bold" style={{ background: color }}>
      {children}
    </span>
  );
}

/* ============ 1. TITLE ============ */
export function SlideTitle() {
  return (
    <div className="flex h-full w-full items-center bg-slate-800 px-20 text-white">
      <div className="w-[640px]">
        <p className="pop text-[28px] font-semibold uppercase tracking-widest text-amber-300" style={d(0)}>
          Health class
        </p>
        <h1 className="pop mt-4 text-[84px] font-extrabold leading-[1.05]" style={d(1)}>
          What is inside a <span className="text-orange-400">cigarette?</span>
        </h1>
        <p className="pop mt-8 text-[32px] text-slate-300" style={d(2)}>
          Let&apos;s look at the parts and the chemicals.
        </p>
        <p className="pop mt-12 inline-block rounded-full border-2 border-slate-500 px-6 py-2 text-[24px] text-slate-300" style={d(3)}>
          Tap the arrow to start →
        </p>
      </div>
      <div className="pop ml-auto" style={d(1)}>
        <div className="float rounded-[40px] bg-white p-4 shadow-2xl">
          <img src={cigaretteImg} alt="A cigarette and ash" className="h-[470px] w-[470px] rounded-[28px] object-cover" />
        </div>
      </div>
    </div>
  );
}

/* ============ 2. PARTS ============ */
const parts = [
  { n: 1, color: "#d97706", title: "Filter", text: "It is made of plastic. It does not make smoking safe." },
  { n: 2, color: "#475569", title: "Paper", text: "It has chemicals, so the cigarette burns slowly." },
  { n: 3, color: "#92400e", title: "Tobacco", text: "These are dry leaves. They have nicotine." },
  { n: 4, color: "#dc2626", title: "Burning end", text: "It is very hot. It makes the smoke." },
];

export function SlideParts() {
  return (
    <div className="h-full w-full bg-[#fffdf7]">
      <Header color="#334155" title="The 4 parts of a cigarette" tag="Part 1" />
      <div className="px-14 pt-6">
        <div className="pop" style={d(0)}>
          <svg viewBox="0 0 1100 230" className="w-full">
            {/* smoke */}
            <g className="smoke" fill="none" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round">
              <path d="M965 70 C 945 50, 985 35, 965 10" />
              <path d="M1000 70 C 980 50, 1020 35, 1000 15" />
            </g>
            {/* filter */}
            <rect x="40" y="80" width="220" height="64" rx="10" fill="#f59e0b" stroke="#b45309" strokeWidth="3" />
            {[70, 100, 130, 160, 190, 220].map((x) => (
              <line key={x} x1={x} y1="88" x2={x} y2="136" stroke="#b45309" strokeWidth="2" opacity="0.5" />
            ))}
            {/* paper */}
            <rect x="260" y="80" width="520" height="64" fill="#ffffff" stroke="#94a3b8" strokeWidth="3" />
            {/* tobacco */}
            <rect x="780" y="80" width="120" height="64" fill="#8b5a2b" stroke="#5c3a17" strokeWidth="3" />
            {[800, 820, 840, 860, 880].map((x, i) => (
              <line key={x} x1={x} y1={92 + (i % 2) * 8} x2={x + 8} y2={125 + (i % 2) * 6} stroke="#5c3a17" strokeWidth="3" />
            ))}
            {/* burning end */}
            <rect x="900" y="80" width="22" height="64" fill="#ef4444" />
            <rect x="922" y="80" width="90" height="64" rx="14" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="3" />
            {/* numbers */}
            {[
              { x: 150, p: parts[0] },
              { x: 520, p: parts[1] },
              { x: 840, p: parts[2] },
              { x: 960, p: parts[3] },
            ].map(({ x, p }) => (
              <g key={p.n}>
                <line x1={x} y1="150" x2={x} y2="184" stroke={p.color} strokeWidth="4" />
                <circle cx={x} cy="205" r="22" fill={p.color} />
                <text x={x} y="213" textAnchor="middle" fontSize="26" fontWeight="800" fill="#fff">
                  {p.n}
                </text>
              </g>
            ))}
          </svg>
        </div>
        <div className="mt-2 grid grid-cols-4 gap-5">
          {parts.map((p, i) => (
            <div key={p.n} className="pop rounded-2xl bg-white p-5 shadow-md" style={{ ...d(i + 1), borderTop: `8px solid ${p.color}` }}>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full text-[24px] font-extrabold text-white" style={{ background: p.color }}>
                  {p.n}
                </span>
                <h3 className="text-[30px] font-extrabold text-slate-800">{p.title}</h3>
              </div>
              <p className="mt-3 text-[24px] leading-snug text-slate-600">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============ 3. TOBACCO / NICOTINE ============ */
export function SlideTobacco() {
  const lines = [
    <>
      <Hl>Tobacco</Hl> is a plant.
    </>,
    <>
      The leaves have <Hl color="#fecaca">nicotine</Hl>.
    </>,
    <>
      Nicotine is a <b>drug</b>. It reaches the brain in about <b>10 seconds</b>.
    </>,
    <>
      The body wants more and more. This is called <Hl color="#fecaca">addiction</Hl>.
    </>,
  ];
  return (
    <div className="h-full w-full bg-[#f4fbf3]">
      <Header color="#3f7d3a" title="Tobacco and nicotine" tag="Part 2" />
      <div className="flex gap-12 px-16 pt-10">
        <div className="pop shrink-0" style={d(0)}>
          <img src={tobaccoImg} alt="Tobacco plant leaves" className="h-[470px] w-[480px] rounded-3xl border-8 border-white object-cover shadow-xl" />
          <p className="mt-3 text-center text-[22px] italic text-slate-500">Tobacco plant</p>
        </div>
        <ul className="flex flex-1 flex-col justify-center gap-7">
          {lines.map((l, i) => (
            <li key={i} className="pop flex items-start gap-4 text-[34px] leading-snug text-slate-800" style={d(i + 1)}>
              <span className="mt-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-600 text-[22px] font-bold text-white">
                {i + 1}
              </span>
              <span>{l}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ============ 4. THREE BAD THINGS ============ */
export function SlideBig3() {
  const items = [
    { icon: "🧠", name: "Nicotine", color: "#7c3aed", bg: "#f5f3ff", what: "A drug", bad: "You want more. It is hard to stop." },
    { icon: "🛢️", name: "Tar", color: "#334155", bg: "#f1f5f9", what: "A sticky, dark liquid", bad: "It stays in the lungs. It can cause cancer." },
    { icon: "☁️", name: "Carbon monoxide", color: "#dc2626", bg: "#fef2f2", what: "A gas with no smell", bad: "Your blood gets less oxygen." },
  ];
  return (
    <div className="h-full w-full bg-[#fffdf7]">
      <Header color="#7c3aed" title="3 bad things in cigarette smoke" tag="Part 3" />
      <div className="grid grid-cols-3 gap-8 px-16 pt-12">
        {items.map((it, i) => (
          <div key={it.name} className="pop flex flex-col items-center rounded-3xl p-8 text-center shadow-lg" style={{ ...d(i), background: it.bg, border: `4px solid ${it.color}` }}>
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white text-[64px] shadow">{it.icon}</div>
            <h3 className="mt-5 text-[38px] font-extrabold leading-tight" style={{ color: it.color }}>
              {it.name}
            </h3>
            <p className="mt-3 rounded-full px-5 py-1 text-[24px] font-semibold text-white" style={{ background: it.color }}>
              {it.what}
            </p>
            <p className="mt-6 text-[28px] leading-snug text-slate-700">{it.bad}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============ 5. BAR CHART ============ */
export function SlideChart() {
  const bars = [
    { label: "All chemicals", value: "7,000+", pct: 100, color: "#3b82f6" },
    { label: "Harmful chemicals", value: "250+", pct: (250 / 7000) * 100, color: "#f59e0b" },
    { label: "Chemicals that cause cancer", value: "70+", pct: (70 / 7000) * 100, color: "#dc2626" },
  ];
  return (
    <div className="h-full w-full bg-[#f5f9ff]">
      <Header color="#2563eb" title="How many chemicals are in smoke?" tag="Chart" />
      <div className="px-16 pt-10">
        <div className="rounded-3xl bg-white p-10 shadow-lg">
          <div className="flex flex-col gap-9">
            {bars.map((b, i) => (
              <div key={b.label} className="pop" style={d(i)}>
                <div className="mb-2 flex items-end justify-between">
                  <span className="text-[30px] font-bold text-slate-700">{b.label}</span>
                  <span className="text-[44px] font-extrabold leading-none" style={{ color: b.color }}>
                    {b.value}
                  </span>
                </div>
                <div className="h-[56px] w-full rounded-xl bg-slate-100">
                  <div
                    className="grow-bar h-full rounded-xl"
                    style={{ width: `${Math.max(b.pct, 0.8)}%`, background: b.color, animationDelay: `${900 + i * 400}ms` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-right text-[20px] text-slate-400">The bars are drawn to scale.</p>
        </div>
        <p className="pop mt-6 text-center text-[32px] text-slate-700" style={d(5)}>
          Every puff has a <Hl color="#fecaca">mix of poisons</Hl>.
        </p>
      </div>
    </div>
  );
}

/* ============ 6. EVERYDAY CHEMICALS ============ */
export function SlideEveryday() {
  const items = [
    { icon: "💅", chem: "Acetone", use: "Nail polish remover" },
    { icon: "🚽", chem: "Ammonia", use: "Toilet cleaner" },
    { icon: "🐀", chem: "Arsenic", use: "Rat poison" },
    { icon: "🔥", chem: "Butane", use: "Lighter fuel" },
    { icon: "🔋", chem: "Cadmium", use: "Batteries" },
    { icon: "🧪", chem: "Formaldehyde", use: "Keeps dead animals in labs" },
  ];
  return (
    <div className="h-full w-full bg-[#fffaf0]">
      <Header color="#ea580c" title="Do you know these chemicals?" tag="Part 4" />
      <div className="px-16 pt-8">
        <div className="grid grid-cols-3 gap-6">
          {items.map((it, i) => (
            <div key={it.chem} className="pop flex items-center gap-5 rounded-2xl bg-white p-5 shadow-md" style={{ ...d(i), borderLeft: "10px solid #fb923c" }}>
              <span className="text-[56px]">{it.icon}</span>
              <div>
                <p className="text-[32px] font-extrabold text-slate-800">{it.chem}</p>
                <p className="text-[24px] leading-snug text-slate-500">
                  Also in: <b className="text-orange-600">{it.use}</b>
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="pop mt-8 rounded-2xl bg-orange-100 py-5 text-center text-[36px] font-bold text-orange-800" style={d(7)}>
          These are all in cigarette smoke too!
        </p>
      </div>
    </div>
  );
}

/* ============ 7. HARMFUL EFFECTS (minimal text) ============ */
function Person({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 40 70" className="h-[84px] w-[48px]">
      <circle cx="20" cy="12" r="11" fill={color} />
      <rect x="4" y="27" width="32" height="42" rx="14" fill={color} />
    </svg>
  );
}

export function SlideHarm() {
  const effects = [
    { icon: "💨", name: "Lungs" },
    { icon: "❤️", name: "Heart" },
    { icon: "🦷", name: "Teeth" },
    { icon: "🎗️", name: "Cancer" },
  ];
  return (
    <div className="h-full w-full bg-[#fff5f5]">
      <Header color="#b91c1c" title="Smoking harms the body" tag="Effects" />
      <div className="flex gap-10 px-16 pt-8">
        <img src={lungsImg} alt="Healthy and damaged lungs" className="pop h-[470px] w-[470px] shrink-0 rounded-3xl border-8 border-white object-cover shadow-xl" style={d(0)} />
        <div className="flex flex-1 flex-col gap-6">
          <div className="grid grid-cols-2 gap-5">
            {effects.map((e, i) => (
              <div key={e.name} className="pop flex items-center gap-4 rounded-2xl bg-white p-5 shadow-md" style={{ ...d(i + 1), borderLeft: "10px solid #dc2626" }}>
                <span className="text-[56px]">{e.icon}</span>
                <span className="text-[38px] font-extrabold text-red-800">{e.name}</span>
              </div>
            ))}
          </div>
          <div className="pop rounded-2xl bg-white p-6 shadow-md" style={d(6)}>
            <div className="flex justify-center gap-3">
              {Array.from({ length: 10 }).map((_, i) => (
                <Person key={i} color={i < 5 ? "#dc2626" : "#cbd5e1"} />
              ))}
            </div>
            <p className="mt-3 text-center text-[30px] font-bold text-slate-700">
              <span className="text-red-600">5 in 10</span> long-term smokers die from smoking
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============ 8. FIGHT SMOKING (minimal text) ============ */
export function SlideFight() {
  const ways = [
    { icon: "🚫", name: "Don't start" },
    { icon: "🗣️", name: "Say “No”" },
    { icon: "🏃", name: "Do sport" },
    { icon: "🤝", name: "Ask for help" },
  ];
  return (
    <div className="h-full w-full bg-[#f2fbf4]">
      <Header color="#16a34a" title="How can we fight smoking?" tag="Action" />
      <div className="flex gap-10 px-16 pt-8">
        <img src={stopImg} alt="Stop smoking" className="pop h-[470px] w-[470px] shrink-0 rounded-3xl border-8 border-white object-cover shadow-xl" style={d(0)} />
        <div className="flex flex-1 flex-col gap-5">
          {ways.map((w, i) => (
            <div key={w.name} className="pop flex items-center gap-6 rounded-2xl bg-white px-7 py-4 shadow-md" style={{ ...d(i + 1), borderLeft: "10px solid #16a34a" }}>
              <span className="text-[52px]">{w.icon}</span>
              <span className="text-[40px] font-extrabold text-green-800">{w.name}</span>
            </div>
          ))}
          <p className="pop rounded-2xl bg-green-600 py-4 text-center text-[40px] font-extrabold text-white" style={d(6)}>
            You can do it! 💪
          </p>
        </div>
      </div>
    </div>
  );
}

export const slides = [SlideTitle, SlideParts, SlideTobacco, SlideBig3, SlideChart, SlideEveryday, SlideHarm, SlideFight];
