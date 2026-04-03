import { useCallback, useEffect, useMemo, useState } from "react";
import "./App.css";

const PLACEHOLDER = "Enter your height:";
const MATH_SYMBOLS = [
  "+",
  "−",
  "×",
  "÷",
  "∫",
  "∑",
  "√",
  "π",
  "θ",
  "∞",
  "≈",
  "≠",
  "∂",
  "∇",
  "∈",
  "ℝ",
  "α",
  "β",
  "γ",
  "λ",
  "∆",
  "∏",
  "lim",
  "sin",
  "cos",
  "log",
  "e",
  "i",
  "n",
  "Σ",
  "∫",
];

function filterIntegerInput(prev: string, next: string): string {
  if (next === "") return "";
  const digitsOnly = next.replace(/\D/g, "");
  if (digitsOnly === "" && next.length > 0) return prev;
  return digitsOnly;
}

type Phase = "idle" | "calculating" | "done";

function CeilingSpotlightIcon() {
  return (
    <svg
      className="fixture-svg"
      viewBox="0 0 140 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="fixtureMetal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#71717a" />
          <stop offset="45%" stopColor="#d4d4d8" />
          <stop offset="100%" stopColor="#52525b" />
        </linearGradient>
        <linearGradient id="fixtureLens" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#ca8a04" />
        </linearGradient>
        <radialGradient id="fixtureHot" cx="50%" cy="35%" r="55%">
          <stop offset="0%" stopColor="#fffbeb" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="64" y="0" width="12" height="14" rx="2" fill="url(#fixtureMetal)" />
      <path
        d="M58 14 L82 14 L88 26 L52 26 Z"
        fill="url(#fixtureMetal)"
      />
      <ellipse cx="70" cy="30" rx="26" ry="8" fill="#3f3f46" />
      <ellipse cx="70" cy="32" rx="22" ry="14" fill="url(#fixtureLens)" />
      <ellipse cx="70" cy="30" rx="18" ry="10" fill="url(#fixtureHot)" />
      <ellipse
        cx="70"
        cy="34"
        rx="20"
        ry="11"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="1"
      />
    </svg>
  );
}

function computeParticleCount(): number {
  if (typeof window === "undefined") return 260;
  const { innerWidth: w, innerHeight: h } = window;
  const area = w * h;
  const density = Math.floor(area / 2800);
  return Math.min(420, Math.max(220, density));
}

function MathParticles({ active }: { active: boolean }) {
  const particles = useMemo(() => {
    const count = computeParticleCount();
    const vw = typeof window !== "undefined" ? window.innerWidth : 1200;
    const vh = Math.max(
      typeof window !== "undefined" ? window.innerHeight : 800,
      1
    );
    const cols = Math.ceil(Math.sqrt(count * (vw / vh)));
    const rows = Math.ceil(count / cols);
    let idx = 0;
    const list: {
      id: number;
      symbol: string;
      left: string;
      top: string;
      delay: string;
      duration: string;
      fontSize: string;
    }[] = [];

    const marginX = 6;
    const marginY = 6;
    const spanX = 100 - 2 * marginX;
    const spanY = 100 - 2 * marginY;

    for (let r = 0; r < rows && idx < count; r++) {
      for (let c = 0; c < cols && idx < count; c++) {
        const jitterX = ((idx * 7) % 17) - 8;
        const jitterY = ((idx * 11) % 19) - 9;
        const x =
          marginX +
          (spanX * (c + 0.5)) / cols +
          (jitterX / cols) * 0.45;
        const y =
          marginY +
          (spanY * (r + 0.5)) / rows +
          (jitterY / rows) * 0.45;
        list.push({
          id: idx,
          symbol: MATH_SYMBOLS[idx % MATH_SYMBOLS.length],
          left: `${Math.min(94, Math.max(6, x))}%`,
          top: `${Math.min(94, Math.max(6, y))}%`,
          delay: `${(idx % 24) * 0.08}s`,
          duration: `${2.8 + (idx % 7) * 0.28}s`,
          fontSize: `${0.75 + (idx % 5) * 0.22}rem`,
        });
        idx++;
      }
    }
    return list;
  }, []);

  if (!active) return null;

  return (
    <div className="math-layer" aria-hidden>
      {particles.map((p) => (
        <span
          key={p.id}
          className="math-particle"
          style={{
            left: p.left,
            top: p.top,
            animationDelay: p.delay,
            animationDuration: p.duration,
            fontSize: p.fontSize,
          }}
        >
          {p.symbol}
        </span>
      ))}
    </div>
  );
}

export default function App() {
  const [height, setHeight] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [result, setResult] = useState("");
  const [calcDotStep, setCalcDotStep] = useState(0);

  const canSubmit = height.length > 0 && phase === "idle";

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (phase !== "idle") return;
    setHeight((h) => filterIntegerInput(h, e.target.value));
  };

  const startCalculate = useCallback(() => {
    if (!height.length || phase !== "idle") return;
    setPhase("calculating");
  }, [height, phase]);

  useEffect(() => {
    if (phase !== "calculating") return;
    const t = window.setTimeout(() => {
      setResult(height);
      setPhase("done");
    }, 5000);
    return () => window.clearTimeout(t);
  }, [phase, height]);

  useEffect(() => {
    if (phase !== "calculating") {
      setCalcDotStep(0);
      return;
    }
    setCalcDotStep(0);
    const id = window.setInterval(() => {
      setCalcDotStep((s) => (s + 1) % 3);
    }, 500);
    return () => window.clearInterval(id);
  }, [phase]);

  const onButtonClick = () => {
    if (phase === "idle" && canSubmit) startCalculate();
    else if (phase === "done") {
      setHeight("");
      setResult("");
      setPhase("idle");
    }
  };

  const showInput = phase !== "done";
  const mathActive = phase === "calculating";

  const calcDots = ".".repeat(calcDotStep + 1);
  const buttonLabel =
    phase === "done"
      ? "Calculate again"
      : phase === "calculating"
        ? `Calculating${calcDots}`
        : "Find out your height!";

  return (
    <div className="app">
      <div className="light-cone" aria-hidden />
      <div className="warm-glow" aria-hidden />

      <header className="fixture-header">
        <CeilingSpotlightIcon />
      </header>

      <div className="scene">
        <MathParticles active={mathActive} />

        <div className="card">
          {showInput ? (
            <input
              type="text"
              inputMode="numeric"
              className="height-input"
              value={height}
              onChange={onChange}
              placeholder={PLACEHOLDER}
              disabled={phase === "calculating"}
              autoComplete="off"
              spellCheck={false}
            />
          ) : (
            <div className="height-result" role="status">
              Your height: {result}
            </div>
          )}

          <button
            type="button"
            className={`action-btn${phase === "calculating" ? " action-btn--calculating" : ""}`}
            disabled={
              phase === "calculating" ||
              (phase === "idle" && !canSubmit)
            }
            onClick={onButtonClick}
          >
            {buttonLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
