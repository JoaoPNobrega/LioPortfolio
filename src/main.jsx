import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Grid2X2,
  List,
  LockKeyhole,
  Mail,
  ScanLine,
  Shield,
  X,
  Github,
  Linkedin,
} from "lucide-react";
import "./styles.css";
import profilePhoto from "./assets/profile.jpg";

const CONTACT = {
  name: "Leonardo Frye",
  handle: "liony19",
  email: "liony601@gmail.com",
  github: "https://github.com/liony19",
  linkedin: "https://www.linkedin.com/in/liony19",
};

// Per-project: shared fields + localized fields (pt/en). localizeProject flattens.
const projects = [
  {
    id: "01",
    title: "Headbutt Berserker",
    year: "2025",
    stack: ["JavaScript", "Node.js", "A-Frame / WebXR", "Supabase", "PostgreSQL"],
    link: CONTACT.github,
    image:
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=1400&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=1600&auto=format&fit=crop",
    ],
    pt: {
      type: "Jogo VR / WebXR",
      context: "Projeto pessoal",
      role: "Full-stack / WebXR",
      status: "Protótipo jogável",
      tags: ["WebXR", "A-Frame", "Game"],
      mission:
        "Protótipo de jogo em VR/WebXR focado em reflexos: o jogador ataca com movimentos de cabeça (headbutt), com suporte alternativo por teclado. Roda direto no navegador, sem instalar nada.",
      analysis:
        "Construído com A-Frame/WebXR sobre JavaScript e Node.js. Um backend em Supabase/PostgreSQL registra o desempenho de cada partida — tempo de reação, acertos, erros, precisão e histórico — formando uma base de métricas consultável.",
      intervention:
        "Concepção, desenvolvimento do loop de jogo e da detecção de movimento, integração do backend de métricas e persistência das partidas no PostgreSQL.",
    },
    en: {
      type: "VR / WebXR Game",
      context: "Personal project",
      role: "Full-stack / WebXR",
      status: "Playable prototype",
      tags: ["WebXR", "A-Frame", "Game"],
      mission:
        "A VR/WebXR game prototype focused on reflexes: the player attacks with head movements (headbutt), with keyboard as a fallback. It runs straight in the browser, no install required.",
      analysis:
        "Built with A-Frame/WebXR on top of JavaScript and Node.js. A Supabase/PostgreSQL backend records each match — reaction time, hits, misses, accuracy and history — building a queryable metrics base.",
      intervention:
        "Concept, game-loop and motion-detection development, integration of the metrics backend and persistence of matches in PostgreSQL.",
    },
  },
  {
    id: "02",
    title: "SynapSense",
    year: "2024",
    stack: ["Python", "PyBullet"],
    link: CONTACT.github,
    image:
      "https://images.unsplash.com/photo-1561144257-e32e8efc6c4f?q=80&w=1400&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1561144257-e32e8efc6c4f?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1535378620166-273708d44e4c?q=80&w=1600&auto=format&fit=crop",
    ],
    pt: {
      type: "Simulações de Robótica",
      context: "Acadêmico",
      role: "Desenvolvimento / Simulação",
      status: "Conjunto de simulações",
      tags: ["Python", "PyBullet", "Robótica"],
      mission:
        "Conjunto de simulações acadêmicas de robótica explorando diferentes agentes: braço manipulador, robô de tração diferencial, aspirador inteligente e drone.",
      analysis:
        "Implementado em Python com PyBullet para física e controle. Cada cenário modela a dinâmica do agente e suas estratégias de movimento e percepção em ambiente simulado.",
      intervention:
        "Modelagem dos cenários, implementação dos controladores e ajuste dos parâmetros de física e comportamento de cada robô.",
    },
    en: {
      type: "Robotics Simulations",
      context: "Academic",
      role: "Development / Simulation",
      status: "Set of simulations",
      tags: ["Python", "PyBullet", "Robotics"],
      mission:
        "A set of academic robotics simulations exploring different agents: a manipulator arm, a differential-drive robot, a smart vacuum and a drone.",
      analysis:
        "Implemented in Python with PyBullet for physics and control. Each scenario models the agent's dynamics and its movement and perception strategies in a simulated environment.",
      intervention:
        "Scenario modeling, controller implementation and tuning of the physics and behavior parameters for each robot.",
    },
  },
];

const localizeProject = (project, lang) => ({ ...project, ...project[lang] });

const stackSkills = [
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Java",
  "Python",
  "HTML",
  "CSS",
  "MySQL",
  "PostgreSQL",
  "Supabase",
  "Git / GitHub",
  "VS Code",
  "Cursor",
];

// Translatable UI copy. Dossier/HUD codenames stay constant across languages.
const STR = {
  pt: {
    skip: "Pular para projetos",
    aboutStatus: "STATUS: ATIVO",
    advisory:
      "A experiência imersiva fica reservada para telas maiores. No mobile, o board mostra os dossiês em modo direto.",
    stackTitle: "LINGUAGENS & STACK",
    supportTitle: "SUPORTE / TI",
    langTitle: "IDIOMAS",
    viewProject: "VER PROJETO",
    viewOnGithub: "VER NO GITHUB",
    contactL1: "Bora construir",
    contactL2: "alguma coisa?",
    immersiveEm: "VR no navegador",
    immersiveP:
      "Protótipo jogável de VR/WebXR: ataques por movimento de cabeça, suporte por teclado e métricas de reação gravadas a cada partida. Feito com A-Frame, Node.js e Supabase/PostgreSQL.",
    facts: [
      ["CODINOME", "LIO"],
      ["CLASSE", "DEV / SUPORTE TI"],
      ["BASE", "RECIFE, PE — BR"],
      ["STATUS", "OPEN_TO_WORK"],
      ["FORMAÇÃO", "CIÊNCIA DA COMP."],
      ["IDIOMAS", "PT-BR / EN"],
    ],
    support: [
      "Diagnóstico e troubleshooting",
      "Suporte técnico",
      "Manutenção de sistemas",
      "Configuração de ambientes",
    ],
    languages: ["Português — Nativo", "Inglês — Nativo"],
    academic: [
      { name: "Ciência da Computação", detail: "Faculdade Nova Roma · Recife/PE" },
      { name: "Cursando 7º período", detail: "03/2023 — 03/2027" },
    ],
    certs: [
      { name: "JS & TypeScript · do básico ao avançado", detail: "Udemy · 2025" },
      { name: "Desenvolvimento Back-end", detail: "Senac Recife · 2022—2023" },
      { name: "Front-end HTML5 & JavaScript", detail: "Senac Recife · 2022—2023" },
    ],
  },
  en: {
    skip: "Skip to projects",
    aboutStatus: "STATUS: ACTIVE",
    advisory:
      "The immersive experience is reserved for larger screens. On mobile, the board shows the dossiers in direct mode.",
    stackTitle: "LANGUAGES & STACK",
    supportTitle: "IT SUPPORT",
    langTitle: "LANGUAGES",
    viewProject: "VIEW PROJECT",
    viewOnGithub: "VIEW ON GITHUB",
    contactL1: "Let's build",
    contactL2: "something?",
    immersiveEm: "VR in the browser",
    immersiveP:
      "A playable VR/WebXR prototype: attacks by head movement, keyboard support and reaction metrics recorded every match. Built with A-Frame, Node.js and Supabase/PostgreSQL.",
    facts: [
      ["CODENAME", "LIO"],
      ["CLASS", "DEV / IT SUPPORT"],
      ["BASE", "RECIFE, PE — BR"],
      ["STATUS", "OPEN_TO_WORK"],
      ["EDUCATION", "COMPUTER SCIENCE"],
      ["LANGUAGES", "PT-BR / EN"],
    ],
    support: [
      "Diagnostics & troubleshooting",
      "Technical support",
      "Systems maintenance",
      "Environment setup",
    ],
    languages: ["Portuguese — Native", "English — Native"],
    academic: [
      { name: "Computer Science", detail: "Faculdade Nova Roma · Recife/PE" },
      { name: "7th semester (in progress)", detail: "03/2023 — 03/2027" },
    ],
    certs: [
      { name: "JS & TypeScript · beginner to advanced", detail: "Udemy · 2025" },
      { name: "Back-end Development", detail: "Senac Recife · 2022—2023" },
      { name: "Front-end HTML5 & JavaScript", detail: "Senac Recife · 2022—2023" },
    ],
  },
};

