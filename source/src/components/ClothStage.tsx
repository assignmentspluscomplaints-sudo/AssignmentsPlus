"use client";

import { useEffect, useRef } from "react";

interface ClothNode {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface Pulse {
  x: number;
  y: number;
  r: number;
  maxR: number;
  strength: number;
}

/**
 * Interactive Spring-Mass Cloth Fabric Simulation.
 * Move your cursor to billow, ripple, and pull the woven mesh like real silk cloth.
 * Click anywhere to fire a radial #FF7900 shockwave ripple across the fabric.
 * Scrolling tugs the cloth threads according to scroll velocity.
 */
export default function ClothStage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let cols = 0;
    let rows = 0;
    let spacing = 54;
    let nodes: ClothNode[] = [];
    const pulses: Pulse[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      px: -9999,
      py: -9999,
      vx: 0,
      vy: 0,
      active: false,
    };

    let lastScrollY = window.scrollY;
    let scrollVel = 0;
    let time = 0;

    const buildGrid = () => {
      const isMobile = window.innerWidth < 640;
      const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      spacing = isMobile ? 84 : 52;
      cols = Math.ceil(width / spacing) + 3;
      rows = Math.ceil(height / spacing) + 3;
      nodes = [];

      const offsetX = -spacing;
      const offsetY = -spacing;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = offsetX + c * spacing;
          const oy = offsetY + r * spacing;
          nodes.push({ ox, oy, x: ox, y: oy, vx: 0, vy: 0 });
        }
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (!pointer.active) {
        pointer.px = e.clientX;
        pointer.py = e.clientY;
        pointer.active = true;
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const onLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const onDown = (e: PointerEvent) => {
      pulses.push({
        x: e.clientX,
        y: e.clientY,
        r: 12,
        maxR: Math.max(width, height) * 0.72,
        strength: 26,
      });
    };

    const onScroll = () => {
      const nextY = window.scrollY;
      scrollVel += (nextY - lastScrollY) * 0.14;
      scrollVel = Math.max(-28, Math.min(28, scrollVel));
      lastScrollY = nextY;
    };

    buildGrid();
    window.addEventListener("resize", buildGrid);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const stiffness = 0.048;
    const neighborK = 0.09;
    const damping = 0.84;
    const influenceRadius = 185;

    const tick = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      time += 0.018;

      if (pointer.active) {
        pointer.vx = (pointer.x - pointer.px) * 0.65;
        pointer.vy = (pointer.y - pointer.py) * 0.65;
        pointer.px = pointer.x;
        pointer.py = pointer.y;
      } else {
        pointer.vx *= 0.85;
        pointer.vy *= 0.85;
      }

      scrollVel *= 0.86;

      // Update pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        pulses[i].r += 16;
        pulses[i].strength *= 0.945;
        if (pulses[i].r > pulses[i].maxR || pulses[i].strength < 0.35) {
          pulses.splice(i, 1);
        }
      }

      // 1. Apply forces: gentle ambient breeze + cursor cloth tug + pulses + scroll shear + spring back
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const n = nodes[idx];

          // Subtle ambient silk wave
          const waveX = Math.sin(time + r * 0.32 + c * 0.14) * 3.8;
          const waveY = Math.cos(time * 0.85 + c * 0.28 + r * 0.18) * 3.2;

          // Spring restore to rest coordinate
          n.vx += (n.ox + waveX - n.x) * stiffness;
          n.vy += (n.oy + waveY - n.y) * stiffness;

          // Neighbor coupling so waves travel across the cloth!
          if (c > 0) {
            const left = nodes[idx - 1];
            n.vx += (left.x + spacing - n.x) * neighborK;
            n.vy += (left.y - n.y) * neighborK;
          }
          if (c < cols - 1) {
            const right = nodes[idx + 1];
            n.vx += (right.x - spacing - n.x) * neighborK;
            n.vy += (right.y - n.y) * neighborK;
          }
          if (r > 0) {
            const up = nodes[idx - cols];
            n.vx += (up.x - n.x) * neighborK;
            n.vy += (up.y + spacing - n.y) * neighborK;
          }
          if (r < rows - 1) {
            const down = nodes[idx + cols];
            n.vx += (down.x - n.x) * neighborK;
            n.vy += (down.y - spacing - n.y) * neighborK;
          }

