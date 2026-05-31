import React, { useEffect, useMemo, useState } from "react";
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
} from "lucide-react";
import "./styles.css";

const projects = [
  {
    id: "01",
    title: "Orbit",
    type: "Web Experience",
    year: "2026",
    context: "Personal",
    role: "Design + Front-end",
    duration: "4 weeks",
    tags: ["React", "Motion", "Interface"],
    stack: ["React", "Vite", "GSAP", "CSS"],
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1400&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?q=80&w=1600&auto=format&fit=crop",
    ],
    mission:
      "Placeholder de projeto. Aqui entra o objetivo, problema resolvido e contexto do case.",
    analysis:
      "Placeholder tecnico. Aqui entra arquitetura, stack, desafios, performance e escolhas de produto.",
    intervention:
      "Placeholder de participacao. Aqui entra exatamente o que voce fez, do conceito ao deploy.",
  },
  {
    id: "02",
    title: "Signal",
    type: "Landing System",
    year: "2025",
    context: "Client",
    role: "Front-end",
    duration: "2 weeks",
    tags: ["Next.js", "CMS", "SEO"],
    stack: ["Next.js", "TypeScript", "Tailwind", "CMS"],
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1400&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1600&auto=format&fit=crop",
    ],
    mission:
      "Placeholder de missao com foco em resultado, clareza e impacto visual.",
    analysis:
      "Placeholder tecnico para falar de SEO, conteudo, CMS, componentes e desempenho.",
    intervention:
      "Placeholder para listar responsabilidades, entregas e colaboracoes.",
  },
  {
    id: "03",
    title: "Pulse",
    type: "Dashboard",
    year: "2025",
    context: "Product",
    role: "UI Engineering",
    duration: "6 weeks",
    tags: ["Data", "UX", "Systems"],
    stack: ["React", "Charts", "API", "Design System"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1400&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1600&auto=format&fit=crop",
    ],
    mission:
      "Placeholder para explicar a necessidade operacional e a experiencia de uso.",
    analysis:
      "Placeholder para arquitetura de dados, estados, filtros e componentes.",
    intervention:
      "Placeholder para responsabilidades de produto, interface e integracao.",
  },
  {
    id: "04",
    title: "Forge",
    type: "Creative Tool",
    year: "2024",
    context: "Experiment",
    role: "Prototype",
    duration: "10 days",
    tags: ["Canvas", "Tooling", "Creative"],
    stack: ["JavaScript", "Canvas", "Web Audio"],
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1400&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop",
    ],
    mission:
      "Placeholder para uma ferramenta, experimento ou prova de conceito.",
    analysis:
      "Placeholder para explicar interacao, render, processamento e limites.",
    intervention:
      "Placeholder para mostrar autonomia, design e desenvolvimento.",
  },
  {
    id: "05",
    title: "Atlas",
    type: "Portfolio",
    year: "2024",
    context: "Personal",
    role: "Fullstack",
    duration: "1 month",
    tags: ["Identity", "Motion", "CMS"],
    stack: ["React", "Node", "API", "Animation"],
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1400&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1600&auto=format&fit=crop",
    ],
    mission:
      "Placeholder para contar a direcao de arte e o objetivo de comunicacao.",
    analysis:
      "Placeholder para falar da estrutura, dados, animacoes e performance.",
    intervention:
      "Placeholder para amarrar seu processo e escolhas tecnicas.",
  },
  {
    id: "06",
    title: "Nexus",
    type: "Mobile Flow",
    year: "2023",
    context: "Study",
    role: "UX + UI",
    duration: "3 weeks",
    tags: ["Mobile", "Prototype", "UX"],
    stack: ["Figma", "React Native", "Expo"],
    image:
      "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=1400&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1600&auto=format&fit=crop",
    ],
    mission:
      "Placeholder para uma experiencia mobile, fluxo ou produto pequeno.",
    analysis:
      "Placeholder para falar de navegacao, estados, prototipo e validacao.",
    intervention:
      "Placeholder para detalhar design, testes e implementacao.",
  },
];