const LangContext = React.createContext({ lang: "pt", setLang: () => {}, t: STR.pt });
const useLang = () => React.useContext(LangContext);

/* ----------------------------------------------------------------------------
 * Shared motion utilities
 * ------------------------------------------------------------------------- */

const lerp = (a, b, t) => a + (b - a) * t;

const prefersReduced = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const finePointer = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(pointer: fine)").matches;

const SCRAMBLE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>*_-=+[]";

// Text "decrypt": cipher glyphs resolve to the final string. The real text
// stays in the DOM (sr-only) for a11y/SEO; the scramble layer is aria-hidden.
function useScramble(text) {
  const fxRef = useRef(null);
  const rafRef = useRef(0);

  const run = useCallback(() => {
    const el = fxRef.current;
    if (!el) return;
    if (prefersReduced()) {
      el.textContent = text;
      return;
    }
    const from = el.textContent || "";
    const len = Math.max(from.length, text.length);
    const queue = [];
    for (let i = 0; i < len; i += 1) {
      const start = Math.floor(Math.random() * 12);
      const end = start + 8 + Math.floor(Math.random() * 16);
      queue.push({ from: from[i] || "", to: text[i] || "", start, end, char: "" });
    }
    let frame = 0;
    const tick = () => {
      let output = "";
      let done = 0;
      for (const item of queue) {
        if (frame >= item.end) {
          done += 1;
          output += item.to;
        } else if (frame >= item.start) {
          if (!item.char || Math.random() < 0.3) {
            item.char =
              SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
          }
          output += `<span class="scramble-dim">${item.char}</span>`;
        } else {
          output += item.from;
        }
      }
      el.innerHTML = output;
      if (done === queue.length) {
        rafRef.current = 0;
        return;
      }
      frame += 1;
      rafRef.current = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(rafRef.current);
    tick();
  }, [text]);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  return { fxRef, run };
}

function Scramble({ text, as: Tag = "span", className = "", trigger = "view", ...rest }) {
  const { fxRef, run } = useScramble(text);
  const hostRef = useRef(null);

  useEffect(() => {
    if (trigger === "mount") {
      run();
      return undefined;
    }
    if (trigger !== "view") return undefined;
    const host = hostRef.current;
    if (!host) return undefined;
    if (prefersReduced() || typeof IntersectionObserver === "undefined") {
      run();
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run();
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.45 },
    );
    io.observe(host);
    return () => io.disconnect();
  }, [run, trigger]);

  return (
    <Tag
      ref={hostRef}
      className={`scramble ${className}`.trim()}
      onMouseEnter={trigger === "hover" ? run : undefined}
      {...rest}
    >
      <span className="sr-only">{text}</span>
      <span className="scramble-fx" aria-hidden="true" ref={fxRef}>
        {text}
      </span>
    </Tag>
  );
}

// One IntersectionObserver staging every [data-reveal] block once.
function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!els.length) return undefined;
    if (prefersReduced() || typeof IntersectionObserver === "undefined") {
      els.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// Magnetic pull: element drifts toward the pointer within a radius, springs back.
function useMagnetic(strength = 0.35, radius = 120) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced() || !finePointer()) return undefined;

    const pos = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let raf = 0;
    let active = false;

    const loop = () => {
      pos.x = lerp(pos.x, target.x, 0.2);
      pos.y = lerp(pos.y, target.y, 0.2);
      el.style.transform = `translate3d(${pos.x.toFixed(2)}px, ${pos.y.toFixed(2)}px, 0)`;
      const settled =
        Math.abs(pos.x - target.x) < 0.1 && Math.abs(pos.y - target.y) < 0.1;
      if (settled && !active) {
        raf = 0;
        if (Math.abs(pos.x) < 0.1 && Math.abs(pos.y) < 0.1) el.style.transform = "";
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const move = (event) => {
      const rect = el.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      if (Math.hypot(dx, dy) < radius) {
        active = true;
        target.x = dx * strength;
        target.y = dy * strength;
        kick();
      } else if (active) {
        active = false;
        target.x = 0;
        target.y = 0;
        kick();
      }
    };
    const leave = () => {
      active = false;
      target.x = 0;
      target.y = 0;
      kick();
    };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, [strength, radius]);
  return ref;
}

function HudCorners({ className = "" }) {
  return (
    <span className={`hud-corners ${className}`} aria-hidden="true">
      <span className="corner tl" />
      <span className="corner tr" />
      <span className="corner bl" />
      <span className="corner br" />
    </span>
  );
}

