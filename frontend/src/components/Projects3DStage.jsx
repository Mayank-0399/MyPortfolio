import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Move3d, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getProjectMeta, getProjectVideo } from "../data/projectMeta.js";

function createArchetypeGroup(THREE, archetype, accentHex, secondaryHex) {
  const group = new THREE.Group();
  const accent = new THREE.Color(accentHex);
  const secondary = new THREE.Color(secondaryHex);

  const primaryMat = new THREE.MeshPhysicalMaterial({
    color: accent,
    metalness: 0.55,
    roughness: 0.22,
    clearcoat: 0.9,
    emissive: accent,
    emissiveIntensity: 0.22
  });

  const wireMat = new THREE.MeshBasicMaterial({
    color: secondary,
    wireframe: true,
    transparent: true,
    opacity: 0.35
  });

  const glowMat = new THREE.MeshBasicMaterial({
    color: accent,
    transparent: true,
    opacity: 0.72
  });

  if (archetype === "network") {
    // Interconnected realtime node constellation
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.92, 1), primaryMat);
    const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.42, 1), wireMat);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.022, 12, 120), glowMat);
    ring.rotation.set(1.1, 0.3, 0);
    group.add(core, shell, ring);

    const nodeGeo = new THREE.SphereGeometry(0.11, 16, 16);
    const satNodes = [];
    for (let i = 0; i < 6; i += 1) {
      const angle = (i / 6) * Math.PI * 2;
      const node = new THREE.Mesh(nodeGeo, i % 2 === 0 ? glowMat : primaryMat);
      node.position.set(Math.cos(angle) * 1.65, Math.sin(angle * 2) * 0.45, Math.sin(angle) * 1.65);
      satNodes.push(node);
      group.add(node);
    }

    group.userData.update = (t) => {
      core.rotation.y = t * 0.45;
      core.rotation.x = Math.sin(t * 0.5) * 0.25;
      shell.rotation.y = -t * 0.22;
      ring.rotation.z = t * 0.3;
      satNodes.forEach((node, idx) => {
        const a = t * 0.55 + (idx / satNodes.length) * Math.PI * 2;
        node.position.set(Math.cos(a) * 1.68, Math.sin(t * 1.2 + idx) * 0.45, Math.sin(a) * 1.68);
      });
    };
  } else if (archetype === "voxel") {
    // 3x3x3 in-memory cache voxel matrix
    const boxGeo = new THREE.BoxGeometry(0.38, 0.38, 0.38);
    const edgeGeo = new THREE.EdgesGeometry(boxGeo);
    const edgeMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 });
    const cubes = [];

    for (let x = -1; x <= 1; x += 1) {
      for (let y = -1; y <= 1; y += 1) {
        for (let z = -1; z <= 1; z += 1) {
          if (Math.abs(x) + Math.abs(y) + Math.abs(z) === 3) continue; // Chamfered silhouette
          const cube = new THREE.Mesh(boxGeo, (x + y + z) % 2 === 0 ? primaryMat : wireMat);
          cube.position.set(x * 0.62, y * 0.62, z * 0.62);
          cube.userData.base = cube.position.clone();
          cube.userData.phase = (x + 2) * 0.8 + (y + 2) * 0.5 + (z + 2) * 0.4;
          const wire = new THREE.LineSegments(edgeGeo, edgeMat);
          cube.add(wire);
          cubes.push(cube);
          group.add(cube);
        }
      }
    }

    group.userData.update = (t) => {
      group.rotation.y = t * 0.28;
      group.rotation.x = Math.sin(t * 0.35) * 0.18;
      cubes.forEach((cube) => {
        const wave = Math.sin(t * 1.8 + cube.userData.phase) * 0.08;
        cube.position.copy(cube.userData.base).multiplyScalar(1 + wave);
      });
    };
  } else if (archetype === "wave") {
    // 3D Monte Carlo stochastic wave lattice
    const count = 420;
    const positions = new Float32Array(count * 3);
    const baseXZ = [];
    const cols = 21;
    const rows = 20;
    let idx = 0;
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const x = (c / (cols - 1) - 0.5) * 3.4;
        const z = (r / (rows - 1) - 0.5) * 2.8;
        positions[idx * 3] = x;
        positions[idx * 3 + 1] = 0;
        positions[idx * 3 + 2] = z;
        baseXZ.push([x, z]);
        idx += 1;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const points = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ color: accent, size: 0.085, transparent: true, opacity: 0.92 })
    );
    const frame = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.016, 10, 100), wireMat);
    frame.rotation.x = Math.PI * 0.42;
    group.add(points, frame);

    group.userData.update = (t) => {
      const attr = geo.getAttribute("position");
      for (let i = 0; i < count; i += 1) {
        const [x, z] = baseXZ[i];
        const y =
          Math.sin(x * 1.9 + t * 1.8) * 0.38 +
          Math.cos(z * 2.2 - t * 1.4) * 0.28 +
          Math.sin((x + z) * 1.4 + t) * 0.14;
        attr.setY(i, y);
      }
      attr.needsUpdate = true;
      points.rotation.y = Math.sin(t * 0.25) * 0.35;
      frame.rotation.z = t * 0.2;
    };
  } else if (archetype === "vault") {
    // Interlocking gyroscopic ledger rings & central prism
    const prism = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 0), primaryMat);
    const r1 = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.055, 16, 100), primaryMat);
    const r2 = new THREE.Mesh(new THREE.TorusGeometry(1.58, 0.032, 16, 100), glowMat);
    const r3 = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.018, 12, 100), wireMat);
    r1.rotation.set(0.6, 0.2, 0);
    r2.rotation.set(-0.7, 0.9, 0.2);
    r3.rotation.set(0.2, -0.5, 1.1);
    group.add(prism, r1, r2, r3);

    group.userData.update = (t) => {
      prism.rotation.y = t * 0.7;
      prism.rotation.x = Math.cos(t * 0.6) * 0.3;
      r1.rotation.x = 0.6 + t * 0.45;
      r1.rotation.y = t * 0.25;
      r2.rotation.y = 0.9 - t * 0.52;
      r2.rotation.z = t * 0.18;
      r3.rotation.z = 1.1 + t * 0.32;
    };
  } else if (archetype === "orbit") {
    // Precision scheduling sphere with meridian arcs & live beacons
    const globe = new THREE.Mesh(new THREE.SphereGeometry(1.02, 24, 24), wireMat);
    const inner = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68, 0), primaryMat);
    const arc1 = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.024, 12, 120), glowMat);
    const arc2 = new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.016, 12, 120), glowMat);
    arc1.rotation.set(0.85, 0.4, 0);
    arc2.rotation.set(-0.55, -0.6, 0.7);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), primaryMat);
    group.add(globe, inner, arc1, arc2, beacon);

    group.userData.update = (t) => {
      globe.rotation.y = t * 0.25;
      inner.rotation.y = -t * 0.45;
      inner.rotation.x = t * 0.2;
      arc1.rotation.z = t * 0.4;
      arc2.rotation.z = -t * 0.32;
      beacon.position.set(Math.cos(t * 1.25) * 1.55, Math.sin(t * 1.25) * 0.85, Math.sin(t * 0.8) * 1.1);
    };
  } else {
    // "neural" - Crystalline vector core + orbiting retrieval shards
    const nucleus = new THREE.Mesh(new THREE.IcosahedronGeometry(0.88, 1), primaryMat);
    const lattice = new THREE.Mesh(new THREE.IcosahedronGeometry(1.36, 2), wireMat);
    group.add(nucleus, lattice);

    const shardGeo = new THREE.TetrahedronGeometry(0.16, 0);
    const shards = [];
    for (let i = 0; i < 10; i += 1) {
      const shard = new THREE.Mesh(shardGeo, i % 2 === 0 ? glowMat : primaryMat);
      shard.userData.radius = 1.55 + (i % 3) * 0.24;
      shard.userData.speed = 0.45 + (i % 4) * 0.14;
      shard.userData.offset = (i / 10) * Math.PI * 2;
      shard.userData.tilt = (i % 2 === 0 ? 1 : -1) * 0.55;
      shards.push(shard);
      group.add(shard);
    }

    group.userData.update = (t) => {
      nucleus.rotation.y = t * 0.4;
      nucleus.rotation.z = Math.sin(t * 0.5) * 0.3;
      lattice.rotation.y = -t * 0.24;
      lattice.rotation.x = t * 0.14;
      shards.forEach((shard) => {
        const a = t * shard.userData.speed + shard.userData.offset;
        const r = shard.userData.radius;
        shard.position.set(
          Math.cos(a) * r,
          Math.sin(a * 1.5) * shard.userData.tilt,
          Math.sin(a) * r
        );
        shard.rotation.x = t * 1.2;
        shard.rotation.y = t * 0.9;
      });
    };
  }

  return group;
}