const profileFacts = [
  ["NAME_ID", "Lio"],
  ["CLASS", "DEV_PORTFOLIO"],
  ["LOCATION", "BRAZIL"],
  ["STATUS", "OPEN_TO_BUILD"],
  ["LANG_1", "PT-BR"],
  ["LANG_2", "EN"],
];

const hardSkills = [
  "React",
  "TypeScript",
  "Next.js",
  "Node.js",
  "UI Engineering",
  "Animation",
  "CSS",
  "APIs",
  "Design Systems",
  "Performance",
];

const softSkills = [
  "Autonomia",
  "Curiosidade",
  "Pensamento visual",
  "Comunicacao",
  "Ritmo de entrega",
  "Cuidado com detalhes",
];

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

function useCursor() {
  const [cursor, setCursor] = useState({
    x: -100,
    y: -100,
    text: "",
    variant: "idle",
  });

  useEffect(() => {
    const move = (event) => {
      setCursor((current) => ({ ...current, x: event.clientX, y: event.clientY }));
    };

    const over = (event) => {
      const target = event.target.closest("[data-cursor-text], a, button");
      if (!target) return;
      setCursor((current) => ({
        ...current,
        text: target.dataset.cursorText || "OPEN",
        variant: target.dataset.cursorVariant || "hover",
      }));
    };

    const out = (event) => {
      const target = event.target.closest("[data-cursor-text], a, button");
      if (!target) return;
      setCursor((current) => ({ ...current, text: "", variant: "idle" }));
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
    };
  }, []);

  return cursor;
}

function Loader({ loaded }) {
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
        <strong className="loader-counter">100</strong>
      </div>
      <div className="loader-matrix mono">
        {Array.from({ length: 16 }, (_, index) => (
          <span key={index}>{index % 3 === 0 ? "01" : "10"}</span>
        ))}
      </div>
    </div>
  );
}

function Cursor({ cursor }) {
  return (
    <>
      <div
        className={`cursor-main cursor-${cursor.variant}`}
        style={{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }}
      >
        <span className="cursor-visual" />
      </div>
      <div
        className="cursor-data mono"
        style={{ transform: `translate(${cursor.x + 18}px, ${cursor.y + 18}px)` }}
      >
        {cursor.text}
      </div>
    </>
  );
}

function Chrome() {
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
        <button type="button" data-cursor-text="FR">FR</button>
        <span>/</span>
        <button type="button" className="active" data-cursor-text="EN">EN</button>
      </div>
      <div className="honors-badge mono" aria-hidden="true">
        <strong>W.</strong>
        <span>Honors</span>
      </div>
      <div className="live-feed mono" aria-hidden="true">
        <span />
        LIVE FEED
      </div>
      <div className="sys-diagnostic mono" aria-hidden="true">
        <span>1062eme enqueteur sur cette affaire</span>
        <span>SYS. DIAGNOSTIC</span>
        <strong>STABLE</strong>
      </div>
      <a className="immersive-badge" href="#lab" data-cursor-text="IMMERSIVE">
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
          <span className="mono">IMMERSIVE_MODE</span>
          <strong>3D VERSION</strong>
          <small className="mono">
            <span />
            AVAILABLE
          </small>
        </span>
      </a>
    </>
  );
}

