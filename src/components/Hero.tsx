"use client";

import { ArrowDownRight, Github, Linkedin, Mail, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type SceneMode = "mesh" | "ring" | "warp";

const MODE_LABELS: Record<SceneMode, string> = {
  mesh: "Neural Mesh",
  ring: "Cluster Ring",
  warp: "Warp Field",
};

const EMAIL = "rohitsarwadikar@gmail.com";

function copyEmail(showToast: () => void) {
  const fallback = () => {
    const el = document.createElement("textarea");
    el.value = EMAIL;
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    try {
      document.execCommand("copy");
    } catch {
      // no-op
    }
    document.body.removeChild(el);
  };

  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(EMAIL).then(showToast).catch(() => {
      fallback();
      showToast();
    });
  } else {
    fallback();
    showToast();
  }
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<SceneMode>("mesh");
  const [isPlaying, setIsPlaying] = useState(true);
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimer = useRef<number | null>(null);

  const modeRef = useRef<SceneMode>("mesh");
  const playingRef = useRef(true);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);
  useEffect(() => {
    playingRef.current = isPlaying;
  }, [isPlaying]);

  const showToast = () => {
    setToastVisible(true);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastVisible(false), 2400);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 1000);
    camera.position.z = 26;

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const outerGeo = new THREE.IcosahedronGeometry(6.4, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0xe5a93c,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const outerCore = new THREE.Mesh(outerGeo, outerMat);
    outerCore.position.set(8.2, 0.6, -2);
    rootGroup.add(outerCore);

    const innerGeo = new THREE.OctahedronGeometry(3.2, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xf4f4f0,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    innerCore.position.copy(outerCore.position);
    rootGroup.add(innerCore);

    const NODE_COUNT = 140;
    const positions = new Float32Array(NODE_COUNT * 3);
    const basePositions: { x: number; y: number; z: number; angle: number; radius: number }[] = [];
    const velocities: { vx: number; vy: number; vz: number }[] = [];

    for (let i = 0; i < NODE_COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 8 + Math.random() * 14;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      const z = radius * Math.cos(phi) - 3;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      basePositions.push({ x, y, z, angle: theta, radius });
      velocities.push({
        vx: (Math.random() - 0.5) * 0.015,
        vy: (Math.random() - 0.5) * 0.015,
        vz: (Math.random() - 0.5) * 0.015,
      });
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xe5a93c,
      size: 0.2,
      transparent: true,
      opacity: 0.78,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particles);

    const maxEdges = NODE_COUNT * 4;
    const linePositions = new Float32Array(maxEdges * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x9898a3,
      transparent: true,
      opacity: 0.16,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    rootGroup.add(lines);

    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      outerCore.position.x = w < 768 ? 0 : 8.2;
      innerCore.position.x = outerCore.position.x;
    };

    resize();
    window.addEventListener("resize", resize);

    let mouseX = 0;
    let mouseY = 0;
    const onPointerMove = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove);

    const updateParticles = (t: number) => {
      const pos = particleGeo.attributes.position.array as Float32Array;
      const currentMode = modeRef.current;
      for (let i = 0; i < NODE_COUNT; i++) {
        const i3 = i * 3;
        if (currentMode === "mesh") {
          pos[i3] += velocities[i].vx;
          pos[i3 + 1] += velocities[i].vy;
          pos[i3 + 2] += velocities[i].vz;
          if (Math.abs(pos[i3]) > 22) velocities[i].vx *= -1;
          if (Math.abs(pos[i3 + 1]) > 14) velocities[i].vy *= -1;
          if (Math.abs(pos[i3 + 2]) > 16) velocities[i].vz *= -1;
        } else if (currentMode === "ring") {
          const b = basePositions[i];
          const a = b.angle + t * 0.25 + (i % 5) * 0.04;
          const ringR = 10 + (i % 7) * 0.9;
          pos[i3] = Math.cos(a) * ringR + outerCore.position.x * 0.5;
          pos[i3 + 1] = Math.sin(a * 2) * 2.4;
          pos[i3 + 2] = Math.sin(a) * ringR - 2;
        } else {
          pos[i3 + 2] += 0.16;
          if (pos[i3 + 2] > 18) pos[i3 + 2] = -24;
        }
      }
      particleGeo.attributes.position.needsUpdate = true;

      let edgeIdx = 0;
      const thresholdSq = currentMode === "warp" ? 0 : 28;
      const lPos = lineGeo.attributes.position.array as Float32Array;
      if (thresholdSq > 0) {
        for (let i = 0; i < NODE_COUNT && edgeIdx < maxEdges; i++) {
          const ax = pos[i * 3];
          const ay = pos[i * 3 + 1];
          const az = pos[i * 3 + 2];
          for (let j = i + 1; j < NODE_COUNT && edgeIdx < maxEdges; j++) {
            const dx = ax - pos[j * 3];
            const dy = ay - pos[j * 3 + 1];
            const dz = az - pos[j * 3 + 2];
            if (dx * dx + dy * dy + dz * dz < thresholdSq) {
              const k = edgeIdx * 6;
              lPos[k] = ax;
              lPos[k + 1] = ay;
              lPos[k + 2] = az;
              lPos[k + 3] = pos[j * 3];
              lPos[k + 4] = pos[j * 3 + 1];
              lPos[k + 5] = pos[j * 3 + 2];
              edgeIdx++;
            }
          }
        }
      }
      lineGeo.setDrawRange(0, edgeIdx * 2);
      lineGeo.attributes.position.needsUpdate = true;
    };

    let clockTime = 0;
    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (playingRef.current) {
        clockTime += 0.012;
        outerCore.rotation.y += 0.0035;
        outerCore.rotation.x += 0.0018;
        innerCore.rotation.y -= 0.006;
        innerCore.rotation.z += 0.003;
        updateParticles(clockTime);
      }
      rootGroup.rotation.y += (mouseX * 0.22 - rootGroup.rotation.y) * 0.04;
      rootGroup.rotation.x += (-mouseY * 0.14 - rootGroup.rotation.x) * 0.04;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      particleGeo.dispose();
      particleMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      renderer.dispose();
    };
  }, []);

  const buttonBase = "px-2.5 py-1 rounded text-[11px] font-mono border transition-colors";
  const activeBtn = "border-[#e5a93c]/60 bg-[#e5a93c]/15 text-[#e5a93c]";
  const inactiveBtn = "border-[#222228] bg-[#0a0a0c] text-[#9898a3] hover:text-[#f4f4f0]";

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 overflow-hidden blueprint-grid border-b border-[#222228]"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full z-0 pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0c]/20 via-transparent to-[#0a0a0c] pointer-events-none z-[1]" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full my-auto py-12">
        <div className="max-w-3xl space-y-7">
          <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded border border-[#222228] bg-[#111114]/90 font-mono text-[11px] uppercase tracking-widest text-[#9898a3]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Pune, India &bull; Open for Jan–Jun 2027 Internships &amp; 2027 Roles
          </div>

          <h1 className="font-serif text-5xl sm:text-7xl lg:text-[5.25rem] font-normal tracking-tight text-[#f4f4f0] leading-[0.98]">
            Engineering <span className="italic text-[#e5a93c]">reliable</span>
            <br />
            backend systems &amp; AI agents.
          </h1>

          <p className="text-[#9898a3] text-base sm:text-lg leading-relaxed max-w-2xl">
            I&apos;m <strong className="text-[#f4f4f0] font-medium">Rohit Sarwadikar</strong>, a 7th-semester B.E.
            Computer Engineering undergraduate at SKNCOE (SPPU) with an{" "}
            <strong className="text-[#f4f4f0] font-medium">8.52 CGPA</strong>. I build from first principles—from
            multi-agent threat intelligence RAG pipelines and audio fingerprinting engines to fault-tolerant distributed
            storage in Java and Python.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#e5a93c] hover:bg-[#eab85c] text-[#0a0a0c] font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Explore Systems
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/Rohit025005"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-[#222228] bg-[#111114]/90 hover:border-[#9898a3] text-[#f4f4f0] font-mono text-xs uppercase tracking-wider transition-colors"
            >
              <Github className="w-4 h-4 text-[#e5a93c]" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/rohit-sarwadikar-117234331/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-[#222228] bg-[#111114]/90 hover:border-[#9898a3] text-[#f4f4f0] font-mono text-xs uppercase tracking-wider transition-colors"
            >
              <Linkedin className="w-4 h-4 text-[#9898a3]" />
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => copyEmail(showToast)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-[#222228] bg-[#111114]/90 hover:border-[#9898a3] text-[#f4f4f0] font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[#9898a3]" />
              Copy Email
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#222228] bg-[#111114]/85 backdrop-blur-md rounded px-4 py-3">
          <div className="flex items-center gap-4 font-mono text-[11px] text-[#9898a3]">
            <span className="uppercase tracking-widest text-[#e5a93c]">WebGL Topology</span>
            <span className="hidden sm:inline text-[#222228]">|</span>
            <span>
              Nodes: <strong className="text-[#f4f4f0]">140</strong>
            </span>
            <span>
              Mode: <strong className="text-[#f4f4f0]">{MODE_LABELS[mode]}</strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(Object.keys(MODE_LABELS) as SceneMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`${buttonBase} ${mode === m ? activeBtn : inactiveBtn}`}
              >
                {MODE_LABELS[m]}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#222228] bg-[#0a0a0c] hover:border-[#9898a3] text-[11px] font-mono text-[#f4f4f0] transition-colors ml-1"
            >
              {isPlaying ? <Pause className="w-3 h-3 text-[#e5a93c]" /> : <Play className="w-3 h-3 text-[#e5a93c]" />}
              <span>{isPlaying ? "Pause" : "Resume"}</span>
            </button>
          </div>
        </div>
      </div>

      <div
        className={`fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded border border-[#e5a93c]/50 bg-[#111114] text-[#e5a93c] text-xs font-mono shadow-lg transition-opacity duration-200 ${
          toastVisible ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        role="status"
        aria-live="polite"
      >
        Copied {EMAIL}
      </div>
    </section>
  );
}