function Loader({ loaded }) {
  const counterRef = useRef(null);

  useEffect(() => {
    const el = counterRef.current;
    if (!el) return undefined;
    if (prefersReduced()) {
      el.textContent = "100";
      return undefined;
    }
    let raf = 0;
    let start = 0;
    const duration = 1100;
    const tick = (now) => {
      if (!start) start = now;
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className={`loader ${loaded ? "is-hidden" : ""}`} aria-hidden={loaded}>
      <div className="loader-curtain top" />
      <div className="loader-curtain bottom" />
      <div className="loader-scope">
        <HudCorners />
        <span className="loader-frequency">SIGNAL_TRACE / PORTFOLIO_BOOT</span>
        <div className="loader-beam" />
        <div className="loader-target-x" />
      </div>
      <div className="loader-terminal mono">
        <span>&gt;&gt; preparing interface...</span>
        <span>&gt;&gt; loading placeholder data...</span>
        <span>&gt;&gt; visual system online</span>
      </div>
      <div className="loader-radar">
        <span />
      </div>
      <div className="loader-info">
        <span className="loader-status mono">SYSTEM ONLINE</span>
        <strong className="loader-counter" ref={counterRef}>
          0
        </strong>
      </div>
      <div className="loader-matrix mono">
        {Array.from({ length: 16 }, (_, index) => (
          <span key={index}>{index % 3 === 0 ? "01" : "10"}</span>
        ))}
      </div>
    </div>
  );
}

// Inertial HUD cursor: position is driven by rAF + lerp on refs (never setState);
// only the rarely-changing variant/label go through React.
function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const dataRef = useRef(null);
  const [variant, setVariant] = useState("idle");
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (prefersReduced() || !finePointer()) return undefined;

    document.body.classList.add("cursor-active");

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const dot = { ...target };
    const ring = { ...target };
    let raf = 0;

    const tick = () => {
      dot.x = lerp(dot.x, target.x, 0.4);
      dot.y = lerp(dot.y, target.y, 0.4);
      ring.x = lerp(ring.x, target.x, 0.18);
      ring.y = lerp(ring.y, target.y, 0.18);
      if (dotRef.current)
        dotRef.current.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0)`;
      if (ringRef.current)
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      if (dataRef.current)
        dataRef.current.style.transform = `translate3d(${ring.x + 17}px, ${ring.y + 16}px, 0)`;
      const dx = target.x - ring.x;
      const dy = target.y - ring.y;
      const ddx = target.x - dot.x;
      const ddy = target.y - dot.y;
      if (dx * dx + dy * dy < 0.02 && ddx * ddx + ddy * ddy < 0.02) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const move = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
      wake();
    };
    const over = (event) => {
      const node = event.target.closest("[data-cursor-text], a, button");
      if (!node) return;
      setVariant(node.dataset.cursorVariant || "hover");
      setLabel(node.dataset.cursorText || "");
    };
    const out = (event) => {
      const node = event.target.closest("[data-cursor-text], a, button");
      if (!node) return;
      setVariant("idle");
      setLabel("");
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    wake();

    return () => {
      document.body.classList.remove("cursor-active");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="cursor" data-variant={variant} aria-hidden="true">
      <div className="cursor-ring" ref={ringRef}>
        <span className="cursor-ring-v" />
      </div>
      <div className="cursor-dot" ref={dotRef}>
        <span className="cursor-dot-v" />
      </div>
      <div className="cursor-data mono" ref={dataRef}>
        {label}
      </div>
    </div>
  );
}

function Chrome() {
  const { lang, setLang } = useLang();
  const [time, setTime] = useState("20:03:25:29");

  useEffect(() => {
    const formatTime = () => {
      const now = new Date();
      const pad = (value) => String(value).padStart(2, "0");
      setTime(
        `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}:${pad(
          Math.floor(now.getMilliseconds() / 10)
        )}`
      );
    };

    formatTime();
    const timer = window.setInterval(formatTime, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <div className="noise-overlay" />
      <div className="grid-bg" />
      <div className="ambient-glow one" />
      <div className="ambient-glow two" />
      <div className="top-hud mono">
        <span>CAM_04 [REC]</span>
        <strong>SIGNAL_STRONG</strong>
      </div>
      <div className="capture-meta mono">
        <span>{time}</span>
        <span>ISO 800</span>
      </div>
      <div className="lang-switcher mono" aria-label="Language switcher">
        <button
          type="button"
          className={lang === "pt" ? "active" : ""}
          onClick={() => setLang("pt")}
          aria-pressed={lang === "pt"}
          data-cursor-text="PT"
        >
          PT
        </button>
        <span>/</span>
        <button
          type="button"
          className={lang === "en" ? "active" : ""}
          onClick={() => setLang("en")}
          aria-pressed={lang === "en"}
          data-cursor-text="EN"
        >
          EN
        </button>
      </div>
      <a
        className="honors-badge mono"
        href={CONTACT.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub liony19"
        data-cursor-text="GITHUB"
      >
        <strong>GH</strong>
        <span>github</span>
      </a>
      <div className="live-feed mono" aria-hidden="true">
        <span />
        LIVE FEED
      </div>
      <div className="sys-diagnostic mono" aria-hidden="true">
        <span>REF LIONY19 // RECIFE-BR</span>
        <span>SYS. DIAGNOSTIC</span>
        <strong>STABLE</strong>
      </div>
      <a className="immersive-badge" href="#lab" data-cursor-text="WEBXR">
        <span className="badge-corner tl" />
        <span className="badge-corner tr" />
        <span className="badge-corner bl" />
        <span className="badge-corner br" />
        <span className="badge-scanline" />
        <span className="badge-mini-cube" aria-hidden="true">
          <span className="mini-face mini-front" />
          <span className="mini-face mini-back" />
          <span className="mini-face mini-left" />
          <span className="mini-face mini-right" />
          <span className="mini-face mini-top" />
          <span className="mini-face mini-bottom" />
        </span>
        <span className="badge-copy">
          <span className="mono">WEBXR_MODULE</span>
          <strong>HEADBUTT VR</strong>
          <small className="mono">
            <span />
            PLAYABLE
          </small>
        </span>
      </a>
    </>
  );
}

/* ----------------------------------------------------------------------------
 * Signature scroll line — "Live Signal Wire x Probe Lock"
 * ------------------------------------------------------------------------- */

const WIRE_NODES = [
  { id: "projects", code: "SECTOR_02", label: "EVIDENCE" },
  { id: "about", code: "SECTOR_03", label: "SUBJECT" },
  { id: "lab", code: "SECTOR_04", label: "IMMERSIVE" },
  { id: "contact", code: "SECTOR_05", label: "TRANSMIT" },
];

const HUD_SECTIONS = [
  ["top", "SIGNAL_TRACE"],
  ["projects", "EVIDENCE_BOARD"],
  ["about", "SUBJECT_FILE"],
  ["lab", "IMMERSIVE_MODE"],
  ["contact", "SECURE_LINK"],
];

const WIRE_TIP = 0.02;
const WIRE_EASE = 0.12;

function ScrollSnake() {
  const [metrics, setMetrics] = useState({ height: 1400, width: 1200 });

  const wrapRef = useRef(null);
  const drawnRef = useRef(null);
  const flowRef = useRef(null);
  const flowMaskRef = useRef(null);
  const headRef = useRef(null);
  const headGradRef = useRef(null);
  const nodeRefs = useRef({});
  const labelRefs = useRef({});
  const headChipRef = useRef(null);
  const lockLabelRef = useRef(null);
  const coordsRef = useRef(null);
  const sectionRef = useRef(null);
  const pctFillRef = useRef(null);
  const pctRef = useRef(null);
  const wakeRef = useRef(null);

  const S = useRef({
    target: 0,
    smooth: 0,
    phase: 0,
    vel: 0,
    lastY: 0,
    totalLen: 0,
    vbW: 1200,
    wrapW: 1200,
    nodeAt: {},
    live: {},
    hudAt: [],
    activeHud: -1,
    lockUntil: 0,
    reduce: false,
    raf: 0,
  });

  const height = Math.max(metrics.height, 1400);
  const width = Math.max(metrics.width, 320);

  const snakePath = useMemo(() => {
    const center = width * 0.5;
    const sway = Math.min(width * 0.16, 210);
    const softSway = sway * 0.72;
    const points = [
      `M ${center} 0`,
      `C ${center - softSway} ${height * 0.08} ${center + sway} ${height * 0.15} ${center} ${height * 0.23}`,
      `C ${center - sway} ${height * 0.34} ${center + sway} ${height * 0.42} ${center + sway * 0.08} ${height * 0.52}`,
      `C ${center - sway * 0.82} ${height * 0.62} ${center + softSway} ${height * 0.7} ${center - sway * 0.08} ${height * 0.79}`,
      `C ${center - softSway} ${height * 0.88} ${center + sway * 0.55} ${height * 0.94} ${center} ${height}`,
    ];
    return points.join(" ");
  }, [height, width]);

  // Cold path: measure layout only. Progress is NOT React state.
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const doc = document.documentElement;
      const body = document.body;
      const nextHeight = Math.max(
        doc.scrollHeight,
        body?.scrollHeight ?? 0,
        window.innerHeight,
      );
      const nextWidth = Math.max(doc.clientWidth, window.innerWidth);
      setMetrics((current) => {
        const heightChanged = Math.abs(current.height - nextHeight) > 2;
        const widthChanged = Math.abs(current.width - nextWidth) > 2;
        return heightChanged || widthChanged
          ? { height: nextHeight, width: nextWidth }
          : current;
      });
    };
    const scheduleMeasure = () => {
      if (!frame) frame = window.setTimeout(measure, 16);
    };
    const resizeObserver =
      "ResizeObserver" in window ? new ResizeObserver(scheduleMeasure) : null;
    const delayedMeasures = [0, 250, 1000, 2000].map((delay) =>
      window.setTimeout(scheduleMeasure, delay),
    );
    scheduleMeasure();
    resizeObserver?.observe(document.body);
    const main = document.querySelector("main");
    if (main) resizeObserver?.observe(main);
    window.addEventListener("resize", scheduleMeasure);
    return () => {
      if (frame) window.clearTimeout(frame);
      delayedMeasures.forEach((timer) => window.clearTimeout(timer));
      resizeObserver?.disconnect();
      window.removeEventListener("resize", scheduleMeasure);
    };
  }, []);

  // Geometry recompute: cache total length, place nodes + labels by mapping
  // each section's document-Y onto the path via bisection (robust to reflow).
  useLayoutEffect(() => {
    const path = drawnRef.current;
    if (!path) return;
    const st = S.current;
    const total = path.getTotalLength();
    st.totalLen = total;
    st.vbW = width;
    st.wrapW = wrapRef.current ? wrapRef.current.clientWidth || width : width;

    const fracAtY = (yDoc) => {
      const y = Math.max(0, Math.min(height, yDoc));
      let lo = 0;
      let hi = total;
      for (let i = 0; i < 8; i += 1) {
        const mid = (lo + hi) / 2;
        if (path.getPointAtLength(mid).y < y) lo = mid;
        else hi = mid;
      }
      return (lo + hi) / 2 / total;
    };

    WIRE_NODES.forEach((node) => {
      const section = document.getElementById(node.id);
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const yDoc = rect.top + window.scrollY + Math.min(rect.height * 0.12, 120);
      const frac = fracAtY(yDoc);
      st.nodeAt[node.id] = frac;
      const point = path.getPointAtLength(frac * total);
      const group = nodeRefs.current[node.id];
      if (group) group.setAttribute("transform", `translate(${point.x} ${point.y})`);
      const label = labelRefs.current[node.id];
      if (label) {
        const sx = (point.x / st.vbW) * st.wrapW;
        label.style.setProperty("--lx", `${sx + 18}px`);
        label.style.setProperty("--ly", `${point.y - 9}px`);
      }
    });

    st.hudAt = HUD_SECTIONS.map(([id]) => {
      const section = document.getElementById(id);
      if (!section) return 0;
      const rect = section.getBoundingClientRect();
      const yDoc = rect.top + window.scrollY + rect.height * 0.5;
      return fracAtY(yDoc);
    });
    st.hudAt[0] = 0;

    if (wakeRef.current) wakeRef.current();
  }, [snakePath, height, width]);

  // Hot loop: one self-terminating rAF, woken by scroll/resize. Direct DOM only.
  useEffect(() => {
    const st = S.current;
    st.reduce = prefersReduced();
    st.lastY = window.scrollY;

    const loop = () => {
      const path = drawnRef.current;
      const wrap = wrapRef.current;
      if (!path || !wrap) {
        st.raf = 0;
        return;
      }
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      st.target = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const k = st.reduce ? 1 : WIRE_EASE;
      st.smooth += (st.target - st.smooth) * k;
      if (Math.abs(st.target - st.smooth) < 0.0002) st.smooth = st.target;
      const p = st.smooth;

      const dy = window.scrollY - st.lastY;
      st.lastY = window.scrollY;
      if (!st.reduce) {
        st.vel += (Math.max(-1, Math.min(1, dy / 40)) - st.vel) * 0.15;
      }

      wrap.style.setProperty("--snake-progress", p.toFixed(4));
      // Keep the probe chip out of the hero — only reveal it once scrolling begins.
      wrap.classList.toggle("is-top", window.scrollY < window.innerHeight * 0.6);
      drawnRef.current.style.strokeDashoffset = (1 - p).toFixed(4);
      if (flowMaskRef.current)
        flowMaskRef.current.style.strokeDashoffset = (1 - p).toFixed(4);
      if (!st.reduce) {
        st.phase = (st.phase + 0.0035) % 1;
        if (flowRef.current)
          flowRef.current.style.strokeDashoffset = (1 - p - st.phase).toFixed(4);
      }
      if (headRef.current)
        headRef.current.style.strokeDashoffset = (WIRE_TIP - p).toFixed(4);

      if (st.totalLen) {
        const len = st.totalLen * p;
        const head = path.getPointAtLength(len);
        const back = path.getPointAtLength(Math.max(0, len - st.totalLen * WIRE_TIP));
        const grad = headGradRef.current;
        if (grad) {
          grad.setAttribute("x1", back.x);
          grad.setAttribute("y1", back.y);
          grad.setAttribute("x2", head.x);
          grad.setAttribute("y2", head.y);
        }
        const sx = (head.x / st.vbW) * st.wrapW;
        const tilt = st.reduce ? 0 : st.vel * 4;
        if (headChipRef.current)
          headChipRef.current.style.transform = `translate3d(${sx.toFixed(1)}px, ${head.y.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg)`;
        if (coordsRef.current)
          coordsRef.current.textContent = `X ${String(Math.round(head.x)).padStart(4, "0")} Y ${String(Math.round(head.y)).padStart(4, "0")}`;
        const pct = Math.round(p * 100);
        if (pctRef.current) pctRef.current.textContent = `${String(pct).padStart(2, "0")}%`;
        if (pctFillRef.current) pctFillRef.current.style.width = `${pct}%`;

        WIRE_NODES.forEach((node) => {
          const at = st.nodeAt[node.id];
          if (at == null) return;
          const on = p >= at - 0.002;
          if (on !== st.live[node.id]) {
            st.live[node.id] = on;
            const group = nodeRefs.current[node.id];
            const label = labelRefs.current[node.id];
            if (group) {
              group.classList.remove("is-live");
              if (on) {
                void group.getBoundingClientRect();
                group.classList.add("is-live");
              }
            }
            if (label) label.classList.toggle("is-live", on);
          }
        });

        let idx = 0;
        for (let i = 0; i < st.hudAt.length; i += 1) {
          if (p >= (st.hudAt[i] ?? 1) - 0.001) idx = i;
        }
        if (idx !== st.activeHud) {
          st.activeHud = idx;
          if (sectionRef.current) sectionRef.current.textContent = HUD_SECTIONS[idx][1];
          const chip = headChipRef.current;
          if (chip) {
            chip.classList.remove("is-lock");
            void chip.offsetWidth;
            chip.classList.add("is-lock");
          }
          if (lockLabelRef.current) lockLabelRef.current.textContent = "LOCK";
          st.lockUntil = performance.now() + 320;
        }
        if (st.lockUntil && performance.now() > st.lockUntil) {
          st.lockUntil = 0;
          if (headChipRef.current) headChipRef.current.classList.remove("is-lock");
          if (lockLabelRef.current) lockLabelRef.current.textContent = "TRACKING";
        }
      }

      if (
        st.smooth !== st.target ||
        st.lockUntil ||
        (!st.reduce && Math.abs(st.vel) > 0.001)
      ) {
        st.raf = requestAnimationFrame(loop);
      } else {
        st.raf = 0;
        wrap.classList.add("is-idle");
      }
    };

    const wake = () => {
      if (wrapRef.current) wrapRef.current.classList.remove("is-idle");
      if (!st.raf) st.raf = requestAnimationFrame(loop);
    };
    wakeRef.current = wake;

    const onScroll = () => wake();
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => {
      st.reduce = mq.matches;
      wake();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    if (mq.addEventListener) mq.addEventListener("change", onMq);
    wake();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (mq.removeEventListener) mq.removeEventListener("change", onMq);
      cancelAnimationFrame(st.raf);
      st.raf = 0;
    };
  }, []);

  return (
    <div
      className="thread-container scroll-snake-wrap wire-wrap is-idle"
      ref={wrapRef}
      style={{ height: `${height}px`, "--snake-progress": 0 }}
      aria-hidden="true"
    >
      <svg
        id="threadSvg"
        className="scroll-snake-svg"
        width="100%"
        height="100%"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        focusable="false"
      >
        <defs>
          <linearGradient
            id="wireHeadGrad"
            gradientUnits="userSpaceOnUse"
            ref={headGradRef}
            x1="0"
            y1="0"
            x2="0"
            y2="0"
          >
            <stop offset="0" stopColor="#ff2a2a" stopOpacity="0" />
            <stop offset="0.72" stopColor="#ff2a2a" stopOpacity="0.65" />
            <stop offset="0.92" stopColor="#ff6a4a" stopOpacity="1" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="1" />
          </linearGradient>
          <mask
            id="wireFlowMask"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width={width}
            height={height}
          >
            <path
              d={snakePath}
              pathLength="1"
              ref={flowMaskRef}
              fill="none"
              stroke="#fff"
              strokeWidth="14"
              style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
            />
          </mask>
        </defs>

        <path className="scroll-snake-base" d={snakePath} />
        <path
          className="wire-drawn"
          d={snakePath}
          pathLength="1"
          ref={drawnRef}
          style={{ strokeDashoffset: 1 }}
        />
        <path
          className="wire-flow"
          d={snakePath}
          pathLength="1"
          ref={flowRef}
          mask="url(#wireFlowMask)"
          style={{ strokeDashoffset: 1 }}
        />
        <path
          className="wire-head"
          d={snakePath}
          pathLength="1"
          ref={headRef}
          stroke="url(#wireHeadGrad)"
          style={{ strokeDashoffset: 1 }}
        />

        {WIRE_NODES.map((node) => (
          <g
            className="wire-node"
            key={node.id}
            ref={(el) => {
              nodeRefs.current[node.id] = el;
            }}
          >
            <rect className="node-square" x="-7" y="-7" width="14" height="14" />
            <rect className="node-square-fill" x="-7" y="-7" width="14" height="14" />
            <circle className="node-pulse" r="7" />
            <g className="node-ticks">
              <line className="tk" x1="-11" y1="-11" x2="-6" y2="-6" />
              <line className="tk" x1="11" y1="-11" x2="6" y2="-6" />
              <line className="tk" x1="-11" y1="11" x2="-6" y2="6" />
              <line className="tk" x1="11" y1="11" x2="6" y2="6" />
            </g>
          </g>
        ))}
      </svg>

      <div className="wire-overlay" aria-hidden="true">
        <div className="probe-head" ref={headChipRef}>
          <span className="probe-reticle">
            <span className="probe-ring" />
            <span className="probe-dot" />
          </span>
          <span className="probe-hud mono">
            <span className="phud-corners">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="phud-row">
              <span className="phud-lockdot" />
              <b ref={lockLabelRef}>TRACKING</b>
            </span>
            <span className="phud-row">
              <span ref={coordsRef}>X 0000 Y 0000</span>
            </span>
            <span className="phud-row phud-section">
              <b ref={sectionRef}>SIGNAL_TRACE</b>
            </span>
            <span className="phud-bar">
              <i ref={pctFillRef} />
              <em ref={pctRef}>00%</em>
            </span>
          </span>
        </div>

        {WIRE_NODES.map((node) => (
          <div
            className="wire-label mono"
            key={node.id}
            ref={(el) => {
              labelRefs.current[node.id] = el;
            }}
          >
            <span className="lab-code">{node.code}</span>
            <span className="lab-name">{`// ${node.label}`}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionHeader({ eyebrow, title, status }) {
  return (
    <header className="section-header" data-reveal>
      <div>
        <Scramble as="span" className="section-eyebrow mono" text={eyebrow} trigger="view" />
        <h2>{title}</h2>
      </div>
      <span className="section-status mono">
        <span />
        {status}
      </span>
    </header>
  );
}

function Hero() {
  const { lang } = useLang();
  const heroRef = useRef(null);
  const frame = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const cache = useRef({ hero: null, title: null, subtitle: null, probe: null, nodes: [] });

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;
    const refresh = () => {
      cache.current.hero = hero.getBoundingClientRect();
      const title = hero.querySelector(".hero-title");
      const subtitle = hero.querySelector(".hero-subtitle");
      cache.current.title = title ? title.getBoundingClientRect() : null;
      cache.current.subtitle = subtitle ? subtitle.getBoundingClientRect() : null;
      cache.current.probe = hero.querySelector(".probe-coords");
      cache.current.nodes = Array.from(hero.querySelectorAll("[data-parallax-depth]"));
    };
    refresh();
    window.addEventListener("scroll", refresh, { passive: true });
    window.addEventListener("resize", refresh);
    return () => {
      window.removeEventListener("scroll", refresh);
      window.removeEventListener("resize", refresh);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  const apply = () => {
    frame.current = 0;
    const hero = heroRef.current;
    const c = cache.current;
    if (!hero || !c.hero) return;
    const rect = c.hero;
    const x = pointer.current.x - rect.left;
    const y = pointer.current.y - rect.top;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;

    hero.style.setProperty("--mouse-x", `${x}px`);
    hero.style.setProperty("--mouse-y", `${y}px`);
    hero.style.setProperty("--mouse-px", px.toFixed(4));
    hero.style.setProperty("--mouse-py", py.toFixed(4));

    if (c.probe) c.probe.textContent = `X: ${Math.round(x)} Y: ${Math.round(y)}`;

    if (c.title) {
      hero.style.setProperty("--title-mouse-x", `${pointer.current.x - c.title.left}px`);
      hero.style.setProperty("--title-mouse-y", `${pointer.current.y - c.title.top}px`);
    }
    if (c.subtitle) {
      hero.style.setProperty(
        "--subtitle-mouse-x",
        `${pointer.current.x - c.subtitle.left}px`,
      );
      hero.style.setProperty(
        "--subtitle-mouse-y",
        `${pointer.current.y - c.subtitle.top}px`,
      );
    }

    c.nodes.forEach((element) => {
      const depth = Number(element.dataset.parallaxDepth || 1);
      const rotateDepth = Number(element.dataset.parallaxRotate || 1);
      element.style.setProperty("--parallax-x", `${(-px * depth).toFixed(2)}px`);
      element.style.setProperty("--parallax-y", `${(-py * depth).toFixed(2)}px`);
      element.style.setProperty("--parallax-rx", `${(py * rotateDepth).toFixed(2)}deg`);
      element.style.setProperty("--parallax-ry", `${(-px * rotateDepth).toFixed(2)}deg`);
      element.style.setProperty("--shine-x", `${(50 + px * 36).toFixed(2)}%`);
      element.style.setProperty("--shine-y", `${(50 + py * 36).toFixed(2)}%`);
    });
  };

  const handleHeroMouseMove = (event) => {
    document.body.classList.add("hero-probing");
    pointer.current.x = event.clientX;
    pointer.current.y = event.clientY;
    if (!frame.current) frame.current = requestAnimationFrame(apply);
  };

  const handleHeroMouseEnter = () => {
    document.body.classList.add("hero-probing");
  };

  const handleHeroMouseLeave = () => {
    const hero = heroRef.current;
    if (!hero) return;

    document.body.classList.remove("hero-probing");

    hero.style.setProperty("--mouse-x", "50%");
    hero.style.setProperty("--mouse-y", "48%");
    hero.style.setProperty("--mouse-px", "0");
    hero.style.setProperty("--mouse-py", "0");
    hero.style.setProperty("--title-mouse-x", "50%");
    hero.style.setProperty("--title-mouse-y", "50%");
    hero.style.setProperty("--subtitle-mouse-x", "50%");
    hero.style.setProperty("--subtitle-mouse-y", "50%");

    hero.querySelectorAll("[data-parallax-depth]").forEach((element) => {
      element.style.setProperty("--parallax-x", "0px");
      element.style.setProperty("--parallax-y", "0px");
      element.style.setProperty("--parallax-rx", "0deg");
      element.style.setProperty("--parallax-ry", "0deg");
      element.style.setProperty("--shine-x", "50%");
      element.style.setProperty("--shine-y", "50%");
    });
  };

  return (
    <section
      className="hero"
      id="top"
      ref={heroRef}
      onMouseEnter={handleHeroMouseEnter}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
    >
      <div className="hero-crosshair" />
      <div className="hero-scan-field" aria-hidden="true" />
      <div className="hero-lamp-glow" aria-hidden="true" />
      <div className="hero-cursor-probe mono" aria-hidden="true">
        <span className="probe-dot" />
        <span className="probe-coords">X: 000 Y: 000</span>
      </div>
      <div className="hero-content">
        <span className="hero-label mono">Case File // Dev_Leonardo</span>
        <div className="hero-title-stack">
          <div className="hero-title-echo" aria-hidden="true">
            <span>LEONARDO</span>
            <span>FRYE</span>
          </div>
          <h1 className="hero-title">
            <span>LEONARDO</span>
            <span>FRYE</span>
          </h1>
        </div>
        <p className="hero-subtitle" data-cursor-variant="read" data-cursor-text="READ">
          {lang === "pt" ? (
            <>
              Desenvolvedor em formação · <span>Ciência da Computação</span>. Construo{" "}
              <span>front-end</span> e <span>back-end</span> com JavaScript, TypeScript,
              Java e Python — com perfil híbrido entre dev e <span>suporte/TI</span>.
            </>
          ) : (
            <>
              Developer in training · <span>Computer Science</span>. I build{" "}
              <span>front-end</span> and <span>back-end</span> with JavaScript, TypeScript,
              Java and Python — with a hybrid profile between dev and{" "}
              <span>IT support</span>.
            </>
          )}
        </p>
      </div>

      <div
        className="floating-card floating-location mono parallax-card"
        data-parallax-depth="34"
        data-parallax-rotate="5"
      >
        <HudCorners />
        <span>LAT: 08.05 S</span>
        <strong>LON: 34.88 W</strong>
        <strong>RECIFE — BR</strong>
      </div>

      <div
        className="floating-card floating-code mono parallax-card"
        data-parallax-depth="-42"
        data-parallax-rotate="7"
      >
        <HudCorners />
        <span>&gt;&gt; booting profile...</span>
        <span>&gt;&gt; user: liony19</span>
        <span>&gt;&gt; stack online</span>
      </div>

      <div
        className="floating-evidence parallax-card"
        aria-hidden="true"
        data-parallax-depth="26"
        data-parallax-rotate="-6"
      >
        <HudCorners />
        <img
          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=320&auto=format&fit=crop"
          alt=""
        />
        <span className="mono">EVIDENCE_A.jpg</span>
      </div>

      <a className="hero-blade" href="#projects" data-cursor-text="SCROLL">
        <span className="blade-fill" />
        <span className="blade-noise" />
        <span className="mono">ENTER EVIDENCE BOARD</span>
        <ArrowRight size={16} />
      </a>
    </section>
  );
}

function ProjectStrip({ project, index, onOpen }) {
  const frame = useRef(0);
  const coords = useRef({ px: 0, py: 0 });

  const handleMove = (event) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    coords.current.px = (event.clientX - rect.left) / rect.width - 0.5;
    coords.current.py = (event.clientY - rect.top) / rect.height - 0.5;
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const inner = el.querySelector(".project-strip-inner");
      if (!inner) return;
      const { px, py } = coords.current;
      inner.style.setProperty("--shine-x", `${(50 + px * 62).toFixed(1)}%`);
      inner.style.setProperty("--shine-y", `${(50 + py * 62).toFixed(1)}%`);
      inner.style.setProperty("--strip-px", `${(px * 12).toFixed(2)}px`);
      inner.style.setProperty("--strip-py", `${(py * 12).toFixed(2)}px`);
    });
  };

  const handleLeave = (event) => {
    if (frame.current) {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    }
    const inner = event.currentTarget.querySelector(".project-strip-inner");
    if (!inner) return;
    inner.style.setProperty("--shine-x", "50%");
    inner.style.setProperty("--shine-y", "50%");
    inner.style.setProperty("--strip-px", "0px");
    inner.style.setProperty("--strip-py", "0px");
  };

  return (
    <button
      className="project-strip"
      type="button"
      style={{ "--reveal-i": index }}
      onClick={onOpen}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-cursor-text="OPEN_FILE"
    >
      <span className="strip-scan-line" />
      <span className="project-strip-inner">
        <HudCorners />
        <img className="strip-bg-img" src={project.image} alt="" loading="lazy" />
        <span className="strip-overlay" />
        <span className="strip-tech-header">
          <span className="strip-barcode" />
          <span className="strip-status mono">
            <span />
            SECURE
          </span>
        </span>
        <span className="strip-bg-num">{project.id}</span>
        <span className="strip-content">
          <span className="strip-id mono">EVIDENCE #{project.id}</span>
          <span className="strip-title">{project.title}</span>
          <span className="strip-type mono">{project.type}</span>
          <span className="strip-tags mono">{project.tags.join(" / ")}</span>
          <span className="strip-access mono">[ CLICK TO DECRYPT ]</span>
        </span>
      </span>
    </button>
  );
}

