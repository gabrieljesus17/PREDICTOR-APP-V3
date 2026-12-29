import { useEffect, useRef, useState } from "react";
import { BgIcon, CARD_STATES, StatusIcon, type CardState } from "@/components/status-card";

type Signal = { target?: string; gale?: number; odd?: string };

type Step = {
  state: CardState;
  ms: number;
  live: boolean;
  value: number;
  data: Signal;
  pushHistory?: number;
};

const SEED = [1.79, 4.86, 2.5, 1.0, 1.63, 1.47, 1.12, 1.04, 11.59, 1.4];

function historyClass(v: number) {
  if (v >= 10) return "av-pink";
  if (v >= 2) return "av-purple";
  return "av-blue";
}

function fmt(n: number) {
  return n.toFixed(2);
}

function buildRounds(): Step[][] {
  const script: Array<{
    target: number;
    path: "green" | "red" | "gale-green" | "gale-red";
    crash: number;
    galeCrash?: number;
    pause?: boolean;
  }> = [
    { target: 1.5, path: "green", crash: 2.37 },
    { target: 1.8, path: "gale-green", crash: 1.24, galeCrash: 4.12 },
    { target: 1.45, path: "red", crash: 1.12 },
    { pause: true, target: 1.6, path: "green", crash: 6.84 },
    { target: 1.7, path: "gale-red", crash: 1.08, galeCrash: 1.33 },
  ];

  return script.map((round) => {
    const target = `${fmt(round.target)}x`;
    const steps: Step[] = [];
    if (round.pause) {
      steps.push({ state: "abort", ms: 2800, live: false, value: 1, data: {} });
    }
    steps.push(
      { state: "searching", ms: 2600, live: false, value: 1, data: {} },
      { state: "analyzing", ms: 3400, live: false, value: 1, data: {} },
      { state: "confirmed", ms: 4200, live: true, value: round.target, data: { target } },
    );
    if (round.path === "gale-green" || round.path === "gale-red") {
      steps.push({
        state: "gale",
        ms: 4600,
        live: true,
        value: round.target,
        data: { target, gale: 1 },
        pushHistory: round.crash,
      });
      const finalOdd = round.galeCrash ?? round.crash;
      const won = round.path === "gale-green";
      steps.push({
        state: won ? "green" : "red",
        ms: 4200,
        live: true,
        value: finalOdd,
        data: { odd: fmt(finalOdd) },
        pushHistory: finalOdd,
      });
    } else {
      const won = round.path === "green";
      steps.push({
        state: won ? "green" : "red",
        ms: 4200,
        live: true,
        value: round.crash,
        data: { odd: fmt(round.crash) },
        pushHistory: round.crash,
      });
    }
    return steps;
  });
}

const ROUNDS = buildRounds();
const SESSION_ROUNDS = 6;
const COOLDOWN_SEC = 30;

const PAUSED = {
  bg: "linear-gradient(135deg, #141618 0%, #23272e 50%, #141618 100%)",
  accent: "#9ca3af",
  label: "Pausado",
  title: "Sistema en pausa",
  sub: "Actívalo para ver las señales",
  badge: "Esperando activación",
};

function clock(seconds: number) {
  return `0:${String(seconds).padStart(2, "0")}`;
}