export default function Projects3DStage({
  projects,
  activeIndex,
  onSelectIndex
}) {
  const hostRef = useRef(null);
  const activeIndexRef = useRef(activeIndex);
  const projectsRef = useRef(projects);
  const [isDragging, setIsDragging] = useState(false);

  activeIndexRef.current = activeIndex;
  projectsRef.current = projects;

  const activeProject = projects[activeIndex] || projects[0];
  const meta = getProjectMeta(activeProject, activeIndex);
  const activeProjectVideo = getProjectVideo(activeProject);
  const hasLiveApp = Boolean(activeProject?.liveUrl && activeProject.liveUrl !== activeProject.href);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let cancelled = false;
    let cleanup;

    import("three").then((THREE) => {
      if (cancelled || !host) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
      camera.position.set(0, 0.1, 5.6);

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      host.appendChild(renderer.domElement);

      const rootRig = new THREE.Group();
      scene.add(rootRig);

      // Ambient floating particle field
      const particleCount = 130;
      const pGeo = new THREE.BufferGeometry();
      const pPos = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i += 1) {
        pPos[i * 3] = (Math.random() - 0.5) * 9.5;
        pPos[i * 3 + 1] = (Math.random() - 0.5) * 5.2;
        pPos[i * 3 + 2] = (Math.random() - 0.5) * 4.5 - 1.2;
      }
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      const pMat = new THREE.PointsMaterial({
        color: new THREE.Color(meta.accent),
        size: 0.036,
        transparent: true,
        opacity: 0.72
      });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      // Lights that smoothly tint to the active project
      scene.add(new THREE.AmbientLight(0xd8f3ff, 1.2));
      const keyLight = new THREE.PointLight(new THREE.Color(meta.accent), 36, 14);
      keyLight.position.set(2.8, 2.4, 3.6);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(new THREE.Color(meta.secondary), 28, 12);
      rimLight.position.set(-2.8, -1.8, 2.6);
      scene.add(rimLight);

      // Pre-build archetype sculptures once so hover/switch has 0 GPU allocation lag
      const archetypeMap = new Map();
      const allDefs = [
        ["network", "#10b981", "#38bdf8"],
        ["voxel", "#f97316", "#facc15"],
        ["wave", "#3b82f6", "#2dd4bf"],
        ["vault", "#8b5cf6", "#38bdf8"],
        ["orbit", "#06b6d4", "#60a5fa"],
        ["neural", "#ec4899", "#8b5cf6"]
      ];
      for (const [key, accentHex, secondaryHex] of allDefs) {
        const grp = createArchetypeGroup(THREE, key, accentHex, secondaryHex);
        grp.visible = false;
        grp.scale.setScalar(0.8);
        rootRig.add(grp);
        archetypeMap.set(key, grp);
      }

      let currentKey = null;
      let switchPulse = 0;
      const targetAccent = new THREE.Color(meta.accent);
      const targetSecondary = new THREE.Color(meta.secondary);

      let dragOffsetX = 0;
      let dragOffsetY = 0;
      let targetDragX = 0;
      let targetDragY = 0;
      let hoverX = 0;
      let hoverY = 0;
      let dragging = false;
      let lastPointerX = 0;
      let lastPointerY = 0;

      const onPointerDown = (e) => {
        dragging = true;
        setIsDragging(true);
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        host.setPointerCapture?.(e.pointerId);
      };

      const onPointerMove = (e) => {
        const bounds = host.getBoundingClientRect();
        hoverX = ((e.clientX - bounds.left) / Math.max(bounds.width, 1) - 0.5) * 0.45;
        hoverY = ((e.clientY - bounds.top) / Math.max(bounds.height, 1) - 0.5) * 0.3;

        if (dragging) {
          const dx = e.clientX - lastPointerX;
          const dy = e.clientY - lastPointerY;
          targetDragY += dx * 0.011;
          targetDragX += dy * 0.009;
          targetDragX = Math.max(-0.9, Math.min(0.9, targetDragX));
          lastPointerX = e.clientX;
          lastPointerY = e.clientY;
        }
      };

      const onPointerUp = (e) => {
        if (!dragging) return;
        dragging = false;
        setIsDragging(false);
        host.releasePointerCapture?.(e.pointerId);
      };

      host.addEventListener("pointerdown", onPointerDown);
      host.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);

      const resize = () => {
        const width = host.clientWidth || 1;
        const height = host.clientHeight || 1;
        camera.aspect = width / height;
        camera.position.z = width < 440 ? 6.4 : 5.4;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
      };

      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);
      resize();

      let isVisible = true;
      let frameId = 0;
      const clock = new THREE.Clock();
      const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

      const renderFrame = () => {
        const list = projectsRef.current;
        const idx = Math.min(activeIndexRef.current, Math.max(0, list.length - 1));
        const proj = list[idx];
        const activeMeta = getProjectMeta(proj, idx);

        if (activeMeta.archetype !== currentKey) {
          if (currentKey && archetypeMap.has(currentKey)) {
            archetypeMap.get(currentKey).visible = false;
          }
          currentKey = activeMeta.archetype;
          const nextGrp = archetypeMap.get(currentKey);
          if (nextGrp) {
            nextGrp.visible = true;
            nextGrp.scale.setScalar(0.55);
          }
          switchPulse = 1;
          targetAccent.set(activeMeta.accent);
          targetSecondary.set(activeMeta.secondary);
        }

        const time = clock.getElapsedTime();
        const reduced = reduceMotionQuery.matches;

        // Smooth color morphing
        pMat.color.lerp(targetAccent, 0.08);
        keyLight.color.lerp(targetAccent, 0.08);
        rimLight.color.lerp(targetSecondary, 0.08);

        const activeGrp = archetypeMap.get(currentKey);
        if (activeGrp) {
          const targetScale = 1.02;
          const currentScale = activeGrp.scale.x;
          const nextScale = currentScale + (targetScale - currentScale) * (reduced ? 1 : 0.12);
          activeGrp.scale.setScalar(nextScale);
          if (!reduced) {
            activeGrp.userData.update?.(time);
          }
        }

        if (!reduced) {
          switchPulse *= 0.9;
          dragOffsetX += (targetDragX - dragOffsetX) * 0.09;
          dragOffsetY += (targetDragY - dragOffsetY) * 0.09;
          rootRig.rotation.y = dragOffsetY + hoverX + switchPulse * 0.45;
          rootRig.rotation.x = dragOffsetX + hoverY;
          particles.rotation.y = time * 0.025;
        }

        renderer.render(scene, camera);
      };

      const tick = () => {
        if (!isVisible || document.hidden) {
          frameId = 0;
          return;
        }
        renderFrame();
        if (!reduceMotionQuery.matches) {
          frameId = requestAnimationFrame(tick);
        } else {
          frameId = 0;
        }
      };

      const startLoop = () => {
        if (!frameId && isVisible && !document.hidden) {
          clock.getDelta();
          tick();
        }
      };

      const intersectionObserver = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
          if (isVisible) startLoop();
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(host);

      const onVisibilityChange = () => {
        if (!document.hidden && isVisible) startLoop();
      };
      document.addEventListener("visibilitychange", onVisibilityChange);

      // Also re-render on prop change when reduced motion is enabled
      const interval = reduceMotionQuery.matches ? setInterval(renderFrame, 120) : null;
      startLoop();

      cleanup = () => {
        if (frameId) cancelAnimationFrame(frameId);
        if (interval) clearInterval(interval);
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        document.removeEventListener("visibilitychange", onVisibilityChange);
        host.removeEventListener("pointerdown", onPointerDown);
        host.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        scene.traverse((obj) => {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material?.dispose();
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  if (!activeProject) return null;

  return (
    <div className="mb-5 overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-sm">
      <div className="grid items-center gap-6 p-5 sm:p-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left: Live Interactive Three.js Viewport */}
        <div className="relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-950 sm:min-h-[270px]">
          <div
            className="pointer-events-none absolute -right-14 -top-14 size-60 rounded-full opacity-25 blur-3xl transition-colors duration-700"
            style={{ background: meta.accent }}
          />
          <div
            className="pointer-events-none absolute -bottom-16 -left-10 size-56 rounded-full opacity-20 blur-3xl transition-colors duration-700"
            style={{ background: meta.secondary }}
          />
          <div
            ref={hostRef}
            className={`relative z-[1] flex-1 ${isDragging ? "cursor-grabbing" : "cursor-grab"} ${activeProjectVideo ? "opacity-0" : ""}`}
            style={{ position: "absolute", inset: 0 }}
            aria-label={`Interactive 3D Three.js visualization for ${activeProject.name}`}
            role="img"
          />

          {activeProjectVideo && (
            <video
              className="absolute inset-0 z-[5] h-full w-full object-cover"
              src={activeProjectVideo}
              autoPlay
              muted
              loop
              controls
              playsInline
              preload="metadata"
              aria-label={`${activeProject.name} project walkthrough video`}
            />
          )}

          <div className="pointer-events-none relative z-10 flex items-center justify-between p-4 text-xs font-bold uppercase tracking-wider text-zinc-300">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/70 px-3 py-1 text-white">
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: meta.accent }}
              />
              {activeProjectVideo ? "Project Video" : "3D Preview"} {String(activeIndex + 1).padStart(2, "0")}
            </span>
            {!activeProjectVideo && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-2.5 py-1 text-zinc-300">
                <Move3d size={13} /> Drag to Rotate
              </span>
            )}
          </div>

          <div className="pointer-events-none relative z-10 flex items-center justify-between border-t border-white/15 bg-black/70 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-zinc-300">
            <span>{meta.metric}</span>
            <span style={{ color: meta.accent }}>{activeProject.language}</span>
          </div>
        </div>

        {/* Right: Active Project Spotlight Details */}
        <div className="flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-100 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-zinc-900">
              <Sparkles size={13} />
              <span>{meta.category}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex - 1 + projects.length) % projects.length)}
                className="grid size-9 place-items-center rounded-full border border-zinc-300 bg-white text-zinc-950 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
                aria-label="Previous project in 3D stage"
              >
                <ChevronLeft size={17} />
              </button>
              <span className="min-w-12 text-center text-xs font-bold text-zinc-600">
                {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % projects.length)}
                className="grid size-9 place-items-center rounded-full border border-zinc-300 bg-white text-zinc-950 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
                aria-label="Next project in 3D stage"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.repo || activeProject.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="mt-3.5"
            >
              <h3 className="text-2xl font-black tracking-tight text-zinc-950 sm:text-3xl">
                {activeProject.name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600 sm:text-base sm:leading-7">
                {activeProject.description}
              </p>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {meta.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-zinc-200 bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={activeProject.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-zinc-800"
                >
                  <Github size={16} />
                  Repository
                </a>

                {hasLiveApp && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-5 py-2.5 text-sm font-bold text-zinc-950 transition hover:-translate-y-0.5 hover:border-zinc-950"
                  >
                    Open Live App <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Interactive quick-select pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-zinc-200 pt-3">
            {projects.map((proj, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={proj.repo || proj.name}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    isSelected
                      ? "bg-zinc-950 text-white"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 hover:text-zinc-950"
                  }`}
                >
                  {proj.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
