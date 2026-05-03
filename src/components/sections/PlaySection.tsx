import { useRef, useState, useEffect, useCallback, type PointerEvent as ReactPointerEvent } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/context/LangContext";
import { SectionHeader } from "./SetupSection";

const ARABIC_LETTERS = ["ا", "ب", "ت", "ث", "ج", "ح", "خ", "د", "ذ", "ر", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ع", "غ", "ف", "ق", "ك", "ل", "م", "ن", "ه", "و", "ي"];
const COLORS = ["#ff7a59", "#ffb84d", "#5dd1a1", "#5fb8ff", "#c46bff", "#ff6b9d", "#222"];

type Stroke = { color: string; size: number; points: { x: number; y: number }[] };

function computeTraceScore(canvas: HTMLCanvasElement | null, strokes: Stroke[]): number {
  if (!canvas || strokes.length === 0) return 0;
  const w = canvas.width;
  const h = canvas.height;
  const padX = w * 0.12;
  const padY = h * 0.1;
  const box = { left: padX, right: w - padX, top: padY, bottom: h - padY };

  let totalPts = 0;
  let inBox = 0;
  let pathLength = 0;

  for (const s of strokes) {
    for (let i = 0; i < s.points.length; i++) {
      const p = s.points[i];
      totalPts += 1;
      if (p.x >= box.left && p.x <= box.right && p.y >= box.top && p.y <= box.bottom) inBox += 1;
      if (i > 0) {
        const q = s.points[i - 1];
        pathLength += Math.hypot(p.x - q.x, p.y - q.y);
      }
    }
  }

  const coverage = totalPts ? inBox / totalPts : 0;
  const expectedLen = Math.sqrt(w * w + h * h) * 0.32;
  const lengthScore = Math.min(1, pathLength / Math.max(1, expectedLen));
  const multiStroke = Math.min(1, strokes.length / 3);

  const raw = 26 * coverage + 40 * lengthScore + 22 * multiStroke + 12 * Math.min(1, strokes.length / 2);
  return Math.round(Math.min(100, Math.max(0, raw)));
}

export const PlaySection = () => {
  const { tr, lang } = useLang();
  const [name, setName] = useState("Layan");
  const [age, setAge] = useState(5);
  const [dialect, setDialect] = useState("MSA");
  const [land, setLand] = useState("Jungle");
  const [known, setKnown] = useState(6);
  const [buddy, setBuddy] = useState(3);
  const [tab, setTab] = useState<"reading" | "writing">("reading");
  /** Sequential lesson index (0 … 27) — one letter at a time for tracing. */
  const [pathStep, setPathStep] = useState(0);
  const [traceScore, setTraceScore] = useState<number | null>(null);
  const focusLetter = ARABIC_LETTERS[pathStep];
  const confidence = Math.min(98, 30 + known * 5 + age * 2);

  return (
    <section id="play" className="relative py-16 sm:py-20 md:py-24">
      <div className="container">
        <SectionHeader kicker={tr.play.kicker} title={tr.play.title} sub={tr.play.sub} />

        <div className="mt-8 grid gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-2">
          {/* Setup form */}
          <motion.div
            initial={{ opacity: 0, x: lang === "ar" ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-4 sm:p-6 md:p-8"
          >
            <h3 className="text-xl font-bold text-foreground sm:text-2xl">{tr.play.childSetup}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{tr.play.childSetupBlurb}</p>

            <div className="mt-5 grid gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-5">
              <Field label={tr.play.childName}>
                <input value={name} onChange={(e) => setName(e.target.value)} className="kid-input" />
              </Field>
              <Field label={tr.play.age}>
                <select value={age} onChange={(e) => setAge(Number(e.target.value))} className="kid-input">
                  {[3, 4, 5, 6, 7, 8].map((a) => <option key={a}>{a}</option>)}
                </select>
              </Field>
              <Field label={tr.play.dialect}>
                <select value={dialect} onChange={(e) => setDialect(e.target.value)} className="kid-input">
                  <option>MSA</option><option>Egyptian</option><option>Gulf</option>
                </select>
              </Field>
              <Field label={tr.play.land}>
                <select value={land} onChange={(e) => setLand(e.target.value)} className="kid-input">
                  <option>Jungle</option><option>Desert</option><option>Ocean</option><option>Sky</option>
                </select>
              </Field>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-semibold text-foreground/80">{tr.play.knownLetters}</label>
              <div className="mt-3 flex items-center gap-4">
                <input type="range" min={0} max={28} value={known} onChange={(e) => setKnown(Number(e.target.value))} className="flex-1 accent-primary" />
                <span className="grid h-10 w-12 place-items-center rounded-full bg-gradient-sunset text-primary-foreground font-bold">{known}</span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-6 sm:gap-3">
              {tr.play.buddies.map((b, i) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBuddy(i)}
                  className={`flex min-h-[52px] items-center gap-3 rounded-2xl border p-3 text-start transition-all sm:p-4 ${buddy === i ? "border-transparent bg-gradient-sunset text-primary-foreground shadow-pop" : "border-border bg-card hover:border-primary"}`}
                >
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-lg ${buddy === i ? "bg-card/30" : "bg-muted"}`}>
                    {["🦅", "🌙", "🐢", "🦊"][i]}
                  </span>
                  <span className="min-w-0 text-sm font-semibold leading-snug sm:text-base">{b}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Live preview */}
          <motion.div
            initial={{ opacity: 0, x: lang === "ar" ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-4 sm:p-6 md:p-8"
          >
            <p className="text-sm leading-relaxed text-muted-foreground">{tr.play.preview}</p>
            <div className="mt-4 flex min-w-0 items-center gap-3 sm:gap-4">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-bubblegum text-xl text-primary-foreground shadow-pop sm:h-16 sm:w-16 sm:text-2xl">
                ✦
              </div>
              <div className="min-w-0">
                <p className="truncate text-xl font-bold text-foreground sm:text-2xl">{name || "—"}</p>
                <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                  Age {age} / {dialect} / {land} world
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
              <span className="pill bg-muted text-foreground">{dialect}</span>
              <span className="pill bg-muted text-foreground">{land}</span>
              <span className="pill bg-muted text-foreground">{tr.play.buddies[buddy]}</span>
            </div>

            <div className="mt-4 rounded-2xl border border-border p-4 sm:mt-5 sm:p-5">
              <p className="text-sm font-semibold text-muted-foreground">{tr.play.starting}</p>
              <p className="mt-1 text-3xl font-bold text-gradient-sunset sm:text-4xl">{confidence}%</p>
              <div className="mt-3 h-3 w-full rounded-full bg-muted overflow-hidden">
                <motion.div className="h-full bg-gradient-sunset" initial={{ width: 0 }} animate={{ width: `${confidence}%` }} transition={{ duration: 0.6 }} />
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4">
              <div className="rounded-2xl border border-border p-4 sm:p-5">
                <p className="text-sm font-semibold text-muted-foreground">{tr.play.focus}</p>
                <p className="mt-1 flex flex-wrap items-center gap-2 text-2xl font-bold text-foreground sm:text-3xl">
                  <span className="font-arabic text-3xl text-primary sm:text-4xl">{focusLetter}</span>
                  <span className="text-lg text-muted-foreground sm:text-xl">{tr.play.letterLabel}</span>
                </p>
              </div>
              <div className="rounded-2xl border border-border p-4 sm:p-5">
                <p className="text-sm font-semibold text-muted-foreground">{tr.play.recommended}</p>
                <p className="mt-1 text-lg font-bold leading-snug text-foreground sm:text-2xl">
                  {tab === "reading" ? tr.play.reading : tr.play.writing}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Step 2 islands */}
        <div className="mt-12 sm:mt-16">
          <SectionHeader kicker="Step 2" title={tr.play.step2} />
          <div className="mt-5 flex w-full max-w-full flex-col gap-2 sm:mt-6 sm:inline-flex sm:w-auto sm:flex-row sm:rounded-full sm:border sm:border-border sm:bg-card sm:p-1.5 sm:shadow-soft">
            <TabBtn active={tab === "reading"} onClick={() => setTab("reading")}>
              {tr.play.reading}
            </TabBtn>
            <TabBtn active={tab === "writing"} onClick={() => setTab("writing")}>
              {tr.play.writing}
            </TabBtn>
          </div>

          <div className="mt-6 grid gap-6 sm:mt-8 sm:gap-8 lg:grid-cols-[1fr_1.2fr]">
            <div className="glass-card flex flex-col p-4 sm:p-6">
              <p className="text-sm font-semibold text-muted-foreground">{tr.play.target}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">{tr.play.practiceOneByOne}</p>

              <div className="mt-6 flex flex-col items-center gap-2">
                <span className="font-arabic text-7xl font-bold leading-none text-primary sm:text-8xl">{focusLetter}</span>
                <p className="text-center text-sm font-medium text-muted-foreground">
                  {tr.play.letterProgress.replace("{n}", String(pathStep + 1)).replace("{t}", String(ARABIC_LETTERS.length))}
                </p>
              </div>

              <div className="mt-6">
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <motion.div
                    className="h-full rounded-full bg-gradient-sunset"
                    initial={false}
                    animate={{ width: `${((pathStep + 1) / ARABIC_LETTERS.length) * 100}%` }}
                    transition={{ type: "spring", stiffness: 120, damping: 20 }}
                  />
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-sky-200/70 bg-gradient-to-b from-sky-50/95 to-card/80 px-4 py-5 shadow-soft backdrop-blur-sm">
                <p className="text-center text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-sky-700/75">
                  {tr.play.traceConfidenceTitle}
                </p>
                <p className="mt-2 text-center text-3xl font-semibold tabular-nums text-sky-950/90 sm:text-4xl">
                  {traceScore === null ? "—" : `${traceScore}%`}
                </p>
                <p className="mx-auto mt-2 max-w-sm text-center text-xs leading-relaxed text-sky-900/65 sm:text-sm">
                  {tr.play.traceConfidenceHint}
                </p>
              </div>
            </div>

            {tab === "writing" ? (
              <WritingBoard
                key={pathStep}
                letter={focusLetter}
                tr={tr}
                onCheck={(score) => {
                  setTraceScore(score);
                  setPathStep((p) => (p + 1) % ARABIC_LETTERS.length);
                }}
              />
            ) : (
              <ReadingCard letter={focusLetter} tr={tr} />
            )}
          </div>
        </div>
      </div>

      <style>{`.kid-input { width:100%; min-height:48px; border-radius:1rem; border:2px solid hsl(var(--border)); padding:0.75rem 1rem; background:hsl(var(--card)); font-weight:600; font-size:1rem; outline:none; transition:all .2s; }
      .kid-input:focus { border-color:hsl(var(--primary)); box-shadow:0 0 0 4px hsl(var(--primary)/0.15); }`}</style>
    </section>
  );
};

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <label className="block text-sm font-semibold text-foreground/80 mb-2">{label}</label>
    {children}
  </div>
);

const TabBtn = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) => (
  <button
    type="button"
    onClick={onClick}
    className={`min-h-[48px] w-full rounded-2xl px-4 py-3 text-center text-sm font-bold transition-all sm:w-auto sm:rounded-full sm:px-6 sm:py-2.5 ${active ? "bg-gradient-sunset text-primary-foreground shadow-pop" : "border border-border bg-card text-foreground/80 hover:text-foreground sm:border-0 sm:bg-transparent"}`}
  >
    {children}
  </button>
);

const WritingBoard = ({
  letter,
  tr,
  onCheck,
}: {
  letter: string;
  tr: ReturnType<typeof useLang>["tr"];
  onCheck: (score: number) => void;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState(COLORS[0]);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const drawingRef = useRef<Stroke | null>(null);
  const activePointerId = useRef<number | null>(null);

  const redraw = useCallback(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = "rgba(50, 70, 110, 0.08)";
    ctx.font = `bold ${cv.height * 0.7}px Cairo, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(letter, cv.width / 2, cv.height / 2);
    [...strokes, drawingRef.current].forEach((s) => {
      if (!s) return;
      ctx.fillStyle = s.color;
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.size;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (s.points.length === 1) {
        const p = s.points[0];
        const r = Math.max(3, s.size * 0.55);
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
        return;
      }
      ctx.beginPath();
      s.points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();
    });
  }, [strokes, letter]);

  useEffect(() => {
    redraw();
  }, [redraw]);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const resize = () => {
      const rect = cv.getBoundingClientRect();
      cv.width = Math.max(1, Math.floor(rect.width));
      cv.height = Math.max(1, Math.floor(rect.height));
      redraw();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(cv);
    window.addEventListener("resize", resize);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [redraw]);

  const getPos = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const cv = canvasRef.current!;
    const r = cv.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (activePointerId.current !== null) return;
    e.preventDefault();
    activePointerId.current = e.pointerId;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    drawingRef.current = { color, size: color === "#fff" ? 24 : 10, points: [getPos(e)] };
    redraw();
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (activePointerId.current !== e.pointerId || !drawingRef.current) return;
    e.preventDefault();
    drawingRef.current.points.push(getPos(e));
    redraw();
  };

  const commitStroke = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (activePointerId.current !== e.pointerId) return;
    e.preventDefault();
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* not captured */
    }
    activePointerId.current = null;
    const s = drawingRef.current;
    drawingRef.current = null;
    if (s && s.points.length >= 1) {
      setStrokes((prev) => [...prev, s]);
    }
    redraw();
  };

  return (
    <div className="glass-card p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="block w-full text-sm font-semibold text-muted-foreground sm:inline sm:w-auto">{tr.play.colors}:</span>
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={`h-10 w-10 rounded-full border-2 transition-all sm:h-8 sm:w-8 ${color === c ? "scale-110 border-foreground sm:scale-125" : "border-white"}`}
              style={{ background: c }}
              aria-label={`Color ${c}`}
            />
          ))}
          <button
            type="button"
            onClick={() => setColor("#fff")}
            className={`min-h-10 rounded-full bg-muted px-3 text-xs font-bold sm:h-8 ${color === "#fff" ? "ring-2 ring-foreground" : ""}`}
          >
            {tr.play.eraser}
          </button>
        </div>
        <div className="flex w-full gap-2 sm:w-auto sm:justify-end">
          <button
            type="button"
            onClick={() => setStrokes([])}
            className="min-h-11 flex-1 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-semibold hover:bg-muted sm:min-h-0 sm:flex-none"
          >
            {tr.play.clear}
          </button>
          <button
            type="button"
            onClick={() => {
              const score = computeTraceScore(canvasRef.current, strokes);
              onCheck(score);
            }}
            className="min-h-11 flex-1 rounded-full bg-gradient-sunset px-4 py-2.5 text-sm font-bold text-primary-foreground shadow-pop sm:min-h-0 sm:flex-none"
          >
            {tr.play.check}
          </button>
        </div>
      </div>
      <div className="relative mt-4 aspect-[4/3] min-h-[200px] overflow-hidden rounded-2xl border-4 border-dashed border-border bg-card sm:min-h-0">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full cursor-crosshair touch-none"
          style={{ touchAction: "none" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={commitStroke}
          onPointerCancel={commitStroke}
        />
      </div>
    </div>
  );
};

