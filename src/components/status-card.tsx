import { useState } from "react";

export type CardState =
  | "searching"
  | "analyzing"
  | "confirmed"
  | "gale"
  | "green"
  | "red"
  | "abort";

type Signal = { target?: string; gale?: number; odd?: string };

type StateConfig = {
  bg: string;
  accent: string;
  label: string;
  title?: string;
  titlePrefix?: string;
  titleField?: keyof Signal;
  titleSuffix?: string;
  sub?: string;
  badge?: string;
  badgePrefix?: string;
  badgeField?: keyof Signal;
  badgeSuffix?: string;
  icon: "pulse" | "check" | "refresh" | "x" | "pause";
  bgIcon: "radar" | "target" | "bolt" | "shield" | "trophy" | "refresh" | "wait";
  showGale?: boolean;
};

/** Copied from #av-states on predictorapp.pro */
export const CARD_STATES: Record<CardState, StateConfig> = {
  searching: {
    bg: "linear-gradient(135deg, #1a1245 0%, #2d1f6e 50%, #1a1245 100%)",
    accent: "#c4b5fd",
    label: "Radar activo",
    title: "Esperando despegue...",
    sub: "No apuestes aún — te avisamos",
    badge: "Conectado al servidor de señales",
    icon: "pulse",
    bgIcon: "radar",
  },
  analyzing: {
    bg: "linear-gradient(135deg, #0c2461 0%, #1e3799 50%, #0c2461 100%)",
    accent: "#93c5fd",
    label: "Procesando",
    title: "Prepárate...",
    sub: "Señal en formación — estate atento",
    badge: "Probabilidad subiendo",
    icon: "pulse",
    bgIcon: "target",
  },
  confirmed: {
    bg: "linear-gradient(135deg, #4c1d95 0%, #7c3aed 50%, #6d28d9 100%)",
    accent: "#c4b5fd",
    label: "Señal activa",
    title: "¡Entra ahora!",
    badgePrefix: "Retira en ",
    badgeField: "target",
    icon: "check",
    bgIcon: "bolt",
  },
  gale: {
    bg: "linear-gradient(135deg, #78350f 0%, #b45309 50%, #92400e 100%)",
    accent: "#fcd34d",
    label: "Protección",
    titlePrefix: "Busca ",
    titleField: "target",
    titleSuffix: " ahora",
    sub: "Dobla la apuesta y mantén posición",
    badgePrefix: "Gale ",
    badgeField: "gale",
    badgeSuffix: " — no cierres",
    icon: "refresh",
    bgIcon: "shield",
    showGale: true,
  },
  green: {
    bg: "linear-gradient(135deg, #064e3b 0%, #059669 50%, #047857 100%)",
    accent: "#6ee7b7",
    label: "¡Green!",
    titleField: "odd",
    titleSuffix: "x confirmado",
    sub: "Ganancia asegurada — bien jugado",
    badge: "Esperando próximo vuelo...",
    icon: "check",
    bgIcon: "trophy",
  },
  red: {
    bg: "linear-gradient(135deg, #7f1d1d 0%, #dc2626 50%, #b91c1c 100%)",
    accent: "#fca5a5",
    label: "Red",
    titleField: "odd",
    titleSuffix: "x — loss",
    sub: "El avión cayó antes del objetivo",
    badge: "Recalibrando para siguiente ronda",
    icon: "x",
    bgIcon: "refresh",
  },
  abort: {
    bg: "linear-gradient(135deg, #1f2937 0%, #374151 50%, #1f2937 100%)",
    accent: "#9ca3af",
    label: "Pausado",
    title: "En espera",
    sub: "Mercado inestable — mejor no entrar",
    badge: "Se reanuda automáticamente",
    icon: "pause",
    bgIcon: "wait",
  },
};

const HISTORY = [1.79, 4.86, 2.5, 1.0, 1.63, 1.47, 1.12, 1.04, 11.59, 1.4];

function historyClass(v: number) {
  if (v >= 10) return "av-pink";
  if (v >= 2) return "av-purple";
  return "av-blue";
}

function resolveTitle(config: StateConfig, data: Signal) {
  if (config.titleField && data[config.titleField] != null) {
    return `${config.titlePrefix ?? ""}${data[config.titleField]}${config.titleSuffix ?? ""}`;
  }
  return config.title ?? "";
}

function resolveBadge(config: StateConfig, data: Signal) {
  if (config.badge) return config.badge;
  const field = config.badgeField;
  return `${config.badgePrefix ?? ""}${field && data[field] != null ? data[field] : ""}${config.badgeSuffix ?? ""}`;
}

