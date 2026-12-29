import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LiveUnifiedCard } from "@/components/unified-card";

export const Route = createFileRoute("/")({ component: UnifiedHome });

const GAME_URL = "https://gbaodm2hp.com/2W72?p=%2Fslots%2Fgame%2F52358%2Faviator";
const TELEGRAM_URL = "https://t.me/+7mexPycnGiw0OGUx";

function UnifiedHome() {
  const [view, setView] = useState<"home" | "tutorial">("home");

  function openDownload() {
    setView("home");
    requestAnimationFrame(() => {
      document.getElementById("downloadCard")?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <header className="fixed inset-x-0 top-0 z-40 flex justify-center">
        <div className="w-full max-w-[550px] rounded-b-2xl bg-[#1b1c1d] px-4 py-1">
          <div className="flex items-center justify-between gap-3">
            <img src="/aviator.svg" alt="Aviator Pro" className="max-h-12 object-contain object-left" />
            <button type="button" className="ntf-wrapper" aria-label="Notificaciones">
              <svg viewBox="0 0 24 24" fill="none" className="ntf-icon" aria-hidden>
                <path
                  d="M12 5.365V3m0 2.365a5.338 5.338 0 0 1 5.133 5.368v1.8c0 2.386 1.867 2.982 1.867 4.175 0 .593 0 1.292-.538 1.292H5.538C5 18 5 17.301 5 16.708c0-1.193 1.867-1.789 1.867-4.175v-1.8A5.338 5.338 0 0 1 12 5.365ZM8.733 18c.094.852.306 1.54.944 2.112a3.48 3.48 0 0 0 4.646 0c.638-.572 1.236-1.26 1.33-2.112h-6.92Z"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  stroke="currentColor"
                />
              </svg>
              <div className="ntf-dot-signal" />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex min-h-screen w-full max-w-[550px] flex-col bg-[#0e0e0e] px-2 pb-28">
        <div className="h-4" />
        {view === "home" ? (
          <div className="mt-10 flex flex-col gap-3">
            <LiveUnifiedCard />
            <PlatformCard />
          </div>
        ) : (
          <TutorialCard />
        )}
        <SiteFooter />
      </div>

      <nav className="pointer-events-none fixed inset-x-0 bottom-1 z-30">
        <div className="mx-auto w-full max-w-[550px] px-2">
          <div className="pointer-events-auto rounded-3xl border border-white/10 shadow-lg backdrop-blur-xl" style={{ backgroundColor: "#1b1c1d" }}>
            <div className="flex items-center justify-between px-4 py-2 text-xs text-white/80">
              <TabButton label="Home" active={view === "home"} onClick={() => setView("home")} icon="gamepad" />
              <TabButton label="Tutorial" active={view === "tutorial"} onClick={() => setView("tutorial")} icon="play" />
              <TabButton label="Download" active={false} onClick={openDownload} icon="download" />
            </div>
          </div>
        </div>
      </nav>
    </main>
  );
}

function PlatformCard() {
  return (
    <section
      className="relative flex flex-col gap-6 overflow-hidden rounded-2xl border px-5 py-6 backdrop-blur-xl"
      style={{
        backgroundColor: "#1b1c1d",
        borderColor: "#383838",
        boxShadow: "inset 0 1px 1px rgba(255,255,255,0.05)",
        animation: "pulse-direct-border 4s ease-in-out infinite",
      }}
    >
      <div className="w-full text-center">
        <h3 className="text-sm leading-none font-black tracking-wider text-white uppercase">Plataforma Oficial</h3>
        <p className="mt-2 text-[11px] leading-tight text-white/50">Accede directamente para una experiencia completa</p>
      </div>
      <div className="relative flex w-full justify-center">
        <a
          href={GAME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="relative inline-flex scale-100 items-center justify-center gap-2 px-6 py-3.5 no-underline transition-transform duration-300 active:scale-110"
        >
          <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[calc(100%+2px)] w-[calc(100%+2px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full">
            <div
              className="absolute top-[30%] left-1/2 h-8 w-full origin-left bg-white"
              style={{
                animation: "rotate-direct 2s linear infinite",
                maskImage: "linear-gradient(transparent 0%, white 120%)",
                WebkitMaskImage: "linear-gradient(transparent 0%, white 120%)",
              }}
            />
          </div>
          <div
            className="absolute inset-0 z-10 rounded-full shadow-[inset_0_0.5px_rgba(255,255,255,0.3),inset_0_-1px_2px_0_rgba(0,0,0,0.5),0_6px_18px_-6px_rgba(0,0,0,0.7)]"
            style={{
              background:
                "radial-gradient(circle at 10% 0%, rgba(255,255,255,0.15) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.4) 100%), #d0021b",
            }}
          />
          <span className="relative z-20 text-[0.8rem] font-semibold tracking-wider whitespace-nowrap text-white uppercase">
            Abrir Juego Ahora
          </span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="relative z-20 h-5 w-5 text-gray-50"
            style={{ animation: "arrow-float 2s ease-in-out infinite" }}
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
          <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-full">
            <div
              className="absolute top-0 -left-full h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
              style={{ animation: "shimmer-direct 4s infinite" }}
            />
          </div>
        </a>
      </div>
    </section>
  );
}

function TelegramRow() {
  return (
    <section
      className="flex items-center gap-4 rounded-2xl border p-4 backdrop-blur"
      style={{ backgroundColor: "#1b1c1d", borderColor: "#383838" }}
    >
      <a
        href={TELEGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-[2.5em] shrink-0 items-center rounded-[0.7em] bg-[#2CA0D9] pr-[0.8em] pl-[2.4em] text-[13px] tracking-[0.08em] text-white no-underline"
      >
        <div className="absolute left-[0.3em] z-20 flex h-[1.9em] w-[1.9em] items-center justify-center rounded-full bg-white transition-all duration-500 group-hover:w-[calc(100%-0.7rem)] group-hover:rounded-[0.5em]">
          <svg viewBox="0 0 16 16" className="h-4 w-4 text-[#2CA0D9] transition-transform duration-500 group-hover:rotate-[360deg]" fill="currentColor">
            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8.287 5.906c-.778.324-2.334.994-4.666 2.01-.378.15-.577.298-.595.442-.03.243.275.339.69.47l.175.055c.408.133.958.288 1.243.294.26.006.549-.1.868-.32 2.179-1.471 3.304-2.214 3.374-2.23.05-.012.12-.026.166.016.047.041.042.12.037.141-.03.129-1.227 1.241-1.846 1.817-.193.18-.33.307-.358.336a8 8 0 0 1-.188.186c-.38.366-.664.64.015 1.088.327.216.589.393.85.571.284.194.568.387.936.629.093.06.183.125.27.187.331.236.63.448.997.414.214-.02.435-.22.547-.82.265-1.417.786-4.486.906-5.751a1.426 1.426 0 0 0-.013-.315.337.337 0 0 0-.114-.217.526.526 0 0 0-.31-.093c-.3.005-.763.166-2.984 1.09z" />
          </svg>
        </div>
        <span className="relative z-10 font-bold text-white">Telegram</span>
      </a>
      <p className="text-[11px] leading-tight text-white/90">
        Síguenos en nuestro canal de Telegram para recibir novedades, alertas especiais e benefícios exclusivos.
      </p>
    </section>
  );
}

function InstallCard() {
  return (
    <section
      id="downloadCard"
      className="flex flex-col gap-5 rounded-2xl border px-4 py-5 backdrop-blur"
      style={{ backgroundColor: "#1b1c1d", borderColor: "#383838" }}
    >
      <div className="flex flex-col items-center gap-2.5 text-center">
        <div className="inline-flex items-center justify-center gap-3">
          <div className="soft-bounce-icon flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white backdrop-blur-md">
            <svg className="h-4 w-4" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" fill="none">
              <path d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3" strokeLinejoin="round" strokeLinecap="round" />
            </svg>
          </div>
          <h2 className="text-sm font-semibold text-white">Instala nuestra app</h2>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <StoreBadge store="play" />
        <StoreBadge store="apple" />
      </div>
    </section>
  );
}

function StoreBadge({ store }: { store: "play" | "apple" }) {
  const play = store === "play";
  return (
    <a
      href="#downloadCard"
      className="inline-flex h-[52px] min-w-[150px] items-center justify-center rounded-full border-2 border-black bg-black px-4 text-white no-underline"
    >
      {play ? (
        <svg viewBox="0 0 512 512" className="h-[1.4rem] w-[1.4rem] shrink-0" fill="currentColor">
          <path d="M99.617 8.057a50.191 50.191 0 00-38.815-6.713l230.932 230.933 74.846-74.846L99.617 8.057zM32.139 20.116c-6.441 8.563-10.148 19.077-10.148 30.199v411.358c0 11.123 3.708 21.636 10.148 30.199l235.877-235.877L32.139 20.116zM464.261 212.087l-67.266-37.637-81.544 81.544 81.548 81.548 67.273-37.64c16.117-9.03 25.738-25.442 25.738-43.908s-9.621-34.877-25.749-43.907zM291.733 279.711L60.815 510.629c3.786.891 7.639 1.371 11.492 1.371a50.275 50.275 0 0027.31-8.07l266.965-149.372-74.849-74.847z" />
        </svg>
      ) : (
        <svg viewBox="-52.01 0 560.035 560.035" className="h-[1.4rem] w-[1.4rem] shrink-0" fill="currentColor">
          <path d="M380.844 297.529c.787 84.752 74.349 112.955 75.164 113.314-.622 1.988-11.754 40.191-38.756 79.652-23.343 34.117-47.568 68.107-85.731 68.811-37.499.691-49.557-22.236-92.429-22.236-42.859 0-56.256 21.533-91.753 22.928-36.837 1.395-64.889-36.891-88.424-70.883-48.093-69.53-84.846-196.475-35.496-282.165 24.516-42.554 68.328-69.501 115.882-70.192 36.173-.69 70.315 24.336 92.429 24.336 22.1 0 63.59-30.096 107.208-25.676 18.26.76 69.517 7.376 102.429 55.552-2.652 1.644-61.159 35.704-60.523 106.559M310.369 89.418C329.926 65.745 343.089 32.79 339.498 0 311.308 1.133 277.22 18.785 257 42.445c-18.121 20.952-33.991 54.487-29.709 86.628 31.421 2.431 63.52-15.967 83.078-39.655" />
        </svg>
      )}
      <span className="ml-[0.85rem] flex flex-col items-start leading-tight">
        <span className="mb-[2px] text-[0.55rem] tracking-[0.02em] uppercase opacity-80">{play ? "Get it on" : "Download on"}</span>
        <span className="text-[0.85rem] font-bold">{play ? "Google Play" : "App Store"}</span>
      </span>
    </a>
  );
}

function SiteFooter() {
  return (
    <div className="mt-10 flex flex-col gap-6">
      <TelegramRow />
      <InstallCard />
      <div className="pointer-events-none flex w-full justify-center pt-14 pb-4 opacity-40 select-none">
        <div
          className="h-[3px] w-32 rounded-full"
          style={{
            background: "radial-gradient(circle, #1b1c1d 0%, transparent 100%)",
            boxShadow: "0 0 12px #1b1c1d",
          }}
        />
      </div>
    </div>
  );
}

function TutorialCard() {
  return (
    <div className="mt-10 space-y-6">
      <section
        className="w-full overflow-hidden rounded-[28px] border shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]"
        style={{ backgroundColor: "#1b1c1d", borderColor: "#383838" }}
      >
        <div className="px-5 pt-5 pb-4">
          <div className="mb-3 flex items-center gap-2">
            <div className="h-4 w-1 rounded-full bg-[#1b1c1d]" style={{ backgroundColor: "#d0021b" }} />
            <span className="text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase">Tutorial Oficial</span>
          </div>
          <h1 className="text-xl leading-tight font-extrabold tracking-tight text-white">Como usar la APP AVIATOR PRO</h1>
          <p className="mt-2 text-xs leading-relaxed font-medium text-white/50">
            Enseguida tienes un tutorial para usar la aplicación correctamente
          </p>
          <div className="mt-6 flex justify-center">
            <button type="button" className="flex flex-col items-center">
              <div
                className="flex h-[76px] w-[76px] items-center justify-center rounded-full pl-[6px] text-white shadow-[0_0_30px_#d0021b]"
                style={{ backgroundColor: "#d0021b" }}
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </div>
              <span className="mt-3 text-xs font-bold tracking-[0.2em] text-white uppercase">Iniciar Tutorial</span>
            </button>
          </div>
        </div>
        <div className="space-y-5 px-5 py-6">
          <p className="text-[0.85rem] leading-relaxed font-medium text-white/70">
            En este tutorial vas a entender cómo funciona la lectura de las señales, la gestión y la forma correcta de
            aplicar las entradas en las partidas de Aviator.
          </p>
          <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
            <p className="text-[0.85rem] leading-relaxed font-medium text-white/70">
              La recomendación es recargar tu cuenta con por los menos 6 dólares para poder usar correctamente la
              aplicación.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function TabButton({
  label,
  active,
  onClick,
  icon,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  icon: "gamepad" | "play" | "download";
}) {
  return (
    <button type="button" onClick={onClick} className="flex flex-1 flex-col items-center gap-1">
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${active ? "bg-white text-black" : "bg-white/10"}`}
      >
        <TabIcon name={icon} />
      </span>
      <span>{label}</span>
    </button>
  );
}

function TabIcon({ name }: { name: "gamepad" | "play" | "download" }) {
  if (name === "play") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <polygon points="6 4 20 12 6 20 6 4" />
      </svg>
    );
  }
  if (name === "download") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="6" y1="11" x2="10" y2="11" />
      <line x1="8" y1="9" x2="8" y2="13" />
      <line x1="15" y1="12" x2="15.01" y2="12" />
      <line x1="18" y1="10" x2="18.01" y2="10" />
      <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.544-.604-6.584-.702-7.41A4 4 0 0 0 17.32 5z" />
    </svg>
  );
}