const ReadingCard = ({ letter, tr }: { letter: string; tr: ReturnType<typeof useLang>["tr"] }) => (
  <div className="glass-card flex flex-col items-center justify-center p-4 text-center sm:p-6">
    <p className="text-sm font-semibold text-muted-foreground">{tr.play.reading}</p>
    <motion.div
      key={letter}
      initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 120 }}
      className="font-arabic mt-5 grid aspect-square w-full max-w-[min(100%,280px)] place-items-center rounded-[2rem] bg-gradient-rainbow text-[clamp(4.5rem,36vmin,10rem)] font-bold leading-none text-white shadow-pop sm:mt-6 sm:max-w-[300px] sm:rounded-[3rem] sm:text-[clamp(6rem,28vmin,12rem)]"
    >
      {letter}
    </motion.div>
    <div className="mt-5 grid w-full max-w-md grid-cols-3 gap-2 sm:mt-6 sm:gap-3">
      {[0, 1, 2].map((i) => {
        const opt = [
          letter,
          ARABIC_LETTERS[(ARABIC_LETTERS.indexOf(letter) + 1 + i) % 28],
          ARABIC_LETTERS[(ARABIC_LETTERS.indexOf(letter) + 5 + i) % 28],
        ];
        return (
          <button
            key={i}
            type="button"
            className="font-arabic flex aspect-square min-h-[52px] min-w-0 items-center justify-center rounded-xl border border-border bg-card text-2xl font-bold transition-all hover:scale-[1.02] hover:bg-gradient-fresh hover:text-primary-foreground sm:rounded-2xl sm:text-4xl"
          >
            {opt[i]}
          </button>
        );
      })}
    </div>
    <button
      type="button"
      className="mt-5 min-h-12 w-full max-w-xs rounded-full bg-gradient-sunset px-6 py-3 text-base font-bold text-primary-foreground shadow-pop sm:mt-6 sm:w-auto"
    >
      🔊 {tr.play.hearSound}
    </button>
  </div>
);