export function StatusIcon({ icon, accent }: { icon: StateConfig["icon"]; accent: string }) {
  if (icon === "pulse") {
    return (
      <span className="av-pulse-dots" aria-hidden>
        <span style={{ background: accent }} />
        <span style={{ background: accent }} />
        <span style={{ background: accent }} />
      </span>
    );
  }
  const common = { width: 14, height: 14, viewBox: "0 0 24 24", fill: "none", stroke: "white", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (icon === "check") {
    return (
      <svg {...common}>
        <path d="M20 6 9 17l-5-5" />
      </svg>
    );
  }
  if (icon === "x") {
    return (
      <svg {...common}>
        <path d="M18 6 6 18M6 6l12 12" />
      </svg>
    );
  }
  if (icon === "pause") {
    return (
      <svg {...common}>
        <rect x="6" y="4" width="4" height="16" />
        <rect x="14" y="4" width="4" height="16" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M3 12a9 9 0 0 1 15.5-6.3L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-15.5 6.3L3 16" />
      <path d="M3 21v-5h5" />
    </svg>
  );
}

export function BgIcon({ name }: { name: StateConfig["bgIcon"] }) {
  if (name === "radar") {
    return (
      <svg width="200" height="200" viewBox="0 0 200 200" fill="none" style={{ animation: "avRadarSweep 8s linear infinite" }}>
        <circle cx="100" cy="100" r="90" stroke="white" strokeWidth="1.5" opacity="0.3" />
        <circle cx="100" cy="100" r="60" stroke="white" strokeWidth="1" opacity="0.2" />
        <circle cx="100" cy="100" r="30" stroke="white" strokeWidth="0.8" opacity="0.15" />
        <line x1="100" y1="10" x2="100" y2="100" stroke="white" strokeWidth="1.5" opacity="0.4" />
        <circle cx="100" cy="100" r="3" fill="white" opacity="0.5" />
        <path d="M100 100 L100 15 A85 85 0 0 1 160 40 Z" fill="white" opacity="0.08" />
        <circle cx="130" cy="55" r="4" fill="white" opacity="0.3" />
        <circle cx="75" cy="70" r="2.5" fill="white" opacity="0.2" />
        <circle cx="140" cy="90" r="3" fill="white" opacity="0.25" />
      </svg>
    );
  }
  if (name === "target") {
    return (
      <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="90" stroke="white" strokeWidth="1.5" opacity="0.2" />
        <circle cx="100" cy="100" r="70" stroke="white" strokeWidth="1" opacity="0.15" />
        <circle cx="100" cy="100" r="50" stroke="white" strokeWidth="1" opacity="0.15" />
        <circle cx="100" cy="100" r="30" stroke="white" strokeWidth="0.8" opacity="0.1" />
        <circle cx="100" cy="100" r="8" fill="white" opacity="0.15" />
        <line x1="100" y1="5" x2="100" y2="40" stroke="white" strokeWidth="1.5" opacity="0.2" />
        <line x1="100" y1="160" x2="100" y2="195" stroke="white" strokeWidth="1.5" opacity="0.2" />
        <line x1="5" y1="100" x2="40" y2="100" stroke="white" strokeWidth="1.5" opacity="0.2" />
        <line x1="160" y1="100" x2="195" y2="100" stroke="white" strokeWidth="1.5" opacity="0.2" />
      </svg>
    );
  }
  if (name === "bolt") {
    return (
      <svg width="200" height="200" viewBox="0 0 200 200" fill="none" style={{ animation: "avBoltFlicker 2s ease-in-out infinite" }}>
        <path d="M115 15 L55 105 L95 105 L85 185 L145 95 L105 95 Z" fill="white" opacity="0.6" />
        <path d="M115 15 L55 105 L95 105 L85 185 L145 95 L105 95 Z" stroke="white" strokeWidth="2" opacity="0.15" fill="none" />
        <circle cx="100" cy="100" r="80" stroke="white" strokeWidth="0.5" opacity="0.08" strokeDasharray="4 8" />
      </svg>
    );
  }
  if (name === "shield") {
    return (
      <svg width="200" height="200" viewBox="0 0 200 200" fill="none" style={{ animation: "avShieldPulse 3s ease-in-out infinite" }}>
        <path d="M100 20 L30 60 L30 110 C30 155 60 180 100 195 C140 180 170 155 170 110 L170 60 Z" fill="white" opacity="0.12" stroke="white" strokeWidth="1.5" strokeOpacity="0.15" />
        <path d="M100 45 L50 75 L50 115 C50 145 70 165 100 175 C130 165 150 145 150 115 L150 75 Z" stroke="white" strokeWidth="0.8" opacity="0.1" fill="none" />
        <polyline points="75 110 95 130 130 80" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.2" fill="none" />
      </svg>
    );
  }
  if (name === "trophy") {
    return (
      <svg width="200" height="200" viewBox="0 0 200 200" fill="none" style={{ animation: "avTrophyBounce 2.5s ease-in-out infinite" }}>
        <path d="M60 50 L60 30 L140 30 L140 50" stroke="white" strokeWidth="2" opacity="0.15" fill="none" />
        <path d="M60 50 L60 100 C60 130 80 145 100 150 C120 145 140 130 140 100 L140 50 Z" fill="white" opacity="0.1" stroke="white" strokeWidth="1.5" strokeOpacity="0.15" />
        <path d="M60 55 L40 55 C30 55 25 65 25 75 C25 90 35 100 50 105 L60 90" stroke="white" strokeWidth="1" opacity="0.1" fill="none" />
        <path d="M140 55 L160 55 C170 55 175 65 175 75 C175 90 165 100 150 105 L140 90" stroke="white" strokeWidth="1" opacity="0.1" fill="none" />
        <rect x="90" y="150" width="20" height="20" rx="2" fill="white" opacity="0.08" />
        <rect x="75" y="170" width="50" height="8" rx="3" fill="white" opacity="0.1" />
        <circle cx="100" cy="85" r="12" stroke="white" strokeWidth="1.5" opacity="0.12" fill="none" />
        <text x="100" y="91" textAnchor="middle" fill="white" fontSize="14" fontWeight="900" opacity="0.12">★</text>
      </svg>
    );
  }
  if (name === "refresh") {
    return (
      <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="70" stroke="white" strokeWidth="1.5" opacity="0.1" strokeDasharray="6 4" />
        <path d="M100 30 A70 70 0 1 1 35 75" stroke="white" strokeWidth="3" opacity="0.15" strokeLinecap="round" fill="none" />
        <polygon points="40 55 35 78 58 73" fill="white" opacity="0.15" />
        <path d="M100 170 A70 70 0 1 1 165 125" stroke="white" strokeWidth="3" opacity="0.1" strokeLinecap="round" fill="none" />
        <polygon points="160 145 165 122 142 127" fill="white" opacity="0.1" />
      </svg>
    );
  }
  return (
    <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
      <circle cx="100" cy="100" r="80" stroke="white" strokeWidth="1.5" opacity="0.1" />
      <line x1="100" y1="30" x2="100" y2="45" stroke="white" strokeWidth="2" opacity="0.12" />
      <line x1="100" y1="155" x2="100" y2="170" stroke="white" strokeWidth="2" opacity="0.12" />
      <line x1="30" y1="100" x2="45" y2="100" stroke="white" strokeWidth="2" opacity="0.12" />
      <line x1="155" y1="100" x2="170" y2="100" stroke="white" strokeWidth="2" opacity="0.12" />
      <line x1="100" y1="100" x2="100" y2="60" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.15" />
      <line x1="100" y1="100" x2="130" y2="115" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.1" />
      <circle cx="100" cy="100" r="4" fill="white" opacity="0.15" />
    </svg>
  );
}

const SAMPLE: Signal = { target: "1.5x", gale: 1, odd: "5.69" };

export function StatusCard({
  state = "analyzing",
  data = SAMPLE,
}: {
  state?: CardState;
  data?: Signal;
}) {
  const [open, setOpen] = useState(false);
  const config = CARD_STATES[state];
  const title = resolveTitle(config, data);
  const badge = resolveBadge(config, data);
  const odds = open ? HISTORY : HISTORY.slice(0, 10);

  return (
    <div
      className="w-full overflow-hidden rounded-2xl"
      style={{ backgroundColor: "#1b1c1d", border: "1px solid #383838" }}
    >
      <div className="relative overflow-hidden" style={{ background: config.bg, transition: "background 0.6s" }}>
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -top-16 -right-16 h-64 w-64 rounded-full"
            style={{ background: config.accent, filter: "blur(70px)", opacity: 0.25 }}
          />
          <div
            className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full"
            style={{ background: config.accent, filter: "blur(55px)", opacity: 0.12 }}
          />
        </div>
        <div className="pointer-events-none absolute -right-4 -bottom-4" style={{ opacity: 0.12 }}>
          <BgIcon name={config.bgIcon} />
        </div>
        <div className="relative z-10 px-5 pt-6 pb-8">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg"
                style={{ background: "rgba(255,255,255,0.1)" }}
              >
                <StatusIcon icon={config.icon} accent={config.accent} />
              </span>
              <p
                className="text-[10px] leading-none font-black tracking-[0.2em] uppercase"
                style={{ color: config.accent }}
              >
                {config.label}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {config.showGale && data.gale ? (
                <span
                  className="rounded-full px-2.5 py-1 text-[9px] font-black tracking-wider uppercase"
                  style={{
                    background: "rgba(251,191,36,0.2)",
                    color: "#fbbf24",
                    border: "1px solid rgba(251,191,36,0.35)",
                  }}
                >
                  Gale {data.gale}
                </span>
              ) : null}
              <div
                className="flex items-center gap-1.5 rounded-full px-2.5 py-1"
                style={{ background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.25)" }}
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                <span className="text-[8px] font-black tracking-[0.15em] text-emerald-400 uppercase">En vivo</span>
              </div>
            </div>
          </div>
          <h2 className="text-[32px] leading-none font-black tracking-tight text-white uppercase italic">{title}</h2>
          {config.sub ? (
            <p className="mt-1.5 text-[11px] leading-relaxed text-white/30">{config.sub}</p>
          ) : (
            <p className="mt-1.5 hidden text-[11px]" />
          )}
          <div
            className="mt-5 flex items-center gap-3 rounded-xl px-4 py-3.5"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                style={{ background: config.accent }}
              />
              <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: config.accent }} />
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
  );
}
