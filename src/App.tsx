import { useCallback, useEffect, useRef, useState } from "react";
import { slides } from "./Slides";

const W = 1280;
const H = 720;
const BAR = 84;
const TYPES = ["slide", "fade", "zoom", "flip"] as const;
const DURATION = 750;

export default function App() {
  const [current, setCurrent] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [anim, setAnim] = useState<{ type: (typeof TYPES)[number]; dir: "fwd" | "back" }>({ type: "slide", dir: "fwd" });
  const [scale, setScale] = useState(1);
  const [isFull, setIsFull] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const busy = useRef(false);
  const touchX = useRef<number | null>(null);

  const total = slides.length;

  const go = useCallback(
    (to: number) => {
      if (to < 0 || to >= total || to === current || busy.current) return;
      busy.current = true;
      setAnim({ type: TYPES[Math.max(to, current) % TYPES.length], dir: to > current ? "fwd" : "back" });
      setLeaving(current);
      setCurrent(to);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        setLeaving(null);
        busy.current = false;
      }, DURATION);
    },
    [current, total],
  );

  const toggleFull = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  }, []);

  useEffect(() => {
    const onResize = () => setScale(Math.min(window.innerWidth / W, (window.innerHeight - BAR) / H));
    onResize();
    window.addEventListener("resize", onResize);
    const onFs = () => setIsFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("fullscreenchange", onFs);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) {
        e.preventDefault();
        go(current + 1);
      } else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(e.key)) {
        e.preventDefault();
        go(current - 1);
      } else if (e.key === "Home") go(0);
      else if (e.key === "End") go(total - 1);
      else if (e.key === "f" || e.key === "F") toggleFull();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, go, toggleFull, total]);

  const Current = slides[current];
  const Leaving = leaving !== null ? slides[leaving] : null;

  const btn =
    "flex h-[60px] items-center justify-center rounded-full text-[28px] font-bold transition active:scale-95 disabled:opacity-30";

  return (
    <div className="flex h-full w-full flex-col bg-slate-800">
      {/* Stage */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 70) go(current + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        <div className="stage relative overflow-hidden rounded-xl bg-white shadow-2xl" style={{ width: W * scale, height: H * scale }}>
          <div className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${scale})` }}>
            <div className="stage absolute inset-0">
              {Leaving && (
                <div key={`out-${leaving}`} className={`slide-layer exit-${anim.type}-${anim.dir}`} style={{ zIndex: 1 }}>
                  <Leaving />
                </div>
              )}
              <div
                key={`in-${current}`}
                className={`slide-layer ${leaving !== null ? `enter-${anim.type}-${anim.dir}` : ""}`}
                style={{ zIndex: 2 }}
              >
                <Current />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls (big, for touch) */}
      <div className="flex shrink-0 items-center justify-between gap-4 px-6 text-white" style={{ height: BAR }}>
        <button className={`${btn} w-[170px] bg-slate-600 hover:bg-slate-500`} onClick={() => go(current - 1)} disabled={current === 0}>
          ← Back
        </button>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => go(i)}
                className="flex h-10 w-8 items-center justify-center"
              >
                <span
                  className={`block rounded-full transition-all ${i === current ? "h-4 w-8 bg-orange-400" : "h-4 w-4 bg-slate-500 hover:bg-slate-400"}`}
                />
              </button>
            ))}
          </div>
          <span className="w-[90px] text-[24px] font-semibold text-slate-300">
            {current + 1} / {total}
          </span>
          <button className={`${btn} w-[60px] bg-slate-600 text-[24px] hover:bg-slate-500`} onClick={toggleFull} aria-label="Full screen">
            {isFull ? "🗗" : "⛶"}
          </button>
        </div>

        <button className={`${btn} w-[170px] bg-orange-500 hover:bg-orange-400`} onClick={() => go(current + 1)} disabled={current === total - 1}>
          Next →
        </button>
      </div>
    </div>
  );
}
