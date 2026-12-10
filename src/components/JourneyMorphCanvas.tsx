"use client";

import { useEffect, useRef } from "react";

interface Particle3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  seed: number;
}

interface TargetPoint {
  x: number;
  y: number;
  z: number;
  accent: boolean;
}

const COUNT = 1800;

function seededRand(i: number, salt: number) {
  const n = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

// Helper: sample points along a 3D line segment
function sampleLine(
  p1: [number, number, number],
  p2: [number, number, number],
  t: number
): [number, number, number] {
  return [
    p1[0] + (p2[0] - p1[0]) * t,
    p1[1] + (p2[1] - p1[1]) * t,
    p1[2] + (p2[2] - p1[2]) * t,
  ];
}

// Generate deterministic 3D point clouds for each Journey stage
function buildStageTargets(stage: number): TargetPoint[] {
  const pts: TargetPoint[] = [];

  for (let i = 0; i < COUNT; i++) {
    const r1 = seededRand(i, stage * 13 + 1);
    const r2 = seededRand(i, stage * 29 + 2);
    const r3 = seededRand(i, stage * 47 + 3);

    if (stage === 0) {
      // Stage 01: 3D Gated Community Archway + Floating Location Pin
      if (i < COUNT * 0.45) {
        // Floating 3D Location Pin above arch
        const theta = r1 * Math.PI * 2;
        const v = r2;
        if (v < 0.72) {
          // Sphere head of pin
          const phi = Math.acos(2 * (v / 0.72) - 1);
          const rad = 0.42;
          pts.push({
            x: rad * Math.sin(phi) * Math.cos(theta),
            y: -0.58 + rad * Math.cos(phi),
            z: rad * Math.sin(phi) * Math.sin(theta),
            accent: true,
          });
        } else {
          // Tapered bottom cone tip
          const k = (v - 0.72) / 0.28;
          const rad = (1 - k) * 0.36;
          pts.push({
            x: rad * Math.cos(theta),
            y: -0.32 + k * 0.48,
            z: rad * Math.sin(theta),
            accent: true,
          });
        }
      } else {
        // Architectural Twin-Column Gatehouse Base
        const part = i % 5;
        if (part === 0 || part === 1) {
          // Left & Right Columns
          const sign = part === 0 ? -1 : 1;
          pts.push({
            x: sign * (0.68 + (r1 - 0.5) * 0.22),
            y: 0.28 + r2 * 0.68,
            z: (r3 - 0.5) * 0.28,
            accent: false,
          });
        } else if (part === 2) {
          // Top Arch Lintel Beam
          pts.push({
            x: (r1 - 0.5) * 1.68,
            y: 0.22 + (r2 - 0.5) * 0.14,
            z: (r3 - 0.5) * 0.28,
            accent: false,
          });
        } else {
          // Ground Plinth Ring
          const a = r1 * Math.PI * 2;
          const rad = 0.7 + r2 * 0.45;
          pts.push({
            x: rad * Math.cos(a),
            y: 0.96 + (r3 - 0.5) * 0.04,
            z: rad * Math.sin(a) * 0.7,
            accent: r2 > 0.85,
          });
        }
      }
    } else if (stage === 1) {
      // Stage 02: Full 3D Two-Storey Kerala Villa Wireframe
      const edges: [[number, number, number], [number, number, number], boolean][] = [
        // Ground & Upper Floor Boxes
        [[-0.95, 0.75, -0.55], [0.95, 0.75, -0.55], false],
        [[0.95, 0.75, -0.55], [0.95, 0.75, 0.55], false],
        [[0.95, 0.75, 0.55], [-0.95, 0.75, 0.55], false],
        [[-0.95, 0.75, 0.55], [-0.95, 0.75, -0.55], false],
        [[-0.95, 0.12, -0.55], [0.95, 0.12, -0.55], false],
        [[0.95, 0.12, 0.55], [-0.95, 0.12, 0.55], false],
        [[-0.95, 0.75, 0.55], [-0.95, 0.12, 0.55], false],
        [[0.95, 0.75, 0.55], [0.95, 0.12, 0.55], false],
        [[-0.95, 0.75, -0.55], [-0.95, 0.12, -0.55], false],
        [[0.95, 0.75, -0.55], [0.95, 0.12, -0.55], false],
        // Upper Storey Volume
        [[-0.78, 0.12, -0.45], [-0.78, -0.42, -0.45], false],
        [[0.78, 0.12, -0.45], [0.78, -0.42, -0.45], false],
        [[-0.78, 0.12, 0.45], [-0.78, -0.42, 0.45], false],
        [[0.78, 0.12, 0.45], [0.78, -0.42, 0.45], false],
        // Crimson Pitched Gable Roof
        [[-0.92, -0.42, 0.54], [0, -0.96, 0], true],
        [[0.92, -0.42, 0.54], [0, -0.96, 0], true],
        [[-0.92, -0.42, -0.54], [0, -0.96, 0], true],
        [[0.92, -0.42, -0.54], [0, -0.96, 0], true],
        [[-0.92, -0.42, 0.54], [0.92, -0.42, 0.54], true],
        [[-0.92, -0.42, -0.54], [0.92, -0.42, -0.54], true],
        [[-0.92, -0.42, -0.54], [-0.92, -0.42, 0.54], true],
        [[0.92, -0.42, -0.54], [0.92, -0.42, 0.54], true],
        // Balcony Railing & Front Door Accent
        [[-0.35, 0.75, 0.55], [-0.35, 0.34, 0.55], true],
        [[0.05, 0.75, 0.55], [0.05, 0.34, 0.55], true],
        [[-0.35, 0.34, 0.55], [0.05, 0.34, 0.55], true],
      ];
      const e = edges[i % edges.length];
      const [px, py, pz] = sampleLine(e[0], e[1], r1);
      pts.push({
        x: px + (r2 - 0.5) * 0.035,
        y: py + (r3 - 0.5) * 0.035,
        z: pz + (r2 - 0.5) * 0.035,
        accent: e[2],
      });
    } else if (stage === 2) {
      // Stage 03: Verified Cost Sheet & Floating Crimson Seal / Checkmark
      if (i < COUNT * 0.62) {
        // 3D Document Slab + Horizontal Spec Lines
        const isBorder = r3 > 0.68;
        if (isBorder) {
          const edge = i % 4;
          const x = edge === 0 ? -0.68 : edge === 1 ? 0.68 : (r1 - 0.5) * 1.36;
          const y = edge === 2 ? -0.88 : edge === 3 ? 0.88 : (r1 - 0.5) * 1.76;
          pts.push({ x, y, z: (r2 - 0.5) * 0.08, accent: false });
        } else {
          const row = Math.floor(r2 * 5);
          pts.push({
            x: -0.48 + r1 * 0.96,
            y: -0.55 + row * 0.25 + (r3 - 0.5) * 0.03,
            z: 0.04,
            accent: false,
          });
        }
      } else {
        // Raised 3D Crimson Checkmark & Seal in front of sheet
        const isCheck = r3 > 0.45;
        if (isCheck) {
          const [cx, cy, cz] =
            r1 < 0.38
              ? sampleLine([-0.24, 0.12, 0.38], [-0.04, 0.32, 0.38], r1 / 0.38)
              : sampleLine([-0.04, 0.32, 0.38], [0.34, -0.14, 0.38], (r1 - 0.38) / 0.62);
          pts.push({
            x: cx + (r2 - 0.5) * 0.04,
            y: cy + (r2 - 0.5) * 0.04,
            z: cz + (r2 - 0.5) * 0.05,
            accent: true,
          });
        } else {
          const a = r1 * Math.PI * 2;
          const rad = 0.42 + (r2 - 0.5) * 0.05;
          pts.push({
            x: 0.04 + rad * Math.cos(a),
            y: 0.1 + rad * Math.sin(a),
            z: 0.32,
            accent: true,
          });
        }
      }
    } else {
      // Stage 04: 3D Metallic House Key + Crimson Villa Fob
      if (i < COUNT * 0.55) {
        // Key Ring Bow & Shaft
        if (r3 < 0.45) {
          const a = r1 * Math.PI * 2;
          const rad = 0.34 + (r2 - 0.5) * 0.09;
          pts.push({
            x: -0.56 + rad * Math.cos(a),
            y: rad * Math.sin(a),
            z: (r2 - 0.5) * 0.12,
            accent: false,
          });
        } else {
          // Shaft & Key Teeth
          const isTooth = r2 > 0.72;
          pts.push({
            x: -0.22 + r1 * 1.05,
            y: isTooth ? 0.08 + (r2 - 0.72) * 0.9 : (r2 - 0.36) * 0.18,
            z: (r3 - 0.5) * 0.1,
            accent: false,
          });
        }
      } else {
        // Attached 3D Crimson House Fob
        const roof = r3 > 0.55;
        if (roof) {
          const [rx, ry, rz] =
            r1 < 0.5
              ? sampleLine([0.1, 0.25, 0.26], [0.46, -0.08, 0.26], r1 * 2)
              : sampleLine([0.46, -0.08, 0.26], [0.82, 0.25, 0.26], (r1 - 0.5) * 2);
          pts.push({ x: rx, y: ry + (r2 - 0.5) * 0.05, z: rz + (r2 - 0.5) * 0.14, accent: true });
        } else {
          pts.push({
            x: 0.18 + r1 * 0.56,
            y: 0.25 + r2 * 0.46,
            z: 0.26 + (r3 - 0.5) * 0.14,
            accent: true,
          });
        }
      }
    }
  }

  return pts;
}

const STAGE_TARGETS = [0, 1, 2, 3].map(buildStageTargets);

export default function JourneyMorphCanvas({ activeIdx }: { activeIdx: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeIdxRef = useRef(activeIdx);

  useEffect(() => {
    activeIdxRef.current = activeIdx;
  }, [activeIdx]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles: Particle3D[] = Array.from({ length: COUNT }, (_, i) => {
      const t = STAGE_TARGETS[0][i];
      return {
        x: t.x,
        y: t.y,
        z: t.z,
        vx: 0,
        vy: 0,
        vz: 0,
        size: 1.3 + seededRand(i, 99) * 1.4,
        seed: seededRand(i, 77) * Math.PI * 2,
      };
    });

    let rotY = 0.25;
    let pointerX = 0;
    let pointerY = 0;
    let prevStage = 0;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.65;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.45;
    };

    const onLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };

    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", onMove, { passive: true });
    canvas.addEventListener("mouseleave", onLeave);

    const render = (time: number) => {
      const stage = activeIdxRef.current;
      const targets = STAGE_TARGETS[stage];

      // Subtle swirl burst when morphing between stages
      if (stage !== prevStage) {
        for (let i = 0; i < COUNT; i++) {
          const p = particles[i];
          const angle = p.seed + time * 0.001;
          p.vx += Math.cos(angle) * 0.045;
          p.vy += (seededRand(i, 12) - 0.5) * 0.04;
          p.vz += Math.sin(angle) * 0.045;
        }
        prevStage = stage;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      rotY += 0.0045;
      const angleY = rotY + pointerX;
      const angleX = 0.16 + pointerY;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const scale = Math.min(w, h) * 0.38;
      const cx = w * 0.5;
      const cy = h * 0.47;

      const projected: {
        sx: number;
        sy: number;
        z: number;
        r: number;
        accent: boolean;
      }[] = new Array(COUNT);

      for (let i = 0; i < COUNT; i++) {
        const p = particles[i];
        const t = targets[i];

        // Spring physics toward target 3D coordinate
        p.vx = (p.vx + (t.x - p.x) * 0.075) * 0.82;
        p.vy = (p.vy + (t.y - p.y) * 0.075) * 0.82;
        p.vz = (p.vz + (t.z - p.z) * 0.075) * 0.82;

        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        // Ambient micro-drift
        const floatY = Math.sin(time * 0.0018 + p.seed) * 0.012;

        // 3D Rotation (Y then X)
        const rx = p.x * cosY - p.z * sinY;
        const rz1 = p.x * sinY + p.z * cosY;
        const ry = (p.y + floatY) * cosX - rz1 * sinX;
        const rz = (p.y + floatY) * sinX + rz1 * cosX;

        const persp = 3.2 / (3.2 + rz);
        projected[i] = {
          sx: cx + rx * scale * persp,
          sy: cy + ry * scale * persp,
          z: rz,
          r: Math.max(0.9, p.size * persp * dpr * 0.78),
          accent: t.accent,
        };
      }

      // Depth sort back-to-front
      projected.sort((a, b) => b.z - a.z);

      for (let i = 0; i < COUNT; i++) {
        const pt = projected[i];
        const alpha = Math.max(0.24, Math.min(0.96, 0.72 - pt.z * 0.28));
        ctx.fillStyle = pt.accent
          ? `rgba(228, 18, 43, ${alpha})`
          : `rgba(245, 244, 240, ${alpha * 0.88})`;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D morphing architectural particle stage"
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}
