import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight, Code2, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import CodeforcesWidget from "./components/CodeforcesWidget.jsx";
import LeetcodeWidget from "./components/LeetcodeWidget.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import { fallbackProjects } from "./data/projectMeta.js";

const fallbackPortfolio = {
  name: "Mayank Singh",
  role: "Software Engineer | AI/ML Engineer | Full Stack Developer | C++, Python, React, Node.js, PyTorch, Hugging Face | B.Tech '27",
  github: "https://github.com/Mayank-0399",
  avatar: "https://github.com/Mayank-0399.png",
  intro:
    "I build scalable and robust full-stack web apps with clean interfaces, useful APIs, and practical user flows. My work spans backend & frontend systems, AI-integration, RAG, dashboards, and modern React experiences.",
  skills: [
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "Postgres",
    "Prisma",
    "C++",
    "Python",
    "JavaScript",
    "TypeScript",
    "REST APIs",
    "Authentication",
    "AI/RAG",
    "AWS",
    "Cloudflare",
  ],
  contact: {
    email: "mayanksingh230651@gmail.com",
    location: "India",
    github: "https://github.com/Mayank-0399",
    linkedin: "https://www.linkedin.com/in/mayanksingh63/"
  },
  projects: fallbackProjects
};

function SkillsTyping({ skills }) {
  const list = skills?.length ? skills : ["React", "Node.js", "PostgreSQL", "C++", "AI/RAG"];
  const [skillIndex, setSkillIndex] = useState(0);
  const [charCount, setCharCount] = useState(list[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const current = list[skillIndex % list.length];
    let delay = isDeleting ? 42 : 80;

    if (!isDeleting && charCount === current.length) {
      delay = 1250;
    } else if (isDeleting && charCount === 0) {
      delay = 200;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && charCount < current.length) {
        setCharCount((c) => c + 1);
      } else if (!isDeleting && charCount === current.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
        setSkillIndex((idx) => (idx + 1) % list.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charCount, isDeleting, list, skillIndex]);

  const activeWord = list[skillIndex % list.length].slice(0, charCount);

  return (
    <div
      className="mt-6 flex min-h-8 items-center gap-2.5 text-xl font-bold tracking-tight text-black sm:text-2xl"
      aria-label={`Skills: ${list.join(", ")}`}
    >
      <span className="text-zinc-900">Skills:</span>
      <span className="font-black text-black">
        {activeWord}
        <span className="typing-cursor ml-0.5 inline-block h-6 w-[2.5px] translate-y-1 bg-black" />
      </span>
    </div>
  );
}

function SectionHeading({ kicker, title, align = "left", tone = "light" }) {
  const isDark = tone === "dark";

  return (
    <motion.div
      className={`mb-10 max-w-4xl ${align === "right" ? "ml-auto text-right" : ""}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <p className={`mb-3 text-sm font-bold uppercase tracking-[0.18em] ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>{kicker}</p>
      <h2 className={`text-4xl font-black leading-[0.98] tracking-tight sm:text-5xl lg:text-6xl ${isDark ? "text-white" : "text-zinc-950"}`}>
        {title}
      </h2>
    </motion.div>
  );
}

function ProjectOrbScene() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let cancelled = false;
    let disposeScene;

    import("three").then((THREE) => {
      if (cancelled) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.2, 8.4);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const rig = new THREE.Group();
    scene.add(rig);
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.24, 3),
      new THREE.MeshPhysicalMaterial({ color: 0x10b981, metalness: 0.58, roughness: 0.18, clearcoat: 1, emissive: 0x064e3b, emissiveIntensity: 0.55 })
    );
    rig.add(core);
    const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.3, 2), new THREE.MeshBasicMaterial({ color: 0xa7f3d0, wireframe: true, transparent: true, opacity: 0.24 }));
    rig.add(wire);
    const rings = [
      [2.05, 0.022, 0x34d399, [1.02, 0.08, 0.12]],
      [2.42, 0.014, 0x38bdf8, [0.18, 1.14, 0.25]],
      [1.75, 0.016, 0x818cf8, [0.4, 0.45, 1.2]],
    ].map(([radius, tube, color, rotation]) => {
      const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 12, 180), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.78 }));
      mesh.rotation.set(...rotation);
      rig.add(mesh);
      return mesh;
    });

    const starsGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(160 * 3);
    for (let i = 0; i < 160; i += 1) {
      starPositions[i * 3] = (Math.random() - 0.5) * 10;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1;
    }
    starsGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(starsGeometry, new THREE.PointsMaterial({ color: 0xa7f3d0, size: 0.026, transparent: true, opacity: 0.75 }));
    scene.add(stars);

    scene.add(new THREE.AmbientLight(0xd1fae5, 1.35));
    const keyLight = new THREE.PointLight(0x34d399, 55, 12);
    keyLight.position.set(2, 2, 4);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x6366f1, 40, 10);
    rimLight.position.set(-3, -1, 2);
    scene.add(rimLight);

    let frameId;
    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (event) => {
      const bounds = host.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.48;
      pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.35;
    };
    const resize = () => {
      const width = host.clientWidth || 1;
      const height = host.clientHeight || 1;
      camera.aspect = width / height;
      camera.position.z = width < 520 ? 9.5 : 8.4;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    host.addEventListener("pointermove", onPointerMove);
    resize();

    const clock = new THREE.Clock();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animate = () => {
      const time = clock.getElapsedTime();
      if (!reduceMotion) {
        rig.rotation.y += (pointerX + Math.sin(time * 0.25) * 0.1 - rig.rotation.y) * 0.025;
        rig.rotation.x += (pointerY + Math.sin(time * 0.35) * 0.07 - rig.rotation.x) * 0.025;
        core.rotation.y = time * 0.18;
        core.rotation.x = Math.sin(time * 0.3) * 0.12;
        wire.rotation.copy(core.rotation);
        rings.forEach((ring, index) => { ring.rotation.z += (index % 2 ? -1 : 1) * 0.0018; });
        stars.rotation.y = time * 0.012;
      }
      renderer.render(scene, camera);
      if (!reduceMotion) frameId = requestAnimationFrame(animate);
    };
    animate();

    disposeScene = () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      scene.traverse((object) => {
        object.geometry?.dispose();
        if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
        else object.material?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };

    });

    return () => {
      cancelled = true;
      disposeScene?.();
    };
  }, []);

  return (
    <div className="hero-scene" aria-label="Interactive animated Three.js 3D geometry" role="img">
      <div ref={hostRef} className="three-canvas" />
      <div className="pointer-events-none absolute left-6 top-6 z-10 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">
        <span>Interactive 3D</span>
      </div>
    </div>
  );
}