function useSignalLoop() {
  const [history, setHistory] = useState(SEED);
  const [step, setStep] = useState<Step>(ROUNDS[0][0]);

  useEffect(() => {
    let cancelled = false;
    let timer = 0;
    let roundIndex = 0;
    let stepIndex = 0;

    const go = () => {
      if (cancelled) return;
      const sequence = ROUNDS[roundIndex % ROUNDS.length];
      const current = sequence[stepIndex];
      setStep(current);
      if (current.pushHistory != null) {
        const odd = current.pushHistory;
        setHistory((prev) => [odd, ...prev].slice(0, 24));
      }
      timer = window.setTimeout(() => {
        stepIndex += 1;
        if (stepIndex >= sequence.length) {
          stepIndex = 0;
          roundIndex += 1;
        }
        go();
      }, current.ms);
    };

    go();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  return { step, history };
}

function Multiplier({
  mode,
  value,
  accent,
}: {
  mode: "idle" | "live" | "off";
  value: number;
  accent: string;
}) {
  const [shown, setShown] = useState(1);

  useEffect(() => {
    if (mode !== "live") {
      setShown(1);
      return;
    }
    const from = 1;
    const started = performance.now();
    const duration = 900;
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - started) / duration);
      const eased = 1 - (1 - t) ** 3;
      setShown(from + (value - from) * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [mode, value]);

  const live = mode === "live";
  const off = mode === "off";

  return (
    <div
      className="flex h-[5.75rem] w-[11rem] shrink-0 items-center"
      style={{
        opacity: off ? 0 : live ? 1 : 0.38,
        visibility: off ? "hidden" : "visible",
        transition: "opacity 0.35s ease",
      }}
      aria-hidden={off}
    >
      <p
        className="text-[68px] leading-none font-black tracking-tight text-white italic"
        style={{ textShadow: live ? `0 0 26px ${accent}` : "none" }}
      >
        <span className="mr-0.5 align-[0.35em] text-[26px] font-black not-italic opacity-80">x</span>
        {(live ? shown : 1).toFixed(2)}
      </p>
    </div>
  );
}

function titleOf(state: CardState, data: Signal) {
  const config = CARD_STATES[state];
  if (config.titleField && data[config.titleField] != null) {
    return `${config.titlePrefix ?? ""}${data[config.titleField]}${config.titleSuffix ?? ""}`;
  }
  return config.title ?? "";
}

function badgeOf(state: CardState, data: Signal) {
  const config = CARD_STATES[state];
  if (config.badge) return config.badge;
  const field = config.badgeField;
  return `${config.badgePrefix ?? ""}${field && data[field] != null ? data[field] : ""}${config.badgeSuffix ?? ""}`;
}

export function LiveUnifiedCard() {
  const { step, history } = useSignalLoop();
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<"off" | "on" | "cooldown">("off");
  const [cooldown, setCooldown] = useState(COOLDOWN_SEC);
  const results = useRef(0);
  const counted = useRef<Step | null>(null);

  const running = phase === "on";
  const liveConfig = CARD_STATES[step.state];
  const config = running ? liveConfig : null;
  const title = running ? titleOf(step.state, step.data) : PAUSED.title;
  const badge = running ? badgeOf(step.state, step.data) : PAUSED.badge;
  const sub = running ? config?.sub : PAUSED.sub;
  const accent = running ? liveConfig.accent : PAUSED.accent;
  const odds = open ? history : history.slice(0, 10);
  const mode = running && (step.state === "confirmed" || step.state === "gale") ? "live" : "idle";

  useEffect(() => {
    if (phase !== "on") return;
    if (step.state === "green" || step.state === "red") {
      if (counted.current === step) return;
      counted.current = step;
      results.current += 1;
      return;
    }
    if (results.current >= SESSION_ROUNDS) {
      results.current = 0;
      counted.current = null;
      setCooldown(COOLDOWN_SEC);
      setPhase("cooldown");
    }
  }, [phase, step]);

  useEffect(() => {
    if (phase !== "cooldown") return;
    const timer = window.setInterval(() => {
      setCooldown((left) => {
        if (left <= 1) {
          setPhase("off");
          return COOLDOWN_SEC;
        }
        return left - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  function activate() {
    if (phase !== "off") return;
    results.current = 0;
    counted.current = step.state === "green" || step.state === "red" ? step : null;
    setPhase("on");
  }

  const buttonLabel = phase === "on" ? "Sistema activo" : phase === "cooldown" ? `Disponible en ${clock(cooldown)}` : "Activar sistema";

  return (
    <>
      <div
        className="w-full overflow-hidden rounded-2xl"
        data-state={running ? step.state : "paused"}
        data-phase={phase}
        data-backend={step.state}
        style={{ backgroundColor: "#1b1c1d", border: "1px solid #383838" }}
      >
        <div
          className="relative overflow-hidden"
          data-card-face
          style={{ background: running ? liveConfig.bg : PAUSED.bg, transition: "background 0.6s" }}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              className="absolute -top-16 -right-16 h-64 w-64 rounded-full"
              style={{ background: accent, filter: "blur(70px)", opacity: running ? 0.25 : 0.08 }}
            />
            <div
              className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full"
              style={{ background: accent, filter: "blur(55px)", opacity: running ? 0.12 : 0.04 }}
            />
          </div>
          <div className="pointer-events-none absolute -right-4 -bottom-4" style={{ opacity: running ? 0.12 : 0.06 }}>
            <BgIcon name={running ? liveConfig.bgIcon : "wait"} />
          </div>
          <div className="relative z-10 px-5 pt-6 pb-8" style={{ opacity: running ? 1 : 0.72 }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg" style={{ background: "rgba(255,255,255,0.1)" }}>
                  <StatusIcon icon={running ? liveConfig.icon : "pause"} accent={accent} />
                </span>
                <p className="text-[10px] leading-none font-black tracking-[0.2em] uppercase" style={{ color: accent }}>
                  {running ? liveConfig.label : PAUSED.label}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {running && liveConfig.showGale && step.data.gale ? (
                  <span
                    className="rounded-full px-2.5 py-1 text-[9px] font-black tracking-wider uppercase"
                    style={{ background: "rgba(251,191,36,0.2)", color: "#fbbf24", border: "1px solid rgba(251,191,36,0.35)" }}
                  >
                    Gale {step.data.gale}
                  </span>
                ) : null}
                <div
                  className="flex items-center gap-1.5 rounded-full px-2.5 py-1"
                  style={{
                    background: running ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.06)",
                    border: running ? "1px solid rgba(16,185,129,0.25)" : "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <span className="relative flex h-1.5 w-1.5">
                    {running ? <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" /> : null}
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: running ? "#34d399" : "#6b7280" }} />
                  </span>
                  <span
                    className="text-[8px] font-black tracking-[0.15em] uppercase"
                    style={{ color: running ? "#34d399" : "rgba(255,255,255,0.35)" }}
                  >
                    {running ? "En vivo" : "En pausa"}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2">
              <Multiplier mode={mode} value={step.value} accent={accent} />
              <div className="flex h-[5.75rem] min-w-0 flex-1 flex-col items-end justify-center text-right">
                <h2 className="line-clamp-2 text-[20px] leading-[1.15] font-black tracking-tight text-white uppercase italic">{title}</h2>
                <p className="mt-1.5 line-clamp-2 h-9 w-full text-[13px] leading-[1.2] text-white/55">{sub ?? ""}</p>
              </div>
            </div>
            <div
              className="mt-5 flex items-center gap-3 rounded-xl px-4 py-3.5"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <span className="relative flex h-2 w-2 shrink-0">
                {running ? (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: accent }} />
                ) : null}
                <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: accent }} />
              </span>
              <span className="text-[11px] leading-none font-bold tracking-wider text-white/60 uppercase">{badge}</span>
            </div>
          </div>
        </div>
        <div className="h-px" style={{ background: "rgba(255,255,255,0.06)" }} />
        <div className="flex items-center justify-between px-4 pt-3 pb-1">
          <span className="text-[8px] font-black tracking-[0.25em] text-white/20 uppercase">Historial</span>
          <button
            type="button"
            aria-label="Historial"
            onClick={() => setOpen((v) => !v)}
            className="flex h-7 w-7 items-center justify-center rounded-full"
            style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            {open ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                <circle cx="5" cy="12" r="1.6" />
                <circle cx="12" cy="12" r="1.6" />
                <circle cx="19" cy="12" r="1.6" />
              </svg>
            )}
          </button>
        </div>
        <div className="px-4 pb-4">
          <div className={`flex min-h-7 gap-x-3 gap-y-2 pt-1 ${open ? "flex-wrap" : "flex-nowrap overflow-x-auto"}`}>
            {odds.map((v, i) => (
              <span key={`${v}-${i}`} className={`av-num ${historyClass(v)}`}>
                {v.toFixed(2)}x
              </span>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        data-system={phase}
        onClick={activate}
        disabled={phase !== "off"}
        className="relative flex w-full items-center justify-center rounded-2xl border px-4 py-3.5 text-[12px] font-black tracking-[0.14em] uppercase disabled:cursor-default"
        style={{
          backgroundColor: phase === "on" ? "rgba(16,185,129,0.1)" : "#1b1c1d",
          borderColor: phase === "on" ? "rgba(16,185,129,0.35)" : "#383838",
          color: phase === "cooldown" ? "rgba(255,255,255,0.55)" : "#fff",
        }}
      >
        {phase !== "on" ? (
          <span className="sys-dot absolute top-1/2 left-4 -translate-y-1/2" style={{ color: liveConfig.accent }} />
        ) : null}
        {buttonLabel}
      </button>
    </>
  );
}