function Projects() {
  const { t, lang } = useLang();
  const [mode, setMode] = useState("slider");
  const [selectedIndex, setSelectedIndex] = useState(null);

  const localized = useMemo(() => projects.map((p) => localizeProject(p, lang)), [lang]);
  const selectedProject = selectedIndex === null ? null : localized[selectedIndex];

  return (
    <section className="projects-section" id="projects">
      <SectionHeader eyebrow="SECTOR: WEB" title="Evidence Board" status="SCANNING: ACTIVE" />

      <div className="projects-controls-bar">
        <div className="view-mode-controls" role="group" aria-label="Modo de visualização">
          <button
            className={`view-mode-btn ${mode === "slider" ? "active" : ""}`}
            type="button"
            onClick={() => setMode("slider")}
            data-cursor-text="SLIDER"
          >
            <Grid2X2 size={16} />
            SLIDER
          </button>
          <span className="view-mode-separator" />
          <button
            className={`view-mode-btn ${mode === "list" ? "active" : ""}`}
            type="button"
            onClick={() => setMode("list")}
            data-cursor-text="LIST"
          >
            <List size={16} />
            LIST
          </button>
        </div>
        <div className="projects-badge mono">
          <LockKeyhole size={14} />
          RESTRICTED_ACCESS
        </div>
      </div>

      <div className="mobile-3d-advisory">
        <div className="advisory-header mono">
          <span />
          DESKTOP_PROTOCOL_RECOMMENDED
        </div>
        <p>{t.advisory}</p>
      </div>

      {mode === "slider" ? (
        <div
          className="project-strip-track"
          aria-label={lang === "pt" ? "Projetos em destaque" : "Featured projects"}
        >
          {localized.map((project, index) => (
            <ProjectStrip
              key={project.id}
              project={project}
              index={index}
              onOpen={() => setSelectedIndex(index)}
            />
          ))}
        </div>
      ) : (
        <div className="projects-list">
          {localized.map((project, index) => (
            <button
              className="project-list-item"
              type="button"
              key={project.id}
              style={{ "--reveal-i": index }}
              onClick={() => setSelectedIndex(index)}
              data-cursor-text="DECRYPT"
            >
              <img className="list-item-bg-img" src={project.image} alt="" loading="lazy" />
              <span className="list-item-overlay" />
              <span className="list-item-index mono">{project.id}</span>
              <span className="list-item-title">{project.title}</span>
              <span className="list-item-type mono">{project.type}</span>
              <span className="list-item-tags mono">{project.tags.join(" / ")}</span>
              <span className="list-item-access mono">OPEN DOSSIER</span>
            </button>
          ))}
        </div>
      )}

      {mode === "slider" && (
        <div className="slider-controls mono">
          <button type="button" data-cursor-text="DRAG">
            <ArrowLeft size={16} />
          </button>
          <span>DRAG TO INSPECT</span>
          <button type="button" data-cursor-text="DRAG">
            <ArrowRight size={16} />
          </button>
        </div>
      )}

      <ProjectOverlay
        project={selectedProject}
        onClose={() => setSelectedIndex(null)}
        onPrev={() => setSelectedIndex((current) => (current + projects.length - 1) % projects.length)}
        onNext={() => setSelectedIndex((current) => (current + 1) % projects.length)}
      />
    </section>
  );
}