function App() {
  const [portfolio, setPortfolio] = useState(fallbackPortfolio);
  const [activePlatform, setActivePlatform] = useState("codeforces");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5050";

  useEffect(() => {
    fetch(`${apiUrl}/api/portfolio`)
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch portfolio");
        return response.json();
      })
      .then((data) => {
        if (data && typeof data === "object") {
          setPortfolio({
            ...fallbackPortfolio,
            ...data,
            projects: data.projects?.length ? data.projects : fallbackProjects
          });
        }
      })
      .catch(() => setPortfolio(fallbackPortfolio));
  }, [apiUrl]);

  const projects = useMemo(() => {
    const realProjects = portfolio.projects?.length ? portfolio.projects : fallbackProjects;
    return realProjects;
  }, [portfolio.projects]);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="min-h-screen bg-white font-display text-zinc-950">
      <motion.div className="fixed left-0 top-0 z-50 h-1 w-full origin-left bg-zinc-950" style={{ scaleX: progress }} />

      <div className="sticky top-0 z-40 flex min-h-12 items-center justify-center bg-zinc-950 px-4 text-center text-xs font-bold uppercase tracking-[0.18em] text-white sm:text-sm">
        Open to Software development | Full stack Projects | AI Engineer 
      </div>

      <nav className="sticky top-12 z-30 border-b border-zinc-200 bg-white/95 px-5 py-4 backdrop-blur-xl sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <a className="text-lg font-black tracking-tight text-zinc-950 sm:text-xl" href="#home">
            {portfolio.name}
          </a>

          <div className="hidden items-center gap-8 text-sm font-extrabold uppercase tracking-[0.16em] text-black md:flex">
            <a className="transition hover:opacity-60" href="#projects">Projects</a>
            <a className="transition hover:opacity-60" href="#dsa">DSA</a>
            <a className="transition hover:opacity-60" href="#contact">Contact</a>
          </div>

          <div className="flex items-center gap-2">
            <a className="grid size-11 place-items-center rounded-full border border-zinc-300 text-zinc-950 transition hover:bg-zinc-950 hover:text-white" href={portfolio.github} aria-label="GitHub profile">
              <Github size={20} />
            </a>
            <a
              className="grid size-11 place-items-center rounded-full border border-zinc-300 text-zinc-950 transition hover:bg-zinc-950 hover:text-white"
              href={portfolio.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={20} />
            </a>
            <a className="grid size-11 place-items-center rounded-full border border-zinc-300 text-zinc-950 transition hover:bg-zinc-950 hover:text-white" href={`mailto:${portfolio.contact.email}`} aria-label="Email Mayank">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </nav>

      <section id="home" className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-zinc-500">Portfolio / 2026</p>
          <h1 className="max-w-4xl text-6xl font-black leading-[0.92] tracking-tight text-zinc-950 sm:text-7xl lg:text-8xl">
            {portfolio.name}
            <span className="mt-4 block text-3xl text-zinc-600 sm:text-4xl lg:text-5xl">{portfolio.role}</span>
          </h1>
          <SkillsTyping skills={portfolio.skills} />
          <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-700">{portfolio.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <button
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-zinc-950 px-6 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:-translate-y-1 hover:bg-zinc-800"
              type="button"
              onClick={scrollToProjects}
            >
              View Projects <ArrowDown size={18} />
            </button>
            <a
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-zinc-300 px-6 text-sm font-bold uppercase tracking-[0.12em] text-zinc-950 transition hover:-translate-y-1 hover:border-zinc-950"
              href={portfolio.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub Profile <ArrowUpRight size={18} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-art-card relative overflow-hidden rounded-[2rem] bg-zinc-950 p-6 text-white shadow-2xl"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
        >

          <ProjectOrbScene />
          <div className="relative z-10 flex h-full flex-col justify-end">

            <div>
              <span className="rounded-full border border-white/25 bg-black/70 px-4 py-2 text-sm font-bold text-white">Software • AI • Systems</span>
            </div>

            <div className="mt-5 flex gap-3">

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-white px-5 py-3 font-bold text-zinc-950 transition hover:bg-zinc-200"
              >
                View Resume
              </a>

              <a
                href="/resume.pdf"
                download
                className="rounded-full border border-zinc-600 px-5 py-3 font-bold text-white transition hover:border-white"
              >
                Download PDF
              </a>

            </div>

          </div>

        </motion.div>
      </section>

      <ProjectsSection projects={projects} />

      <section className="border-t border-zinc-200 px-5 py-16 sm:px-8 lg:px-12" id="dsa">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            kicker="Problem Solving"
            title="Algorithms, contests, and consistent improvement."
          />

          <div className="grid gap-5 lg:grid-cols-[1fr_320px]">

            <motion.p
              className="rounded-3xl border border-zinc-200 bg-white p-7 text-xl leading-9 text-zinc-950 shadow-sm sm:p-9"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ amount: 0.4 }}
            >
              I enjoy solving algorithmic problems that demand careful reasoning,
              efficient implementation, and pattern recognition. Regular participation
              in coding contests has strengthened my understanding of data structures,
              dynamic programming, graphs, greedy techniques, and optimization
              strategies while improving speed and accuracy under time constraints.
            </motion.p>

            <div className="flex flex-col justify-between rounded-3xl border border-zinc-900 bg-zinc-950 p-7 text-white">
              <div>
                <span className="text-6xl font-black text-white">
                  1500+
                </span>

                <p className="mt-5 text-lg leading-7 text-zinc-300">
                  problems solved across LeetCode, Codeforces, and GeeksforGeeks 
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-5 text-xs font-bold uppercase tracking-wider text-zinc-300">
                <span>Codeforces: 1450 (Specialist)</span>
                <span>LeetCode: 1853 (Top 6.3%)</span>
              </div>
            </div>

          </div>

          {/* Platform Switcher Tabs */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex rounded-full border border-zinc-200 bg-zinc-100 p-1.5 shadow-sm">
              <button
                type="button"
                onClick={() => setActivePlatform("codeforces")}
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-black uppercase tracking-[0.12em] transition-all ${
                  activePlatform === "codeforces"
                    ? "bg-zinc-950 text-white shadow"
                    : "text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-950"
                }`}
              >
                <span>Codeforces</span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${activePlatform === "codeforces" ? "bg-white text-zinc-950" : "bg-zinc-200 text-zinc-700"}`}>
                  1453
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActivePlatform("leetcode")}
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-black uppercase tracking-[0.12em] transition-all ${
                  activePlatform === "leetcode"
                    ? "bg-zinc-950 text-white shadow"
                    : "text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-950"
                }`}
              >
                <span>LeetCode</span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${activePlatform === "leetcode" ? "bg-white text-zinc-950" : "bg-zinc-200 text-zinc-700"}`}>
                  1853
                </span>
              </button>
            </div>

            <div className="text-xs font-semibold text-zinc-500">
              {activePlatform === "codeforces" ? (
                <span>Specialist • 705+ Solved</span>
              ) : (
                <span>Top 6.3% Globally • 501+ Solved (173 Hard)</span>
              )}
            </div>
          </div>

          {/* Active Platform Widget */}
          {activePlatform === "codeforces" ? <CodeforcesWidget /> : <LeetcodeWidget />}
        </div>
      </section>

      <section className="border-t border-zinc-200 px-5 py-16 sm:px-8 lg:px-12" id="intro">
        <div className="mx-auto max-w-7xl">
          <SectionHeading kicker="Project building" title="Full-stack & Generative AI projects with motion, structure, and intent." />
          <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
            <motion.p
              className="rounded-3xl border border-zinc-200 bg-white p-7 text-xl leading-9 text-zinc-950 shadow-sm sm:p-9"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ amount: 0.4 }}
            >
              My focus is building practical, fast, and polished applications: React on the front along with tailwind,
              Express and Node on the back, and MongoDB or Postgres for the data layer. I like interfaces that move
              with purpose and APIs that stay clean under pressure.
            </motion.p>
            <div className="rounded-3xl border border-zinc-900 bg-zinc-950 p-7 text-white">
              <span className="text-6xl font-black text-white">22</span>
              <p className="mt-5 text-lg leading-7 text-zinc-300">public GitHub repositories connected through one profile.</p>
            </div>
          </div>
        </div>
      </section>




      <section className="border-t border-zinc-800 bg-zinc-950 px-5 py-20 text-white sm:px-8 lg:px-12" id="contact">
        <div className="mx-auto max-w-7xl">
          <SectionHeading kicker="Contact" title="Let's build something useful." align="right" tone="dark" />
          <div className="grid overflow-hidden rounded-3xl border border-white/10 sm:grid-cols-4">
            <a className="flex min-h-28 items-center gap-3 bg-white/5 p-6 transition hover:bg-white hover:text-zinc-950" href={`mailto:${portfolio.contact.email}`}>
              <Mail size={22} />
              <span className="break-all">{portfolio.contact.email}</span>
            </a>
            <a className="flex min-h-28 items-center gap-3 bg-white/5 p-6 transition hover:bg-white hover:text-zinc-950" href={portfolio.github} target="_blank" rel="noreferrer">
              <Github size={22} />
              <span>github.com/Mayank-0399</span>
            </a>
            <a className="flex min-h-28 items-center gap-3 bg-white/5 p-6 transition hover:bg-white hover:text-zinc-950" href={portfolio.contact.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={22} />
              <span>linkedin.com/in/mayanksingh63</span>
            </a>
            <span className="flex min-h-28 items-center gap-3 bg-white/5 p-6">
              <MapPin size={22} />
              {portfolio.contact.location}
            </span>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-800 bg-zinc-950 px-5 py-7 text-center text-sm text-zinc-400">
        Built with React, Tailwind, Node, Express, MongoDB-ready architecture, and scroll motion.
      </footer>
    </main>
  );
}

export default App;
