import { useState, useEffect, useRef, useCallback } from "react";
import { createParticleField } from "./particleField";
import {
  Sun, Moon, Monitor, Menu, X, Mail, Phone, MapPin,
  ExternalLink, Code2, Briefcase, User, ChevronDown, Send,
  GraduationCap, Terminal, Globe, ArrowRight, Zap,
  Server, Sparkles, Brain, Cpu, BrainCircuit, Wrench, Database,
  UserCheck, ChartColumn, Award,
} from "lucide-react";

/* ─────────────────────────── ICONS ─────────────────────────── */

function GithubIcon({ size = 18, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon({ size = 18, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/* ─────────────────────────── DATA ─────────────────────────── */

const NAV_LINKS = [
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "skills", label: "Skills" },
  { id: "experiencia", label: "Experiencia" },
  { id: "educacion", label: "Educación" },
  { id: "proyectos", label: "Proyectos" },
  { id: "contacto", label: "Contacto" },
];

const SKILLS_DATA = [
  {
    category: "Frontend",
    icon: Globe,
    gradient: "from-blue-500 to-cyan-500",
    badge: "dark:bg-blue-500/10 bg-blue-50 dark:border-blue-500/20 border-blue-200 dark:text-blue-300 text-blue-600",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Redux", "Next.js", "Astro.js"],
  },
  {
    category: "Backend",
    icon: Server,
    gradient: "from-emerald-500 to-teal-500",
    badge: "dark:bg-emerald-500/10 bg-emerald-50 dark:border-emerald-500/20 border-emerald-200 dark:text-emerald-300 text-emerald-600",
    items: ["Node.js", "Express", "Python", "PHP", "Java", "Spring Boot", "ASP.NET", "Flask/FastAPI", "APIs REST"],
  },
  {
    category: "Bases de Datos",
    icon: Database,
    gradient: "from-orange-500 to-amber-500",
    badge: "dark:bg-orange-500/10 bg-orange-50 dark:border-orange-500/20 border-orange-200 dark:text-orange-300 text-orange-600",
    items: ["SQL", "MySQL", "PostgreSQL", "DuckDB", "MongoDB", "Neo4j", "Redis", "Cassandra"],
  },
  {
    category: "Análisis de Datos",
    icon: ChartColumn,
    gradient: "from-sky-500 to-indigo-500",
    badge: "dark:bg-sky-500/10 bg-sky-50 dark:border-sky-500/20 border-sky-200 dark:text-sky-300 text-sky-600",
    items: ["Pandas", "NumPy", "Estadística", "Power BI", "Tableau", "Plotly", "Streamlit", "Web scraping"],
  },
  {
    category: "Big Data",
    // Cpu representa mejor el procesamiento masivo de datos que Sparkles
    icon: Cpu,
    gradient: "from-indigo-500 to-blue-600",
    badge: "dark:bg-indigo-500/10 bg-indigo-50 dark:border-indigo-500/20 border-indigo-200 dark:text-indigo-300 text-indigo-600",
    items: ["Apache Spark", "Hadoop", "Hive", "Kafka", "Databricks", "ETL Pipelines"],
  },
  {
    category: "IA & Machine Learning",
    // BrainCircuit es un nivel más técnico y moderno que el Brain simple
    icon: BrainCircuit,
    gradient: "from-violet-500 to-purple-600",
    badge: "dark:bg-violet-500/10 bg-violet-50 dark:border-violet-500/20 border-violet-200 dark:text-violet-300 text-violet-600",
    items: ["Scikit-learn", "XGBoost", "TensorFlow", "Keras", "PyTorch", "Hugging Face", "LLMs (Claude, Gemini, GPT)", "NLP", "Computer Vision"],
  },
  {
    category: "Herramientas & Cloud",
    // Wrench (llave inglesa) transmite mejor el concepto de "utilidades/configuración" que Zap
    icon: Wrench,
    gradient: "from-cyan-500 to-sky-500",
    badge: "dark:bg-cyan-500/10 bg-cyan-50 dark:border-cyan-500/20 border-cyan-200 dark:text-cyan-300 text-cyan-600",
    items: ["Git", "GitHub Actions", "Docker", "Kubernetes", "AWS/Azure", "Jupyter", "Velneo (ERP)"],
  },
  {
    category: "Soft Skills",
    // UserCheck da una sensación de competencia y validación personal
    icon: UserCheck,
    gradient: "from-pink-500 to-rose-500",
    badge: "dark:bg-pink-500/10 bg-pink-50 dark:border-pink-500/20 border-pink-200 dark:text-pink-300 text-pink-600",
    items: ["Resolución de problemas", "Pensamiento crítico", "Ética en IA", "Adaptabilidad", "Comunicación técnica"],
  },
];

const PROJECTS = [
  {
    title: "Aeropuerto: SQL avanzado y app web",
    period: "Nov — Dic 2026",
    description:
      "Base de datos de operaciones aeroportuarias en MySQL 8, con una aplicación web que lanza las consultas en vivo contra ella.",
    highlights: [
      "21 tablas y más de 6 millones de filas, con 355.006 vuelos reales de EE. UU.",
      "Funciones ventana, CTE recursivas, triggers e índices medidos con EXPLAIN ANALYZE",
      "Hallazgo: cerca del 50 % de las salidas con retraso vienen de una llegada tardía previa del mismo avión",
    ],
    tags: ["MySQL", "SQL", "Python", "React", "TypeScript", "Node.js"],
    github: "https://github.com/carmonaa0116/aeropuerto-sql",
    demo: "https://aeropuerto-sql.vercel.app/",
    demoLabel: "Demo",
    note: "La demo online no ejecuta consultas en vivo.",
    accent: "from-orange-500 to-amber-500",
  },
  {
    title: "Vivienda y alquiler en España",
    period: "Nov 2026",
    description:
      "¿Dónde es más difícil comprar o alquilar? Dashboard de principio a fin con datos abiertos del INE, los ministerios de Transportes y Vivienda e Inside Airbnb.",
    highlights: [
      "Pipeline reproducible en Python y modelo en estrella en DuckDB (unas 420.000 filas)",
      "Indicador de asequibilidad para 306 municipios",
      "Dos modelos predictivos validados sin fuga de información, con SHAP",
    ],
    tags: ["Python", "SQL", "DuckDB", "XGBoost", "Streamlit", "Plotly"],
    github: "https://github.com/carmonaa0116/dashboard-vivienda-espana",
    accent: "from-sky-500 to-indigo-500",
  },
  {
    title: "Lead Generator Pro",
    period: "Mar 2026",
    description:
      "Herramienta de prospección para freelances y agencias: encuentra negocios que necesitan una web, los prioriza y redacta el primer mensaje con IA.",
    highlights: [
      "Scraper de Google Maps con Playwright y radar de nuevas sociedades vía datos abiertos del BORME",
      "Scoring explicable de 0 a 100 y mensajes con Gemini",
      "51 tests y lint en cada push con GitHub Actions",
    ],
    tags: ["Python", "Streamlit", "Playwright", "aiohttp", "Gemini API", "pytest"],
    github: "https://github.com/carmonaa0116/lead_generator",
    accent: "from-pink-500 to-rose-500",
  },
  {
    title: "IBEX 35 ETF Predictor",
    period: "Ene — Feb 2026",
    description:
      "Sistema de apoyo a la decisión que predice la dirección y el retorno semanal del ETF iShares IBEX 35 (EXS1.DE).",
    highlights: [
      "XGBoost con búsqueda bayesiana de hiperparámetros (Optuna) y validación TimeSeriesSplit",
      "Análisis de sentimiento con FinBERT y más de 80 indicadores técnicos y macro",
      "Gestión de riesgo con stop-loss dinámico basado en ATR",
    ],
    tags: ["Python", "XGBoost", "Optuna", "FinBERT", "NLP", "Finanzas"],
    github: "https://github.com/carmonaa0116/IBEX35_ETF_PREDICTOR",
    accent: "from-blue-500 to-cyan-500",
  },
  {
    title: "Generador de Ligas con Gemini",
    period: "Ene 2026",
    description:
      "Aplicación web que genera ligas deportivas y de videojuegos con IA a partir de nombres, descripciones o requisitos.",
    highlights: [
      "Formato de competición, calendario y reglas de puntuación en segundos",
      "Interfaz en Gradio con tema oscuro propio",
    ],
    tags: ["Python", "Gradio", "Gemini API"],
    github: "https://github.com/carmonaa0116/generador-ligas-gemini",
    accent: "from-emerald-500 to-teal-500",
  },
  {
    title: "BrochureAI",
    description:
      "Aplicación CLI con IA que genera folletos corporativos a partir de la web de una empresa.",
    highlights: [
      "Scraping híbrido con BeautifulSoup y Playwright para sitios estáticos y SPA",
      "Gemini 2.0 Flash para seleccionar y redactar el contenido",
      "Salida en HTML o Markdown en 6 idiomas, con caché y rate limiting",
    ],
    tags: ["Python", "BeautifulSoup", "Playwright", "Gemini API", "CLI"],
    github: "https://github.com/carmonaa0116/brochure-ai",
    accent: "from-violet-500 to-purple-600",
  },
];

const CERTIFICATIONS = [
  {
    title: "Procesamiento de datos con Java (IFCT079PO)",
    issuer: "Ipartek",
    date: "Dic 2025",
    detail: "ID de credencial: F241054AA",
  },
  {
    title: "Git",
    issuer: "OpenWebinars",
    date: "Dic 2024",
    detail: "7 horas de formación práctica: repositorios locales y remotos y resolución de conflictos.",
    url: "https://openwebinars.net/academia/aprende/git/",
  },
];

/* ─────────────────────────── HOOKS ─────────────────────────── */

function useTheme() {
  const getInitial = () => {
    try { const s = localStorage.getItem("acr-theme"); if (s) return s; } catch { }
    return "system";
  };
  const [mode, setMode] = useState(getInitial);

  const applyTheme = useCallback((m) => {
    const root = document.documentElement;
    const isDark =
      m === "dark" ? true :
        m === "light" ? false :
          window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.classList.toggle("dark", isDark);
  }, []);

  useEffect(() => {
    applyTheme(mode);
    try { localStorage.setItem("acr-theme", mode); } catch { }
  }, [mode, applyTheme]);

  useEffect(() => {
    if (mode !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const h = () => applyTheme("system");
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, [mode, applyTheme]);

  const cycle = () => setMode(m => m === "light" ? "dark" : m === "dark" ? "system" : "light");
  return { mode, cycle };
}

function useTypewriter(words, speed = 75, pause = 2200) {
  const [display, setDisplay] = useState("");
  const state = useRef({ wordIdx: 0, charIdx: 0, deleting: false });

  useEffect(() => {
    const tick = () => {
      const { wordIdx, charIdx, deleting } = state.current;
      const word = words[wordIdx];
      if (!deleting && charIdx < word.length) {
        state.current.charIdx++;
        setDisplay(word.slice(0, state.current.charIdx));
        return speed;
      }
      if (!deleting && charIdx === word.length) {
        state.current.deleting = true;
        return pause;
      }
      if (deleting && charIdx > 0) {
        state.current.charIdx--;
        setDisplay(word.slice(0, state.current.charIdx));
        return speed / 2;
      }
      state.current.deleting = false;
      state.current.wordIdx = (wordIdx + 1) % words.length;
      return 300;
    };
    let t = setTimeout(function loop() { const d = tick(); t = setTimeout(loop, d); }, speed);
    return () => clearTimeout(t);
  }, [words, speed, pause]);

  return display;
}

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* ─────────────────────── SUB-COMPONENTS ─────────────────────── */

function ThemeToggle({ mode, cycle }) {
  const Icon = mode === "light" ? Sun : mode === "dark" ? Moon : Monitor;
  const label = mode === "light" ? "Modo claro" : mode === "dark" ? "Modo oscuro" : "Modo sistema";
  return (
    <button
      onClick={cycle}
      title={label}
      className="w-9 h-9 flex items-center justify-center rounded-lg
        dark:bg-slate-800 bg-slate-100
        dark:hover:bg-slate-700 hover:bg-slate-200
        dark:text-slate-300 text-slate-600
        transition-all duration-200 hover:scale-110"
    >
      <Icon size={17} />
    </button>
  );
}

function Navbar({ active, mode, cycle }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const h = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <>
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300
        ${scrolled
          ? "dark:bg-slate-900/90 bg-white/90 backdrop-blur-xl shadow-sm dark:shadow-slate-950/50"
          : "bg-transparent"}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          {/* Logo */}
          <span className="text-lg font-bold tracking-tight dark:text-white text-slate-900 select-none">
            <span className="font-mono text-blue-500">&lt;</span>
            AC
            <span className="font-mono text-blue-500">/&gt;</span>
          </span>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ id, label }) => (
              <button key={id} onClick={() => go(id)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200
                  ${active === id
                    ? "dark:bg-blue-500/15 bg-blue-50 text-blue-500"
                    : "dark:text-slate-400 text-slate-600 dark:hover:text-white hover:text-slate-900 dark:hover:bg-slate-800 hover:bg-slate-100"}`}>
                {label}
              </button>
            ))}
            <div className="ml-2"><ThemeToggle mode={mode} cycle={cycle} /></div>
          </div>

          {/* Mobile */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle mode={mode} cycle={cycle} />
            <button onClick={() => setOpen(o => !o)}
              className="w-9 h-9 flex items-center justify-center rounded-lg dark:bg-slate-800 bg-slate-100 dark:text-slate-300 text-slate-700 transition-colors">
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu — outside nav so it overlays correctly */}
      {open && (
        <div className="fixed inset-x-0 top-[65px] z-40 md:hidden dark:bg-slate-900/98 bg-white/98 backdrop-blur-xl border-b dark:border-slate-800 border-slate-100 px-4 py-3 flex flex-col gap-1 shadow-xl">
          {NAV_LINKS.map(({ id, label }) => (
            <button key={id} onClick={() => go(id)}
              className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-all
                ${active === id
                  ? "dark:bg-blue-500/15 bg-blue-50 text-blue-500"
                  : "dark:text-slate-300 text-slate-700 dark:hover:bg-slate-800 hover:bg-slate-50"}`}>
              {label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

function FadeIn({ children, delay = 0, className = "", from = "bottom" }) {
  const [ref, inView] = useInView();
  const base = from === "bottom" ? "translate-y-8" : from === "left" ? "-translate-x-8" : "translate-x-8";
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0 translate-x-0" : `opacity-0 ${base}`} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SectionTitle({ label, title, subtitle }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={`mb-8 md:mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
      {label && (
        <span className="inline-block mb-3 text-xs font-semibold tracking-widest uppercase dark:text-blue-400 text-blue-500 font-mono">{label}</span>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold dark:text-white text-slate-900 leading-tight">{title}</h2>
      {subtitle && <p className="mt-2 dark:text-slate-400 text-slate-500 text-base sm:text-lg">{subtitle}</p>}
      <div className="mt-5 h-0.5 w-12 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full" />
    </div>
  );
}

/* ───────────────────────── SECTIONS ───────────────────────── */

const STORY = [
  {
    title: "Vivienda y alquiler en España",
    text: "¿Dónde es más difícil comprar o alquilar? Un indicador de asequibilidad para 306 municipios, construido con datos abiertos del INE, los ministerios y Inside Airbnb.",
    tags: ["Python", "DuckDB", "XGBoost", "Streamlit"],
  },
  {
    title: "Aeropuerto: SQL avanzado",
    text: "355.006 vuelos reales de EE. UU. en una base de datos MySQL de 21 tablas y más de 6 millones de filas, con una aplicación web para explorarla.",
    tags: ["MySQL", "SQL", "React", "Node.js"],
    demo: "https://aeropuerto-sql.vercel.app/",
  },
];

const scrollToId = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function StoryCaption({ item }) {
  return (
    <div className="md:w-[36%] shrink-0 text-left">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold dark:text-white text-slate-900 leading-tight mb-2 sm:mb-3">{item.title}</h2>
      <p className="dark:text-slate-400 text-slate-600 text-sm sm:text-base leading-relaxed mb-3 sm:mb-4 max-w-prose">{item.text}</p>
      <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-5">
        {item.tags.map(tag => (
          <span key={tag} className="px-2.5 py-1 rounded-lg text-xs font-medium dark:bg-slate-800/80 bg-white/80 border dark:border-slate-700 border-slate-200 dark:text-slate-300 text-slate-600">{tag}</span>
        ))}
      </div>
      <div className="flex flex-wrap gap-2.5">
        <button onClick={() => scrollToId("proyectos")}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-violet-600 shadow-lg shadow-blue-500/20 active:scale-[0.97] transition-transform">
          Ver el proyecto
          <ArrowRight size={15} />
        </button>
        {item.demo && (
          <a href={item.demo} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold dark:bg-slate-800/80 bg-white/80 border dark:border-slate-700 border-slate-200 dark:text-slate-200 text-slate-800 active:scale-[0.97] transition-transform">
            <ExternalLink size={15} />
            Abrir demo
          </a>
        )}
      </div>
    </div>
  );
}

function Hero() {
  const roles = [
    "Desarrollador Web Full Stack",
    "Especialista en IA & Big Data",
    "Analista de Datos en formación",
  ];
  const typed = useTypewriter(roles);
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const canvasRef = useRef(null);
  const slots = useRef([]);
  const layers = useRef([]);
  const [stage, setStage] = useState(0);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const section = sectionRef.current, sticky = stickyRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const getSlots = () => {
      const base = sticky.getBoundingClientRect();
      return slots.current.map(el => {
        const r = el.getBoundingClientRect();
        return { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height };
      });
    };

    let field = null;
    try {
      field = createParticleField(canvasRef.current, { container: sticky, section, getSlots, reduced });
    } catch {
      field = null;
    }

    let raf = 0, current = -1;
    const update = () => {
      raf = 0;
      if (!field) setFallback(true);
      const r = section.getBoundingClientRect();
      const total = r.height - sticky.offsetHeight;
      const s = (total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0) * 2;
      field?.setProgress(s);
      layers.current.forEach((el, k) => {
        const o = reduced ? (Math.round(s) === k ? 1 : 0) : Math.max(0, Math.min(1, 1 - Math.abs(s - k) * 2.4));
        el.style.opacity = o;
        el.style.transform = reduced ? "none" : `translateY(${(k - s) * 28}px)`;
      });
      const idx = Math.round(s);
      if (idx !== current) { current = idx; setStage(idx); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    raf = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      field?.destroy();
    };
  }, []);

  return (
    <section id="hero" ref={sectionRef} className="relative h-[270vh] md:h-[300vh]">
      <div ref={stickyRef} className="sticky top-0 h-svh overflow-hidden dark:bg-slate-950 bg-slate-50">
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full touch-pan-y" />

        {/* Etapa 1: el nombre */}
        <div ref={el => { layers.current[0] = el; }} inert={stage !== 0}
          className="absolute inset-0 flex flex-col items-center px-4 sm:px-6 pt-20 sm:pt-24 pb-5 sm:pb-8">
          <div ref={el => { slots.current[0] = el; }} className="relative flex-1 min-h-[140px] w-full max-w-6xl flex items-center justify-center">
            <h1 className={fallback
              ? "text-5xl sm:text-7xl font-bold dark:text-white text-slate-900 tracking-tight text-center"
              : "sr-only"}>
              Alejandro Carmona
            </h1>
          </div>

          <div className="w-full max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 pl-1 pr-3 py-1 rounded-full
              dark:bg-slate-800/80 bg-white/80 backdrop-blur
              dark:border-slate-700 border-slate-200 border
              dark:text-slate-400 text-slate-500 text-xs sm:text-sm mb-4 sm:mb-5 shadow-sm">
              <img className="w-6 h-6 rounded-full object-cover" src="/1749914181090.jpg" alt="" />
              <MapPin size={12} />
              <span>Albacete, España</span>
            </div>

            <div className="h-7 sm:h-8 flex items-center justify-center mb-3 sm:mb-5">
              <span className="font-mono text-sm sm:text-lg md:text-xl dark:text-slate-300 text-slate-600">
                {typed}
                <span className="ml-0.5 inline-block w-0.5 h-4 sm:h-5 bg-blue-500 align-middle motion-safe:animate-pulse" />
              </span>
            </div>

            <p className="max-w-xl mx-auto dark:text-slate-400 text-slate-600 text-sm sm:text-lg leading-relaxed mb-5 sm:mb-8">
              Construyo aplicaciones Full Stack y proyectos de datos de principio a fin, desde la base de datos hasta la interfaz.
            </p>

            <div className="flex items-center justify-center gap-2.5 sm:gap-4">
              <button onClick={() => scrollToId("proyectos")}
                className="group inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 rounded-xl font-semibold text-white
                  bg-gradient-to-r from-blue-500 to-violet-600 shadow-lg shadow-blue-500/25
                  active:scale-[0.97] transition-transform text-sm">
                Ver proyectos
                <ArrowRight size={16} className="motion-safe:group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              <button onClick={() => scrollToId("contacto")}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 rounded-xl font-semibold text-sm
                  dark:bg-slate-800/80 bg-white/80 backdrop-blur
                  dark:border-slate-700 border-slate-200 border dark:text-slate-200 text-slate-800
                  active:scale-[0.97] transition-transform shadow-sm">
                <Mail size={16} />
                Contactar
              </button>
              {[
                { Icon: GithubIcon, href: "https://github.com/carmonaa0116", label: "GitHub" },
                { Icon: LinkedinIcon, href: "https://www.linkedin.com/in/alejandro-carmona-rodero-03b204321/", label: "LinkedIn" },
              ].map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}
                  className="hidden sm:flex w-11 h-11 items-center justify-center rounded-xl
                    dark:bg-slate-800 bg-white dark:border-slate-700 border-slate-200 border
                    dark:text-slate-400 text-slate-600 dark:hover:text-white hover:text-blue-500 hover:border-blue-500 transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>

            <div className="mt-5 sm:mt-8 flex flex-col items-center gap-1 dark:text-slate-500 text-slate-400 text-xs">
              <span>Desliza</span>
              <ChevronDown size={18} className="motion-safe:animate-bounce" />
            </div>
          </div>
        </div>

        {/* Etapas 2 y 3: proyectos de datos */}
        {STORY.map((item, k) => (
          <div key={item.title} ref={el => { layers.current[k + 1] = el; }} inert={stage !== k + 1}
            className="absolute inset-0 opacity-0 px-5 sm:px-8 pt-20 sm:pt-24 pb-6 sm:pb-10">
            <div className={`h-full max-w-6xl mx-auto flex flex-col ${k === 0 ? "md:flex-row-reverse" : "md:flex-row"} md:items-center gap-4 md:gap-12`}>
              <div ref={el => { slots.current[k + 1] = el; }} className="flex-1 min-h-0 w-full md:h-[80%]" />
              <StoryCaption item={item} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre-mi" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionTitle label="// sobre mí" title="Quién soy" subtitle="Desarrollador web especializado en IA y Big Data" />
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-16 items-start">
          <FadeIn from="left" className="lg:col-span-3 space-y-5 dark:text-slate-300 text-slate-700 text-base sm:text-[1.05rem] leading-relaxed">
            <p>
              Soy un desarrollador web con mentalidad de ingeniero y alma de creador. Me especializo en construir aplicaciones Full Stack que no solo funcionan bien, sino que se sienten bien al usarlas.
            </p>
            <p>
              Mi stack abarca desde interfaces React modernas hasta backends robustos, bases de datos optimizadas y pipelines de Machine Learning. Cada proyecto es una oportunidad de combinar precisión técnica con diseño pensado en las personas.
            </p>
            <p>
              Tras titularme en Desarrollo de Aplicaciones Web y completar el curso de especialización en IA y Big Data, ahora curso Análisis de Datos en Ironhack para convertir datos en decisiones.
            </p>
            <div className="flex flex-wrap gap-2 sm:gap-3 pt-2">
              {["Full Stack", "IA & ML", "Análisis de Datos", "Open Source"].map(tag => (
                <span key={tag} className="px-3 py-1 rounded-full text-xs font-semibold
                  dark:bg-blue-500/10 bg-blue-50 dark:border-blue-500/20 border-blue-200 border
                  dark:text-blue-300 text-blue-600">{tag}</span>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={150} className="lg:col-span-2 grid grid-cols-2 gap-3">
            {[
              { icon: Code2, label: "Frontend", desc: "React, TypeScript, Next.js", grad: "from-blue-500 to-cyan-500" },
              { icon: Server, label: "Backend", desc: "Node.js, Python, PHP, Java", grad: "from-emerald-500 to-teal-500" },
              { icon: Database, label: "Bases de datos", desc: "MySQL · DuckDB · MongoDB", grad: "from-orange-500 to-amber-500" },
              { icon: Brain, label: "IA & Datos", desc: "XGBoost, Pandas, LLMs", grad: "from-violet-500 to-purple-600" },
            ].map(({ icon: Icon, label, desc, grad }) => (
              <div key={label}
                className="p-4 rounded-2xl dark:bg-slate-900/60 bg-white border dark:border-slate-800 border-slate-200
                  hover:border-blue-500/50 hover:-translate-y-1 transition-all duration-300
                  hover:shadow-xl dark:hover:shadow-slate-950/50">
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center mb-3 shadow-lg`}>
                  <Icon size={17} className="text-white" />
                </div>
                <p className="font-semibold dark:text-white text-slate-900 text-sm">{label}</p>
                <p className="text-xs dark:text-slate-500 text-slate-500 mt-0.5 leading-relaxed">{desc}</p>
              </div>
            ))}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 dark:bg-slate-900/40 bg-slate-100/60">
      <div className="max-w-6xl mx-auto">
        <SectionTitle label="// skills" title="Stack técnico" subtitle="Tecnologías y herramientas que uso en el día a día" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {SKILLS_DATA.map(({ category, icon: Icon, gradient, badge, items }, i) => (
            <FadeIn key={category} delay={i * 70}>
              <div className="h-full p-5 sm:p-6 rounded-2xl dark:bg-slate-900/70 bg-white border dark:border-slate-800 border-slate-200
                hover:border-blue-500/40 hover:-translate-y-1 transition-all duration-300
                hover:shadow-xl dark:hover:shadow-slate-950/50">
                <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon size={19} className="text-white" />
                </div>
                <h3 className="font-bold dark:text-white text-slate-900 mb-3 sm:mb-4 text-sm sm:text-base">{category}</h3>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {items.map(item => (
                    <span key={item} className={`px-2.5 sm:px-3 py-1 rounded-full text-xs font-medium border ${badge}`}>{item}</span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experiencia" className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionTitle label="// experiencia" title="Trayectoria profesional" />
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-5 top-0 bottom-0 w-px dark:bg-slate-800 bg-slate-200" />

          <FadeIn>
            <div className="relative pl-12 sm:pl-14">
              {/* Dot */}
              <div className="absolute left-[14px] top-8 w-3 h-3 rounded-full bg-gradient-to-br from-blue-500 to-violet-500
                border-2 dark:border-slate-950 border-white shadow-lg shadow-blue-500/30" />

              <div className="p-5 sm:p-7 rounded-2xl dark:bg-slate-900/70 bg-white border dark:border-slate-800 border-slate-200
                hover:border-blue-500/40 transition-all duration-300 hover:shadow-xl dark:hover:shadow-slate-950/50">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                      <Briefcase size={18} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold dark:text-white text-slate-900 leading-tight text-sm sm:text-base">Desarrollo de Software (ERP) · Prácticas</h3>
                      <p className="dark:text-blue-400 text-blue-500 font-semibold text-sm mt-0.5">Nunsys S.L. · Albacete · Presencial</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs dark:text-slate-500 text-slate-400 dark:bg-slate-800 bg-slate-100 px-3 py-1.5 rounded-lg whitespace-nowrap self-start flex-shrink-0">
                    Mar 2025 — Jun 2025
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {[
                    "Desarrollo y adaptación de módulos del ERP Velneo, con arquitectura MVC, bases de datos relacionales y APIs",
                    "Colaboración en desarrollo web y front end con metodologías ágiles y buenas prácticas de código",
                    "Mantenimiento y optimización de soluciones ERP con énfasis en usabilidad y rendimiento",
                    "Diseño y mejora de interfaces de usuario centradas en UX y accesibilidad",
                    "Administración y estructuración de bases de datos para garantizar integridad y eficiencia",
                    "Implementación de lógica de negocio para responder a necesidades operativas y estratégicas",
                  ].map(item => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm dark:text-slate-400 text-slate-600">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Education() {
  const items = [
    {
      title: "Análisis de Datos",
      institution: "Ironhack Spain",
      period: "Sep 2026 — Feb 2027",
      desc: "Python y pandas, SQL, APIs y web scraping, estadística inferencial, visualización con Tableau y Power BI y fundamentos de Machine Learning con scikit-learn.",
      tags: ["Python", "SQL", "Tableau", "Power BI"],
      gradient: "from-sky-500 to-indigo-600",
      active: true,
    },
    {
      title: "Curso de Especialización en IA y Big Data",
      institution: "C.I.F.P. Virgen de Gracia, Puertollano",
      period: "Oct 2025 — Jun 2026",
      desc: "Pipelines con Hadoop y Spark, MongoDB y Neo4j, algoritmos de Machine Learning con Python y PyTorch, integración de LLMs con fine-tuning (LoRA/PEFT) y demos con Gradio.",
      tags: ["Spark", "Hadoop", "PyTorch", "Docker"],
      gradient: "from-violet-500 to-pink-600",
      active: false,
    },
    {
      title: "Técnico Superior en Desarrollo de Aplicaciones Web (DAW)",
      institution: "IES Leonardo Da Vinci, Albacete",
      period: "Sep 2023 — Jun 2025",
      desc: "Interfaces responsivas con HTML, CSS y JavaScript, programación en servidor con PHP, Java y ASP.NET, bases de datos MySQL, modelo MVC y control de versiones con Git.",
      tags: ["JavaScript", "PHP", "Java", "MySQL"],
      gradient: "from-blue-500 to-violet-600",
      active: false,
    },
  ];

  return (
    <section id="educacion" className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 dark:bg-slate-900/40 bg-slate-100/60">
      <div className="max-w-6xl mx-auto">
        <SectionTitle label="// educación" title="Formación académica" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          {items.map((item, i) => (
            <FadeIn key={item.title} delay={i * 150}>
              <div className={`h-full p-6 sm:p-7 rounded-2xl dark:bg-slate-900/70 bg-white border transition-all duration-300
                hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-slate-950/50
                ${item.active ? "dark:border-violet-500/40 border-violet-300/60" : "dark:border-slate-800 border-slate-200"}`}>
                <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-4 sm:mb-5 shadow-lg`}>
                  <GraduationCap size={21} className="text-white" />
                </div>
                {item.active && (
                  <div className="flex items-center gap-1.5 mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                    <span className="text-xs font-semibold dark:text-violet-400 text-violet-500 tracking-wide uppercase">En curso</span>
                  </div>
                )}
                <h3 className="font-bold text-base sm:text-lg dark:text-white text-slate-900 mb-1 leading-snug">{item.title}</h3>
                <p className="text-sm font-semibold dark:text-blue-400 text-blue-500 mb-1">{item.institution}</p>
                <p className="font-mono text-xs dark:text-slate-500 text-slate-400 mb-3 sm:mb-4">{item.period}</p>
                <p className="text-sm dark:text-slate-400 text-slate-600 leading-relaxed">{item.desc}</p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {item.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 rounded-full text-xs font-medium
                      dark:bg-slate-800 bg-slate-100 dark:text-slate-300 text-slate-600">{tag}</span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <h3 className="mt-12 mb-5 text-lg sm:text-xl font-bold dark:text-white text-slate-900">Certificaciones</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {CERTIFICATIONS.map((c, i) => (
            <FadeIn key={c.title} delay={i * 100}>
              <div className="h-full flex items-start gap-4 p-5 rounded-2xl dark:bg-slate-900/70 bg-white border dark:border-slate-800 border-slate-200">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Award size={18} className="text-white" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-sm sm:text-base dark:text-white text-slate-900 leading-snug">{c.title}</h4>
                  <p className="text-sm font-semibold dark:text-blue-400 text-blue-500 mt-0.5">
                    {c.issuer} <span className="font-mono text-xs font-normal dark:text-slate-500 text-slate-400">· {c.date}</span>
                  </p>
                  <p className="text-xs dark:text-slate-400 text-slate-600 mt-1.5 leading-relaxed">{c.detail}</p>
                  {c.url && (
                    <a href={c.url} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-2 text-xs font-semibold dark:text-slate-300 text-slate-600 hover:text-blue-500">
                      Ver curso <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="proyectos" className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionTitle label="// proyectos" title="Lo que he construido" subtitle="Proyectos personales, open source y experimentos" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {PROJECTS.map((p, i) => (
            <FadeIn key={p.title} delay={i * 100}>
              <div className="group h-full flex flex-col p-5 sm:p-6 rounded-2xl
                dark:bg-slate-900/70 bg-white
                border dark:border-slate-800 border-slate-200
                hover:border-blue-500/40 hover:-translate-y-2
                transition-all duration-300 hover:shadow-2xl dark:hover:shadow-slate-950/50">
                <div className="flex items-start justify-between mb-4 sm:mb-5">
                  <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br ${p.accent} flex items-center justify-center shadow-lg`}>
                    <Terminal size={18} className="text-white" />
                  </div>
                  {p.period && (
                    <span className="font-mono text-xs dark:text-slate-500 text-slate-400">{p.period}</span>
                  )}
                </div>

                <h3 className="font-bold text-base sm:text-lg dark:text-white text-slate-900 mb-2 sm:mb-3
                  group-hover:text-blue-500 transition-colors duration-200 leading-snug">
                  {p.title}
                </h3>
                <p className="text-xs sm:text-sm dark:text-slate-400 text-slate-600 leading-relaxed mb-3">
                  {p.description}
                </p>
                <ul className="space-y-1.5 mb-4 sm:mb-5 flex-grow">
                  {p.highlights.map(h => (
                    <li key={h} className="flex items-start gap-2 text-xs dark:text-slate-400 text-slate-600 leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mb-4 sm:mb-5">
                  {p.tags.map(tag => (
                    <span key={tag} className="px-2 sm:px-2.5 py-1 rounded-full text-xs font-medium
                      dark:bg-slate-800 bg-slate-100 dark:text-slate-300 text-slate-600">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  {[
                    { href: p.github, label: "GitHub", Icon: GithubIcon },
                    { href: p.demo, label: p.demoLabel, Icon: ExternalLink },
                  ].filter(l => l.href).map(({ href, label, Icon }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold
                        dark:bg-slate-800 bg-slate-100
                        dark:hover:bg-blue-500 hover:bg-blue-500
                        dark:text-slate-300 text-slate-600 hover:text-white
                        transition-all duration-300">
                      <Icon size={15} />
                      {label}
                    </a>
                  ))}
                </div>
                {p.note && <p className="mt-2 text-center text-xs dark:text-slate-500 text-slate-400">{p.note}</p>}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSent(true);
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setSent(false), 4000);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm
    dark:bg-slate-900 bg-slate-50
    border dark:border-slate-700 border-slate-200
    dark:text-slate-200 text-slate-800
    placeholder:dark:text-slate-600 placeholder:text-slate-400
    focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500
    transition-all duration-200`;

  return (
    <section id="contacto" className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 dark:bg-slate-900/40 bg-slate-100/60">
      <div className="max-w-6xl mx-auto">
        <SectionTitle label="// contacto" title="Hablemos" subtitle="Abierto a nuevas oportunidades, colaboraciones y proyectos" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Info */}
          <FadeIn from="left" className="space-y-6 sm:space-y-7">
            <p className="dark:text-slate-400 text-slate-600 text-base sm:text-lg leading-relaxed">
              Si tienes un proyecto en mente, una duda técnica o simplemente quieres conectar, escríbeme. Respondo siempre.
            </p>

            <div className="space-y-3 sm:space-y-4">
              {[
                { Icon: Mail, label: "Email", value: "alejandrocarmonarodero@gmail.com", href: "mailto:alejandrocarmonarodero@gmail.com" },
              ].map(({ Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl dark:bg-slate-800 bg-white border dark:border-slate-700 border-slate-200 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-blue-500" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs dark:text-slate-500 text-slate-500 mb-0.5">{label}</p>
                    {href
                      ? <a href={href} className="dark:text-slate-200 text-slate-800 font-medium hover:text-blue-500 transition-colors text-sm truncate block">{value}</a>
                      : <p className="dark:text-slate-200 text-slate-800 font-medium text-sm">{value}</p>
                    }
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 pt-1">
              <a href="https://www.linkedin.com/in/alejandro-carmona-rodero-03b204321/" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold
                  dark:bg-slate-800 bg-white border dark:border-slate-700 border-slate-200
                  dark:text-slate-300 text-slate-700 hover:border-blue-500 hover:text-blue-500
                  transition-all duration-200">
                <LinkedinIcon size={16} />LinkedIn
              </a>
              <a href="https://github.com/carmonaa0116" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold
                  dark:bg-slate-800 bg-white border dark:border-slate-700 border-slate-200
                  dark:text-slate-300 text-slate-700 hover:border-blue-500 hover:text-blue-500
                  transition-all duration-200">
                <GithubIcon size={16} />GitHub
              </a>
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn delay={200}>
            <div className="p-5 sm:p-7 rounded-2xl dark:bg-slate-900/70 bg-white border dark:border-slate-800 border-slate-200 shadow-sm">
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium dark:text-slate-300 text-slate-700 mb-1.5">Nombre</label>
                    <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="Tu nombre" className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium dark:text-slate-300 text-slate-700 mb-1.5">Email</label>
                    <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      placeholder="tu@email.com" className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium dark:text-slate-300 text-slate-700 mb-1.5">Mensaje</label>
                  <textarea rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Cuéntame sobre tu proyecto o consulta..." className={`${inputClass} resize-none`} />
                </div>
                <button onClick={handleSubmit}
                  className="w-full flex items-center justify-center gap-2 py-3 sm:py-3.5 rounded-xl font-semibold text-sm text-white
                    bg-gradient-to-r from-blue-500 to-violet-600
                    hover:shadow-lg hover:shadow-blue-500/25 hover:scale-[1.02]
                    transition-all duration-300">
                  {sent ? <><Sparkles size={16} /> Mensaje enviado</> : <><Send size={16} /> Enviar mensaje</>}
                </button>
                {sent && (
                  <p className="text-center text-xs dark:text-slate-500 text-slate-500 pt-1">
                    Formulario visual. Contacta directamente por email o LinkedIn para respuesta real.
                  </p>
                )}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t dark:border-slate-800 border-slate-200">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-sm font-bold dark:text-slate-500 text-slate-400">
          <span className="font-mono text-blue-500/60">&lt;</span>
          AC
          <span className="font-mono text-blue-500/60">/&gt;</span>
        </span>
        <p className="text-xs dark:text-slate-600 text-slate-400 text-center">
          Alejandro Carmona Rodero &mdash; {new Date().getFullYear()}
        </p>
        <div className="flex gap-3">
          {[
            { Icon: GithubIcon, href: "https://github.com/carmonaa0116" },
            { Icon: LinkedinIcon, href: "https://www.linkedin.com/in/alejandro-carmona-rodero-03b204321/" },
            { Icon: Mail, href: "mailto:alejandrocarmonarodero@gmail.com" },
          ].map(({ Icon, href }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer"
              className="dark:text-slate-600 text-slate-400 dark:hover:text-slate-300 hover:text-slate-700 transition-colors p-1">
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ──────────────────────────── APP ──────────────────────────── */

export default function App() {
  const { mode, cycle } = useTheme();
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const ids = ["hero", ...NAV_LINKS.map(n => n.id)];
    const obs = ids.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      const o = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setActive(id); },
        { rootMargin: "-45% 0px -50% 0px" }
      );
      o.observe(el);
      return o;
    });
    return () => obs.forEach(o => o?.disconnect());
  }, []);

  return (
    <>
      <style>{`
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
  html { scroll-behavior: smooth; }
  body { font-family: 'Space Grotesk', system-ui, sans-serif; overflow-x: hidden; }
  .font-mono, code, pre { font-family: 'JetBrains Mono', ui-monospace, monospace !important; }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #3b82f6; border-radius: 9999px; }
`}</style>
      <div className="dark:bg-slate-950 bg-slate-50 min-h-screen dark:text-white text-slate-900 transition-colors duration-300 overflow-x-clip">
        <Navbar active={active} mode={mode} cycle={cycle} />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Education />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}