function ScrollSnake() {
  const [metrics, setMetrics] = useState({ height: 1400, progress: 0 });

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const doc = document.documentElement;
      const body = document.body;
      const height = Math.max(
        doc.scrollHeight,
        body?.scrollHeight ?? 0,
        window.innerHeight,
      );
      const maxScroll = Math.max(1, height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      setMetrics((current) => {
        const heightChanged = Math.abs(current.height - height) > 2;
        const progressChanged = Math.abs(current.progress - progress) > 0.002;

        return heightChanged || progressChanged
          ? { height, progress }
          : current;
      });
    };

    const scheduleMeasure = () => {
      if (!frame) {
        frame = window.setTimeout(measure, 16);
      }
    };

    const resizeObserver =
      "ResizeObserver" in window ? new ResizeObserver(scheduleMeasure) : null;
    const delayedMeasures = [0, 250, 1000, 2000].map((delay) =>
      window.setTimeout(scheduleMeasure, delay),
    );

    scheduleMeasure();
    resizeObserver?.observe(document.body);
    const main = document.querySelector("main");
    if (main) {
      resizeObserver?.observe(main);
    }
    window.addEventListener("scroll", scheduleMeasure, { passive: true });
    window.addEventListener("resize", scheduleMeasure);

    return () => {
      if (frame) {
        window.clearTimeout(frame);
      }
      delayedMeasures.forEach((timer) => window.clearTimeout(timer));
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);
    };
  }, []);

  const height = Math.max(metrics.height, 1400);
  const snakePath = useMemo(() => {
    const points = [
      "M 50 0",
      `C 41 ${height * 0.08} 60 ${height * 0.15} 50 ${height * 0.23}`,
      `C 36 ${height * 0.34} 64 ${height * 0.42} 51 ${height * 0.52}`,
      `C 39 ${height * 0.62} 61 ${height * 0.7} 49 ${height * 0.79}`,
      `C 38 ${height * 0.88} 58 ${height * 0.94} 50 ${height}`,
    ];

    return points.join(" ");
  }, [height]);

  return (
    <div
      className="scroll-snake-wrap"
      style={{
        height: `${height}px`,
        "--snake-progress": metrics.progress,
      }}
      aria-hidden="true"
    >
      <svg
        className="scroll-snake-svg"
        viewBox={`0 0 100 ${height}`}
        preserveAspectRatio="none"
        focusable="false"
      >
        <path className="scroll-snake-base" d={snakePath} />
        <path
          className="scroll-snake-active"
          d={snakePath}
          pathLength="1"
          style={{ strokeDashoffset: 1 - metrics.progress }}
        />
      </svg>
    </div>
  );
}