function ProjectOverlay({ project, onClose, onPrev, onNext }) {
  const { t } = useLang();
  const [lightbox, setLightbox] = useState(null);
  const viewerRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        if (lightbox) setLightbox(null);
        else onClose();
      }
      if (event.key === "ArrowRight") onNext();
      if (event.key === "ArrowLeft") onPrev();
    };
    document.body.classList.add("project-open");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("project-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, onClose, onNext, onPrev, project]);

  useEffect(() => {
    setLightbox(null);
    if (!project) return undefined;
    const node = viewerRef.current;
    if (!node) return undefined;
    // Trigger the enter transition on the next frame after mount.
    const raf = requestAnimationFrame(() => node.classList.add("is-open"));
    return () => cancelAnimationFrame(raf);
  }, [project]);

  if (!project) return null;

  return (
    <div
      className="project-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      ref={viewerRef}
    >
      <img className="viewer-bg" src={project.image} alt="" />
      <div className="viewer-grid" aria-hidden="true" />
      <div className="viewer-decrypt-sweep" aria-hidden="true" />
      <button className="close-btn mono" type="button" onClick={onClose} data-cursor-text="CLOSE">
        CLOSE [ESC]
        <X size={16} />
      </button>
      <button className="nav-btn prev-btn" type="button" onClick={onPrev} data-cursor-text="PREV">
        <ArrowLeft />
      </button>
      <button className="nav-btn next-btn" type="button" onClick={onNext} data-cursor-text="NEXT">
        <ArrowRight />
      </button>

      <div className="project-details-overlay">
        <div className="viewer-file-strip mono">
          <span>CASE_ID: LIO-{project.id}</span>
          <span>ACCESS: GRANTED</span>
          <span>VIEWER_MODE: ACTIVE</span>
        </div>
        <Scramble as="div" className="viewer-kicker mono" text="TOP SECRET // DECRYPTED" trigger="mount" />
        <div className="viewer-hero">
          <span className="viewer-id mono">EVIDENCE #{project.id}</span>
          <h2>{project.title}</h2>
          <p>{project.type}</p>
        </div>

        <div className="viewer-layout">
          <aside className="metadata-panel">
            <HudCorners />
            <h3 className="mono">METADATA</h3>
            {[
              ["ROLE", project.role],
              ["YEAR", project.year],
              ["CONTEXT", project.context],
              ["STATUS", project.status],
            ].map(([label, value]) => (
              <div className="meta-row" key={label}>
                <span className="mono">{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
            <div className="stack-list">
              <span className="mono">STACKS:</span>
              {project.stack.map((item) => (
                <small key={item}>{item}</small>
              ))}
            </div>
          </aside>

          <main className="terminal-column">
            <TerminalBlock title="MISSION_REPORT">{project.mission}</TerminalBlock>
            <TerminalBlock title="TECHNICAL_ANALYSIS">{project.analysis}</TerminalBlock>
            <TerminalBlock title="MY_INTERVENTION">{project.intervention}</TerminalBlock>
            <div className="terminal-block">
              <h3>ADDITIONAL_EVIDENCE_LOG</h3>
              <div className="evidence-grid">
                {project.gallery.map((src, index) => (
                  <button
                    className="evidence-item"
                    type="button"
                    key={src}
                    onClick={() => setLightbox(src)}
                    data-cursor-text="ZOOM"
                    data-cursor-variant="zoom"
                  >
                    <img src={src} alt={`${project.title} evidence ${index + 1}`} />
                    <span className="mono">EVIDENCE_{index + 1}</span>
                  </button>
                ))}
              </div>
            </div>
            <a
              className="project-link mono"
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-text="GITHUB"
            >
              {t.viewOnGithub}
              <ExternalLink size={16} />
            </a>
          </main>
        </div>
      </div>

      {lightbox && (
        <div className="lightbox-overlay" role="dialog" aria-modal="true">
          <button
            className="lightbox-close mono"
            type="button"
            onClick={() => setLightbox(null)}
            data-cursor-text="CLOSE"
          >
            CLOSE PROOF [ESC]
          </button>
          <img src={lightbox} alt="" />
        </div>
      )}
    </div>
  );
}

function TerminalBlock({ title, children }) {
  return (
    <section className="terminal-block">
      <HudCorners />
      <h3>{title}</h3>
      <p data-cursor-variant="read" data-cursor-text="READ">
        {children}
      </p>
    </section>
  );
}

function About() {
  const { t, lang } = useLang();
  return (
    <section className="about-section" id="about">
      <SectionHeader eyebrow="CASE FILE: LIONY19" title="Subject Profile" status={t.aboutStatus} />

      <div className="profiler-container">
        <aside className="profiler-module identity-module" data-reveal style={{ "--reveal-i": 0 }}>
          <HudCorners />
          <div className="scanner-frame">
            <div className="scanner-data-top mono">ISO_FACE_ID: 99.9%</div>
            <img src={profilePhoto} alt="Leonardo Frye" />
            <span className="scanner-line" />
            <div className="scanner-data-bottom mono">SUBJECT_LOCKED</div>
          </div>
          <h3>Leonardo Frye</h3>
          <span className="profile-status mono">
            <span />
            OPEN_TO_WORK
          </span>
          <div className="id-data-grid">
            {t.facts.map(([label, value]) => (
              <div key={label}>
                <span className="mono">{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </aside>

        <article className="profiler-module behavior-module" data-reveal style={{ "--reveal-i": 1 }}>
          <HudCorners />
          <div className="module-title mono">
            <span>COMPETENCE_ANALYSIS_REPORT</span>
            <small>[READ_ONLY]</small>
          </div>
          <p className="profile-copy">
            {lang === "pt" ? (
              <>
                Estudante de Ciência da Computação no 7º período, com base em
                <span className="evidence-highlight"> front-end </span>
                e
                <span className="evidence-highlight"> back-end</span>. Trabalho com
                JavaScript, TypeScript, Java e Python, bancos de dados e projetos
                versionados no GitHub — com foco em
                <span className="evidence-highlight"> resolução ágil de problemas </span>
                e perfil híbrido entre dev e suporte/TI.
              </>
            ) : (
              <>
                Computer Science student in the 7th semester, grounded in
                <span className="evidence-highlight"> front-end </span>
                and
                <span className="evidence-highlight"> back-end</span>. I work with
                JavaScript, TypeScript, Java and Python, databases and
                version-controlled projects on GitHub — focused on
                <span className="evidence-highlight"> agile problem solving </span>
                and a hybrid profile between dev and IT support.
              </>
            )}
          </p>
          <div className="timeline-grid">
            <Timeline title="// ACADEMIC_LOG" items={t.academic} />
            <Timeline title="// CERTIFICATIONS" items={t.certs} />
          </div>
        </article>

        <aside className="profiler-module capabilities-module" data-reveal style={{ "--reveal-i": 2 }}>
          <HudCorners />
          <div className="module-title mono">
            <span>EQUIPMENT_INVENTORY</span>
            <small>STACK</small>
          </div>
          <div className="fingerprint-scanner" aria-hidden="true">
            <span />
          </div>
          <SkillGroup title={t.stackTitle} skills={stackSkills} />
          <SkillGroup title={t.supportTitle} skills={t.support} />
          <SkillGroup title={t.langTitle} skills={t.languages} />
        </aside>
      </div>
    </section>
  );
}

function Timeline({ title, items }) {
  return (
    <div className="timeline-block">
      <h4 className="mono">{title}</h4>
      {items.map((item, index) => (
        <div className="timeline-item" key={item.name}>
          <span className="mono">0{index + 1}</span>
          <strong>{item.name}</strong>
          <small>{item.detail}</small>
        </div>
      ))}
    </div>
  );
}

function SkillGroup({ title, skills }) {
  return (
    <div className="skill-group">
      <h4 className="mono">{title}</h4>
      <div className="skill-grid">
        {skills.map((skill) => (
          <span className="mono" key={skill}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

function ImmersiveCta() {
  const { t } = useLang();
  const ctaBtnRef = useMagnetic(0.4, 130);
  const tiltRef = useRef(null);
  const stageFrame = useRef(0);
  const stageCoords = useRef({ rx: 0, ry: 0 });

  const handleStageMove = (event) => {
    if (prefersReduced() || !finePointer()) return;
    const stage = event.currentTarget;
    const rect = stage.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    stageCoords.current.ry = px * 26;
    stageCoords.current.rx = -py * 26;
    if (stageFrame.current) return;
    stageFrame.current = requestAnimationFrame(() => {
      stageFrame.current = 0;
      if (!tiltRef.current) return;
      tiltRef.current.style.setProperty("--cube-rx", `${stageCoords.current.rx.toFixed(2)}deg`);
      tiltRef.current.style.setProperty("--cube-ry", `${stageCoords.current.ry.toFixed(2)}deg`);
    });
  };

  const handleStageLeave = () => {
    if (stageFrame.current) {
      cancelAnimationFrame(stageFrame.current);
      stageFrame.current = 0;
    }
    if (!tiltRef.current) return;
    tiltRef.current.style.setProperty("--cube-rx", "0deg");
    tiltRef.current.style.setProperty("--cube-ry", "0deg");
  };

  return (
    <section className="immersive-cta" id="lab">
      <div className="cta-shell" data-reveal>
        <HudCorners />
        <div
          className="cube-stage"
          aria-hidden="true"
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
        >
          <div className="orbit-ring" />
          <div className="orbit-ring second" />
          <div className="cube-tilt" ref={tiltRef}>
            <div className="cube">
              <span className="face front" />
              <span className="face back" />
              <span className="face left" />
              <span className="face right" />
              <span className="face top" />
              <span className="face bottom" />
            </div>
          </div>
        </div>
        <div className="cta-copy">
          <span className="mono">WEBXR_MODULE</span>
          <h2>
            Headbutt Berserker — <span>{t.immersiveEm}</span>
          </h2>
          <p>{t.immersiveP}</p>
          <a
            className="icta-btn mono"
            href={CONTACT.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-text="GITHUB"
            ref={ctaBtnRef}
          >
            <ScanLine size={16} />
            {t.viewProject}
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { t } = useLang();
  const contactBtnRef = useMagnetic(0.4, 150);

  return (
    <section className="contact-section" id="contact">
      <div className="bg-marquee mono" aria-hidden="true">
        INITIATE PROTOCOL // START TRANSMISSION // INITIATE PROTOCOL // START TRANSMISSION //
      </div>
      <div className="contact-terminal" data-reveal>
        <HudCorners />
        <span className="channel-status mono">
          <Shield size={14} />
          CHANNEL OPEN
        </span>
        <h2 className="contact-title">
          {t.contactL1}
          <br />
          {t.contactL2}
        </h2>
        <p>{CONTACT.email}</p>
        <a
          className="contact-btn mono"
          href={`mailto:${CONTACT.email}`}
          data-cursor-text="SEND_MAIL"
          ref={contactBtnRef}
        >
          <Mail size={18} />
          INITIATE CONTACT
        </a>
        <div className="contact-links mono">
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" data-cursor-text="GITHUB">
            <Github size={15} />
            github.com/{CONTACT.handle}
          </a>
          <span className="contact-links-sep" />
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" data-cursor-text="LINKEDIN">
            <Linkedin size={15} />
            linkedin.com/in/{CONTACT.handle}
          </a>
        </div>
        <span className="secure-line mono">SECURE LINE ESTABLISHED</span>
      </div>
    </section>
  );
}

function App() {
  const [loaded, setLoaded] = useState(false);
  const [lang, setLang] = useState(
    () => (typeof localStorage !== "undefined" && localStorage.getItem("lang")) || "pt",
  );
  const year = useMemo(() => new Date().getFullYear(), []);
  const ctx = useMemo(() => ({ lang, setLang, t: STR[lang] }), [lang]);
  const t = STR[lang];

  useReveal();

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    }
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("lang", lang);
    }
  }, [lang]);

  useEffect(() => {
    let cancelled = false;
    const minDelay = new Promise((resolve) =>
      window.setTimeout(resolve, prefersReduced() ? 300 : 1200),
    );
    const fontsReady =
      typeof document !== "undefined" && document.fonts
        ? document.fonts.ready
        : Promise.resolve();
    Promise.all([minDelay, fontsReady]).then(() => {
      if (cancelled) return;
      setLoaded(true);
      document.body.classList.add("is-loaded");
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <LangContext.Provider value={ctx}>
      <Loader loaded={loaded} />
      <Cursor />
      <Chrome />
      <ScrollSnake />
      <a className="skip-link" href="#projects">
        {t.skip}
      </a>
      <section className="seo-content" aria-label="Resumo textual do portfólio">
        <h1>Leonardo Frye - Desenvolvedor (Ciência da Computação)</h1>
        <p>
          Leonardo Frye (Lio), desenvolvedor em formação em Recife/PE. Estudante de
          Ciência da Computação no 7º período, com base em front-end e back-end:
          JavaScript, TypeScript, Node.js, Java, Python, HTML, CSS e bancos de dados
          (MySQL, PostgreSQL, Supabase). Perfil híbrido entre desenvolvimento e
          suporte/TI. Projetos: Headbutt Berserker (jogo VR/WebXR com A-Frame e
          métricas em Supabase) e SynapSense (simulações de robótica em Python com
          PyBullet). Contato: {CONTACT.email}, github.com/{CONTACT.handle},
          linkedin.com/in/{CONTACT.handle}.
        </p>
      </section>
      <nav className="side-nav mono" aria-label="Navegação principal">
        <a href="#top" data-cursor-text="TOP">TOP</a>
        <a href="#projects" data-cursor-text="WORK">WORK</a>
        <a href="#about" data-cursor-text="PROFILE">PROFILE</a>
        <a href="#contact" data-cursor-text="CONTACT">CONTACT</a>
      </nav>
      <main>
        <Hero />
        <Projects />
        <About />
        <ImmersiveCta />
        <Contact />
      </main>
      <footer className="site-footer mono">
        © {year} LEONARDO FRYE // liony19 — RECIFE, BR
      </footer>
    </LangContext.Provider>
  );
}

createRoot(document.getElementById("root")).render(<App />);
