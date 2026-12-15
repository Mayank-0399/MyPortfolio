import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  Code2,
  Cpu,
  Database,
  Github,
  Layers,
  LayoutGrid,
  Server,
  Sparkles,
  TerminalSquare
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { getProjectMeta } from "../data/projectMeta.js";
import Projects3DStage from "./Projects3DStage.jsx";

const CATEGORIES = ["All", "Full-Stack", "Systems", "AI & Quant"];
const PROJECT_ICONS = {
  network: Code2,
  voxel: TerminalSquare,
  wave: Cpu,
  vault: Server,
  orbit: Database,
  neural: Sparkles
};

function ProjectBlueprintPreview({ project, meta, index, hasLiveApp, isActive, onInspect }) {
  return (
    <div className="relative aspect-[16/8] overflow-hidden border-b border-zinc-900 bg-zinc-950 p-4 text-white">
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-40" />
      <div
        className="pointer-events-none absolute -right-10 -top-10 size-44 rounded-full opacity-35 blur-2xl transition-opacity duration-500 group-hover:opacity-60"
        style={{ background: meta.accent }}
      />
      <div
        className="pointer-events-none absolute -bottom-12 -left-10 size-36 rounded-full opacity-20 blur-2xl"
        style={{ background: meta.secondary }}
      />

      {/* Bespoke colored SVG schematic per archetype */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-90">
        {meta.archetype === "network" && (
          <svg viewBox="0 0 240 120" className="h-full w-full p-4">
            <line x1="56" y1="60" x2="120" y2="30" stroke={meta.accent} strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="120" y1="30" x2="184" y2="60" stroke={meta.secondary} strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="56" y1="60" x2="120" y2="90" stroke={meta.secondary} strokeOpacity="0.55" strokeWidth="1.5" />
            <line x1="120" y1="90" x2="184" y2="60" stroke={meta.accent} strokeOpacity="0.55" strokeWidth="1.5" />
            <line x1="56" y1="60" x2="184" y2="60" stroke={meta.accent} strokeOpacity="0.3" strokeWidth="1" />
            {[
              [56, 60, meta.accent],
              [120, 30, meta.secondary],
              [184, 60, meta.accent],
              [120, 90, meta.secondary]
            ].map(([cx, cy, color], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r="10" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.3" />
                <circle cx={cx} cy={cy} r="3.5" fill={color} />
              </g>
            ))}
          </svg>
        )}

        {meta.archetype === "voxel" && (
          <svg viewBox="0 0 240 120" className="h-full w-full p-5">
            {Array.from({ length: 12 }).map((_, idx) => {
              const col = idx % 4;
              const row = Math.floor(idx / 4);
              const x = 58 + col * 32;
              const y = 20 + row * 28;
              const active = (idx + index) % 3 === 0;
              return (
                <rect
                  key={idx}
                  x={x}
                  y={y}
                  width="24"
                  height="20"
                  rx="4"
                  fill={active ? meta.accent : "#18181b"}
                  fillOpacity={active ? 0.3 : 0.9}
                  stroke={active ? meta.accent : "#52525b"}
                  strokeWidth="1.3"
                />
              );
            })}
          </svg>
        )}

        {meta.archetype === "wave" && (
          <svg viewBox="0 0 240 120" className="h-full w-full p-4">
            <path d="M18 84 Q 58 28, 98 62 T 174 48 T 224 26" fill="none" stroke={meta.accent} strokeWidth="2.2" />
            <path d="M18 90 Q 64 58, 108 74 T 182 58 T 224 46" fill="none" stroke={meta.secondary} strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="5 4" />
            <path d="M18 78 Q 52 46, 94 52 T 168 68 T 224 38" fill="none" stroke="#ffffff" strokeOpacity="0.32" strokeWidth="1.1" />
          </svg>
        )}

        {meta.archetype === "vault" && (
          <svg viewBox="0 0 240 120" className="h-full w-full p-3">
            <circle cx="120" cy="60" r="42" fill="none" stroke={meta.accent} strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="6 4" />
            <circle cx="120" cy="60" r="28" fill="none" stroke={meta.secondary} strokeOpacity="0.7" strokeWidth="1.5" />
            <polygon points="120,42 136,60 120,78 104,60" fill={meta.accent} fillOpacity="0.26" stroke={meta.accent} strokeWidth="1.5" />
          </svg>
        )}

        {meta.archetype === "orbit" && (
          <svg viewBox="0 0 240 120" className="h-full w-full p-3">
            <ellipse cx="120" cy="60" rx="68" ry="24" fill="none" stroke={meta.accent} strokeOpacity="0.55" strokeWidth="1.4" transform="rotate(-14 120 60)" />
            <ellipse cx="120" cy="60" rx="52" ry="20" fill="none" stroke={meta.secondary} strokeOpacity="0.55" strokeWidth="1.2" transform="rotate(24 120 60)" />
            <circle cx="120" cy="60" r="14" fill={meta.accent} fillOpacity="0.22" stroke={meta.accent} strokeWidth="1.6" />
            <circle cx="176" cy="46" r="4.5" fill={meta.accent} />
          </svg>
        )}

        {meta.archetype === "neural" && (
          <svg viewBox="0 0 240 120" className="h-full w-full p-4">
            {[
              [48, 34, 120, 60],
              [48, 86, 120, 60],
              [120, 60, 192, 34],
              [120, 60, 192, 86],
              [48, 34, 120, 28],
              [120, 28, 192, 34]
            ].map(([x1, y1, x2, y2], idx) => (
              <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke={meta.accent} strokeOpacity="0.45" strokeWidth="1.3" />
            ))}
            {[
              [48, 34],
              [48, 86],
              [120, 28],
              [192, 34],
              [192, 86]
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="5" fill={meta.secondary} />
            ))}
            <circle cx="120" cy="60" r="13" fill={meta.accent} fillOpacity="0.25" stroke={meta.accent} strokeWidth="1.6" />
          </svg>
        )}
      </div>

      {/* Top Row */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
          {hasLiveApp && (
            <span className="size-1.5 rounded-full" style={{ backgroundColor: meta.accent }} />
          )}
          {hasLiveApp ? "Live" : "Code"}
        </span>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 mt-auto flex h-[calc(100%-24px)] items-end justify-between">
        <span
          className="rounded-full border px-2.5 py-0.5 text-[11px] font-bold"
          style={{
            borderColor: `${meta.accent}55`,
            backgroundColor: `${meta.accent}1f`,
            color: meta.accent
          }}
        >
          {meta.metric}
        </span>

        <button
          type="button"
          onClick={onInspect}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider transition ${
            isActive
              ? "border-white bg-white text-zinc-950"
              : "border-white/25 bg-black/70 text-white hover:border-white hover:bg-white hover:text-zinc-950"
          }`}
        >
          <Box size={11} />
          {isActive ? "Active in 3D" : "View in 3D"}
        </button>
      </div>
    </div>
  );
}

function ProjectCard3D({
  project,
  index,
  isActive,
  onActivate,
  onInspectStage
}) {
  const cardRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const meta = getProjectMeta(project, index);
  const Icon = PROJECT_ICONS[meta.archetype] || Code2;
  const hasLiveApp = Boolean(project.liveUrl && project.liveUrl !== project.href);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 22 });

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el || reducedMotion) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 10);
    rawRotateX.set((0.5 - py) * 9);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={
        reducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 40, rotateX: 12, scale: 0.95 }
      }
      whileInView={
        reducedMotion
          ? { opacity: 1 }
          : { opacity: 1, y: 0, rotateX: 0, scale: 1 }
      }
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 16 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.5,
        delay: (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1]
      }}
      style={{
        transformPerspective: 1100,
        rotateX: reducedMotion ? 0 : rotateX,
        rotateY: reducedMotion ? 0 : rotateY
      }}
      className={`project-card-3d group relative flex flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 ${
        isActive
          ? "border-zinc-950 shadow-xl"
          : "border-zinc-200 shadow-sm hover:border-zinc-950 hover:shadow-lg"
      }`}
    >
      <ProjectBlueprintPreview
        project={project}
        meta={meta}
        index={index}
        hasLiveApp={hasLiveApp}
        isActive={isActive}
        onInspect={onInspectStage}
      />

      <div className="relative z-20 flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="grid size-10 place-items-center rounded-xl border border-zinc-200 bg-zinc-100 text-zinc-950">
            <Icon size={19} />
          </span>
          <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-zinc-800">
            {project.language}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-black leading-tight tracking-tight text-zinc-950 sm:text-2xl">
          {project.name}
        </h3>
        <p className="mt-2 text-sm leading-6 text-zinc-600">
          {project.description}
        </p>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {meta.stack.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-semibold text-zinc-700"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-2.5 pt-5">
          <a
            className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-4 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-zinc-800"
            href={project.href}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={16} />
            Repository
          </a>

          {hasLiveApp && (
            <a
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-2.5 text-sm font-bold text-zinc-950 transition hover:-translate-y-0.5 hover:border-zinc-950"
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open App <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function Project3DDeck({ projects, activeIndex, onSelectIndex }) {
  const reducedMotion = useReducedMotion();

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      onSelectIndex((activeIndex - 1 + projects.length) % projects.length);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      onSelectIndex((activeIndex + 1) % projects.length);
    }
  };

  return (
    <div
      className="relative py-2 outline-none"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="3D interactive project deck. Use left and right arrow keys to navigate."
    >
      <div className="relative mx-auto flex h-[455px] max-w-5xl items-center justify-center overflow-hidden [perspective:1400px]">
        {projects.map((project, idx) => {
          const offset = idx - activeIndex;
          const total = projects.length;
          let rel = offset;
          if (total > 2) {
            if (rel > total / 2) rel -= total;
            if (rel < -total / 2) rel += total;
          }

          const abs = Math.abs(rel);
          const isCenter = rel === 0;
          const isVisible = abs <= 2;
          const meta = getProjectMeta(project, idx);
          const Icon = PROJECT_ICONS[meta.archetype] || Code2;
          const hasLiveApp = Boolean(project.liveUrl && project.liveUrl !== project.href);

          return (
            <motion.article
              key={project.repo || project.name}
              onClick={() => !isCenter && onSelectIndex(idx)}
              animate={
                reducedMotion
                  ? {
                      opacity: isCenter ? 1 : 0,
                      scale: isCenter ? 1 : 0.95,
                      x: 0,
                      zIndex: isCenter ? 30 : 0
                    }
                  : {
                      x: rel * 255,
                      z: -abs * 150,
                      rotateY: rel * -22,
                      scale: isCenter ? 1 : Math.max(0.76, 1 - abs * 0.14),
                      opacity: isVisible ? (isCenter ? 1 : 0.55) : 0,
                      zIndex: 30 - abs
                    }
              }
              transition={{ type: "spring", stiffness: 210, damping: 24 }}
              style={{
                transformStyle: "preserve-3d",
                pointerEvents: isVisible ? "auto" : "none"
              }}
              className={`absolute w-[min(92vw,420px)] overflow-hidden rounded-3xl border bg-white shadow-xl ${
                isCenter
                  ? "border-zinc-950"
                  : "cursor-pointer border-zinc-300 hover:border-zinc-950"
              }`}
            >
              <ProjectBlueprintPreview
                project={project}
                meta={meta}
                index={idx}
                hasLiveApp={hasLiveApp}
                isActive={isCenter}
                onInspect={() => onSelectIndex(idx)}
              />

              <div className="p-5">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl border border-zinc-200 bg-zinc-100 text-zinc-950">
                    <Icon size={19} />
                  </span>
                  <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-bold uppercase tracking-widest text-zinc-800">
                    {project.language}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-black text-zinc-950">{project.name}</h3>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-zinc-600">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-4 py-2 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-zinc-800"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Github size={14} />
                    Repository
                  </a>
                  {hasLiveApp && (
                    <a
                      className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs font-bold text-zinc-950 transition hover:border-zinc-950"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Open App <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Deck Navigation */}
      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => onSelectIndex((activeIndex - 1 + projects.length) % projects.length)}
          className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-950 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
        >
          <ArrowLeft size={14} /> Prev
        </button>
        <span className="text-xs font-bold text-zinc-600">
          Card {activeIndex + 1} of {projects.length}
        </span>
        <button
          type="button"
          onClick={() => onSelectIndex((activeIndex + 1) % projects.length)}
          className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-950 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
        >
          Next <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}

export default function ProjectsSection({ projects }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [activeIndex, setActiveIndex] = useState(0);
  const stageWrapperRef = useRef(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((project, idx) => {
      const meta = getProjectMeta(project, idx);
      return meta.category === selectedCategory;
    });
  }, [projects, selectedCategory]);

  const safeActiveIndex = Math.min(activeIndex, Math.max(0, filteredProjects.length - 1));

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setActiveIndex(0);
  };

  const inspectInStage = (idx) => {
    setActiveIndex(idx);
    stageWrapperRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <section className="scroll-mt-28 border-t border-zinc-200 px-5 py-10 sm:px-8 sm:py-12 lg:px-12" id="projects">
      <div className="mx-auto max-w-7xl">
        {/* Heading + Filter & View Controls */}
        <div className="mb-4 flex flex-col gap-3.5">
          <motion.div
            className="max-w-5xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-zinc-500">
              GitHub Projects
            </p>
            <h2 className="text-4xl font-black leading-[1.02] tracking-tight text-zinc-950 sm:text-5xl">
              Projects rendered with motion, depth, and real systems.
            </h2>
          </motion.div>

          {/* Controls: Category Filter + Grid / 3D Deck Switch */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex flex-wrap rounded-full border border-zinc-200 bg-zinc-100 p-1">
              {CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleCategoryChange(category)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide transition ${
                      isSelected ? "text-white" : "text-zinc-600 hover:text-zinc-950"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="project-category-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-zinc-950"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            <div className="inline-flex rounded-full border border-zinc-200 bg-zinc-100 p-1">
              <button
                type="button"
                aria-pressed={viewMode === "grid"}
                onClick={() => setViewMode("grid")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                  viewMode === "grid"
                    ? "bg-zinc-950 text-white"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                <LayoutGrid size={13} />
                3D Grid
              </button>
              <button
                type="button"
                aria-pressed={viewMode === "deck"}
                onClick={() => setViewMode("deck")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                  viewMode === "deck"
                    ? "bg-zinc-950 text-white"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                <Layers size={13} />
                3D Deck
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Three.js Stage */}
        <div ref={stageWrapperRef}>
          <Projects3DStage
            projects={filteredProjects}
            activeIndex={safeActiveIndex}
            onSelectIndex={setActiveIndex}
          />
        </div>

        {/* Project Cards Presentation */}
        {viewMode === "grid" ? (
          <motion.div
            layout
            className="grid gap-5 pt-0 md:grid-cols-2 xl:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <ProjectCard3D
                  key={project.repo || project.name}
                  project={project}
                  index={index}
                  isActive={index === safeActiveIndex}
                  onActivate={() => setActiveIndex(index)}
                  onInspectStage={() => inspectInStage(index)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <Project3DDeck
            projects={filteredProjects}
            activeIndex={safeActiveIndex}
            onSelectIndex={setActiveIndex}
          />
        )}
      </div>
    </section>
  );
}