function SectionHeader({ eyebrow, title, status }) {
  return (
    <header className="section-header">
      <div>
        <span className="section-eyebrow mono">{eyebrow}</span>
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
  const heroRef = React.useRef(null);

  const handleHeroMouseMove = (event) => {
    const hero = heroRef.current;
    if (!hero) return;

    document.body.classList.add("hero-probing");

    const rect = hero.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;

    hero.style.setProperty("--mouse-x", `${x}px`);
    hero.style.setProperty("--mouse-y", `${y}px`);
    hero.style.setProperty("--mouse-px", px.toFixed(4));
    hero.style.setProperty("--mouse-py", py.toFixed(4));

    const probe = hero.querySelector(".probe-coords");
    if (probe) {
      probe.textContent = `X: ${Math.round(x)} Y: ${Math.round(y)}`;
    }

    const title = hero.querySelector(".hero-title");
    if (title) {
      const titleRect = title.getBoundingClientRect();
      hero.style.setProperty("--title-mouse-x", `${event.clientX - titleRect.left}px`);
      hero.style.setProperty("--title-mouse-y", `${event.clientY - titleRect.top}px`);
    }

    const subtitle = hero.querySelector(".hero-subtitle");
    if (subtitle) {
      const subtitleRect = subtitle.getBoundingClientRect();
      hero.style.setProperty("--subtitle-mouse-x", `${event.clientX - subtitleRect.left}px`);
      hero.style.setProperty("--subtitle-mouse-y", `${event.clientY - subtitleRect.top}px`);
    }

    hero.querySelectorAll("[data-parallax-depth]").forEach((element) => {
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
        <span className="hero-label mono">Top Secret // Case #2026</span>
        <h1 className="hero-title">
          <span>LIO</span>
          <span>PORTFOLIO</span>
        </h1>
        <p className="hero-subtitle">
          Desenvolvedor <span>Fullstack</span>. Interfaces com <span>impacto</span>,
          sistemas com <span>estrutura</span> e experiencias digitais memoraveis.
        </p>
      </div>

      <div
        className="floating-card floating-location mono parallax-card"
        data-parallax-depth="34"
        data-parallax-rotate="5"
      >
        <HudCorners />
        <span>LAT: 48.8566 N</span>
        <strong>LON: 2.3522 E</strong>
        <strong>SECURE_GRID_99</strong>
      </div>

      <div
        className="floating-card floating-code mono parallax-card"
        data-parallax-depth="-42"
        data-parallax-rotate="7"
      >
        <HudCorners />
        <span>&gt;&gt; analyzing layout...</span>
        <span>&gt;&gt; copy pending</span>
        <span>&gt;&gt; base ready</span>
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

function Projects() {
  const [mode, setMode] = useState("slider");
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedProject = selectedIndex === null ? null : projects[selectedIndex];

  return (
    <section className="projects-section" id="projects">
      <SectionHeader eyebrow="SECTOR: WEB" title="Evidence Board" status="SCANNING: ACTIVE" />

      <div className="projects-controls-bar">
        <div className="view-mode-controls" role="group" aria-label="Modo de visualizacao">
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
        <p>
          A experiencia imersiva fica reservada para telas maiores. No mobile, o board
          mostra os dossies em modo direto.
        </p>
      </div>

      {mode === "slider" ? (
        <div className="project-strip-track" aria-label="Projetos em destaque">
          {projects.map((project, index) => (
            <button
              className="project-strip"
              type="button"
              key={project.id}
              onClick={() => setSelectedIndex(index)}
              data-cursor-text="OPEN_FILE"
            >
              <span className="strip-scan-line" />
              <span className="project-strip-inner">
                <HudCorners />
                <img className="strip-bg-img" src={project.image} alt="" />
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
          ))}
        </div>
      ) : (
        <div className="projects-list">
          {projects.map((project, index) => (
            <button
              className="project-list-item"
              type="button"
              key={project.id}
              onClick={() => setSelectedIndex(index)}
              data-cursor-text="DECRYPT"
            >
              <img className="list-item-bg-img" src={project.image} alt="" />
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
  const [lightbox, setLightbox] = useState(null);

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
  }, [project]);

  if (!project) return null;

  return (
    <div className="project-viewer" role="dialog" aria-modal="true" aria-label={project.title}>
      <img className="viewer-bg" src={project.image} alt="" />
      <div className="viewer-grid" aria-hidden="true" />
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
        <div className="viewer-kicker mono">TOP SECRET // DECRYPTED</div>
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
              ["DURATION", project.duration],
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
            <a className="project-link mono" href="#contact" onClick={onClose} data-cursor-text="CONTACT">
              REQUEST FULL CASE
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
      <p>{children}</p>
    </section>
  );
}

function About() {
  return (
    <section className="about-section" id="about">
      <SectionHeader eyebrow="CASE FILE: LIO-03" title="Subject Profile" status="STATUS: DRAFT" />

      <div className="profiler-container">
        <aside className="profiler-module identity-module">
          <HudCorners />
          <div className="scanner-frame">
            <div className="scanner-data-top mono">ISO_FACE_ID: 99.9%</div>
            <img
              src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=900&auto=format&fit=crop"
              alt="Placeholder visual do perfil"
            />
            <span className="scanner-line" />
            <div className="scanner-data-bottom mono">SUBJECT_LOCKED</div>
          </div>
          <h3>Lio</h3>
          <span className="profile-status mono">
            <span />
            REC_ACTIVE
          </span>
          <div className="id-data-grid">
            {profileFacts.map(([label, value]) => (
              <div key={label}>
                <span className="mono">{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </aside>

        <article className="profiler-module behavior-module">
          <HudCorners />
          <div className="module-title mono">
            <span>COMPETENCE_ANALYSIS_REPORT</span>
            <small>[READ_ONLY]</small>
          </div>
          <p className="profile-copy">
            Copy placeholder: aqui vai sua apresentacao com uma frase forte sobre
            <span className="evidence-highlight"> rigor tecnico </span>
            e
            <span className="evidence-highlight"> impacto visual </span>
            sem perder clareza.
          </p>
          <div className="timeline-grid">
            <Timeline title="// ACADEMIC_LOG" items={["Formacao 01", "Formacao 02"]} />
            <Timeline title="// FIELD_OPERATIONS" items={["Experiencia 01", "Experiencia 02"]} />
          </div>
        </article>

        <aside className="profiler-module capabilities-module">
          <HudCorners />
          <div className="module-title mono">
            <span>EQUIPMENT_INVENTORY</span>
            <small>DANGER: HIGH</small>
          </div>
          <div className="fingerprint-scanner" aria-hidden="true">
            <span />
          </div>
          <SkillGroup title="HARD SKILLS" skills={hardSkills} />
          <SkillGroup title="SOFT SKILLS" skills={softSkills} />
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
        <div className="timeline-item" key={item}>
          <span className="mono">0{index + 1}</span>
          <strong>{item}</strong>
          <small>Periodo / detalhe pendente</small>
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
  return (
    <section className="immersive-cta" id="lab">
      <div className="cta-shell">
        <HudCorners />
        <div className="cube-stage" aria-hidden="true">
          <div className="orbit-ring" />
          <div className="orbit-ring second" />
          <div className="cube">
            <span className="face front" />
            <span className="face back" />
            <span className="face left" />
            <span className="face right" />
            <span className="face top" />
            <span className="face bottom" />
          </div>
        </div>
        <div className="cta-copy">
          <span className="mono">IMMERSIVE_MODE</span>
          <h2>
            This portfolio can become <span>interactive</span>
          </h2>
          <p>
            Area placeholder para uma futura versao 3D, laboratorio interativo ou
            experiencia especial do portfolio.
          </p>
          <a className="icta-btn mono" href="#contact" data-cursor-text="INITIATE">
            <ScanLine size={16} />
            START PROTOCOL
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="bg-marquee mono" aria-hidden="true">
        INITIATE PROTOCOL // START TRANSMISSION // INITIATE PROTOCOL // START TRANSMISSION //
      </div>
      <div className="contact-terminal">
        <HudCorners />
        <span className="channel-status mono">
          <Shield size={14} />
          CHANNEL OPEN
        </span>
        <h2 className="contact-title">
          Bora construir
          <br />
          alguma coisa?
        </h2>
        <p>email@placeholder.com</p>
        <a className="contact-btn mono" href="mailto:email@placeholder.com" data-cursor-text="SEND_MAIL">
          <Mail size={18} />
          INITIATE CONTACT
        </a>
        <span className="secure-line mono">SECURE LINE ESTABLISHED</span>
      </div>
    </section>
  );
}

function App() {
  const [loaded, setLoaded] = useState(false);
  const cursor = useCursor();
  const year = useMemo(() => new Date().getFullYear(), []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoaded(true);
      document.body.classList.add("is-loaded");
    }, 1100);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <Loader loaded={loaded} />
      <Cursor cursor={cursor} />
      <Chrome />
      <ScrollSnake />
      <a className="skip-link" href="#projects">
        Pular para projetos
      </a>
      <section className="seo-content" aria-label="Resumo textual do portfolio">
        <h1>Lio Portfolio - Desenvolvedor Fullstack</h1>
        <p>
          Portfolio interativo com projetos, perfil tecnico, habilidades, experiencia
          e contato. Esta camada textual ajuda acessibilidade e SEO enquanto a
          interface visual permanece experimental.
        </p>
      </section>
      <nav className="side-nav mono" aria-label="Navegacao principal">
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
      <footer className="site-footer mono">© {year} LIO PORTFOLIO // BASE BUILD</footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