          // Scroll wind shear
          if (Math.abs(scrollVel) > 0.05) {
            n.vy -= scrollVel * 0.11 * (0.6 + 0.4 * Math.sin(c * 0.4));
            n.vx += scrollVel * 0.03 * Math.cos(r * 0.35);
          }

          // Cursor cloth push / drape
          if (pointer.active) {
            const dx = n.x - pointer.x;
            const dy = n.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < influenceRadius && dist > 0.01) {
              const f = 1 - dist / influenceRadius;
              const smooth = f * f;
              // Soft radial billow + drag velocity in direction of cursor movement
              n.vx += (dx / dist) * smooth * 5.2 + pointer.vx * smooth * 0.42;
              n.vy += (dy / dist) * smooth * 5.2 + pointer.vy * smooth * 0.42;
            }
          }

          // Click shockwave ripples
          for (let i = 0; i < pulses.length; i++) {
            const p = pulses[i];
            const dx = n.x - p.x;
            const dy = n.y - p.y;
            const dist = Math.hypot(dx, dy);
            const band = Math.abs(dist - p.r);
            if (band < 68 && dist > 0.01) {
              const w = (1 - band / 68) * p.strength;
              n.vx += (dx / dist) * w * 0.42;
              n.vy += (dy / dist) * w * 0.42;
            }
          }
        }
      }

      // 2. Integrate velocities
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.vx *= damping;
        n.vy *= damping;
        n.x += n.vx;
        n.y += n.vy;
      }

      // 3. Draw woven cloth with strain-based #FF7900 orange illumination
      ctx.clearRect(0, 0, width, height);

      // Soft warm orange aura following pointer
      if (pointer.active) {
        const g = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 320);
        g.addColorStop(0, "rgba(255, 121, 0, 0.09)");
        g.addColorStop(0.55, "rgba(255, 121, 0, 0.025)");
        g.addColorStop(1, "rgba(255, 121, 0, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      // Draw horizontal silk warp threads (delicate charcoal + orange under strain!)
      ctx.lineWidth = 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols - 1; c++) {
          const a = nodes[r * cols + c];
          const b = nodes[r * cols + c + 1];
          const strain = Math.min(
            1,
            (Math.hypot(a.x - a.ox, a.y - a.oy) + Math.hypot(b.x - b.ox, b.y - b.oy)) / 40
          );
          if (strain > 0.24) {
            ctx.strokeStyle = `rgba(255, 121, 0, ${(0.12 + strain * 0.42).toFixed(3)})`;
          } else {
            ctx.strokeStyle = `rgba(14, 14, 17, ${(0.045 + strain * 0.08).toFixed(3)})`;
          }
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Draw vertical silk weft threads
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows - 1; r++) {
          const a = nodes[r * cols + c];
          const b = nodes[(r + 1) * cols + c];
          const strain = Math.min(
            1,
            (Math.hypot(a.x - a.ox, a.y - a.oy) + Math.hypot(b.x - b.ox, b.y - b.oy)) / 40
          );
          if (strain > 0.24) {
            ctx.strokeStyle = `rgba(255, 121, 0, ${(0.12 + strain * 0.42).toFixed(3)})`;
          } else {
            ctx.strokeStyle = `rgba(14, 14, 17, ${(0.04 + strain * 0.075).toFixed(3)})`;
          }
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Draw crisp tiny orange knots at stretched intersections
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const disp = Math.hypot(n.x - n.ox, n.y - n.oy);
        if (disp > 11) {
          const alpha = Math.min(0.75, (disp - 11) / 28);
          ctx.fillStyle = `rgba(255, 121, 0, ${alpha.toFixed(3)})`;
          ctx.fillRect(n.x - 1.5, n.y - 1.5, 3, 3);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", buildGrid);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        width: "100vw",
        height: "100vh",
      }}
    />
  );
}
