"use client";

import { useEffect, useRef } from "react";
import type { Colorway } from "./colorways";

type Pt = { x: number; y: number; px: number; py: number };

const SUBSTEPS = 6;
const GRAVITY = 0.6; // px per frame^2
const ROPE_POINTS = 26;
const AXLE_RADIUS = 5;
const INK = "#111111";
const ROPE = "#3a3a3a";

type Props = {
  /** Called whenever a fresh diabolo is needed (first load and after every drop). */
  nextColorway: () => Colorway;
  onDrop?: () => void;
  tossRef?: React.MutableRefObject<(() => void) | null>;
  reduceMotion: boolean;
};

export default function DiaboloStage({ nextColorway, onDrop, tossRef, reduceMotion }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cb = useRef({ nextColorway, onDrop });
  cb.current = { nextColorway, onDrop };

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    let W = 0;
    let H = 0;
    let dpr = 1;
    let raf = 0;
    let running = false;
    let frame = 0;

    const hand = { x: 0, y: 0 };
    const handPrev = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let sep = 120;
    let sepTarget = 120;
    let ropeLen = 300;
    let interacted = false;

    const rope: Pt[] = [];
    const dia: Pt = { x: 0, y: 0, px: 0, py: 0 };
    let colorway = cb.current.nextColorway();
    let spin = 0.22;
    let angle = 0;
    let lastContact = -999;
    let airborne = false;
    let droppedAt = -1;

    const scale = () => Math.min(1.2, Math.max(0.78, W / 500));
    const homeX = () => W / 2;
    const homeY = () => H * 0.42;
    const baseSep = () => 125 * scale();

    function resetRope() {
      rope.length = 0;
      for (let i = 0; i < ROPE_POINTS; i++) {
        const t = i / (ROPE_POINTS - 1);
        const x = hand.x - sep + t * sep * 2;
        const y = hand.y + Math.sin(t * Math.PI) * 40;
        rope.push({ x, y, px: x, py: y });
      }
    }

    function place(fromAbove: boolean) {
      dia.x = hand.x;
      dia.y = fromAbove ? Math.max(20, hand.y - 180) : hand.y + 30;
      dia.px = dia.x;
      dia.py = dia.y;
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const first = W === 0;
      W = rect.width;
      H = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      sep = sepTarget = baseSep();
      ropeLen = 310 * scale();
      if (first || !interacted) {
        hand.x = target.x = handPrev.x = homeX();
        hand.y = target.y = handPrev.y = homeY();
        resetRope();
        place(false);
        // Let the string settle so the first frame isn't mid-bounce.
        for (let i = 0; i < 90; i++) step();
      }
      if (!running) draw();
    }

    function toss() {
      if (frame - lastContact > 6 || airborne) return;
      interacted = true;
      const h = Math.max(110, Math.min(H * 0.55, hand.y - 50));
      const v = Math.sqrt(2 * GRAVITY * h) / SUBSTEPS;
      const hvx = (hand.x - handPrev.x) * 0.5;
      dia.px = dia.x - hvx / SUBSTEPS;
      dia.py = dia.y + v;
      airborne = true;
      sepTarget = baseSep() * 1.25;
      setTimeout(() => (sepTarget = baseSep()), 160);
      spin = Math.min(spin + 0.08, 0.6);
    }
    if (tossRef) tossRef.current = toss;

    function setTarget(clientX: number, clientY: number) {
      const r = canvas.getBoundingClientRect();
      const s = scale();
      const x = clientX - r.left;
      const y = clientY - r.top;
      target.x = Math.min(W - 140 * s, Math.max(140 * s, x));
      target.y = Math.min(H - 160 * s, Math.max(H * 0.22, y));
    }
    function onMove(e: PointerEvent) {
      interacted = true;
      setTarget(e.clientX, e.clientY);
    }
    function onDown(e: PointerEvent) {
      interacted = true;
      setTarget(e.clientX, e.clientY);
      toss();
    }

    function solveRope() {
      const segLen = ropeLen / (ROPE_POINTS - 1);
      for (let it = 0; it < 4; it++) {
        rope[0].x = hand.x - sep;
        rope[0].y = hand.y;
        const last = rope[ROPE_POINTS - 1];
        last.x = hand.x + sep;
        last.y = hand.y;
        for (let i = 0; i < ROPE_POINTS - 1; i++) {
          const a = rope[i];
          const b = rope[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 0.0001;
          if (d <= segLen) continue; // string only resists stretching
          const diff = (d - segLen) / d;
          const wa = i === 0 ? 0 : 0.5;
          const wb = i + 1 === ROPE_POINTS - 1 ? 0 : 0.5;
          const sum = wa + wb || 1;
          a.x += dx * diff * (wa / sum);
          a.y += dy * diff * (wa / sum);
          b.x -= dx * diff * (wb / sum);
          b.y -= dy * diff * (wb / sum);
        }
      }
    }

    function collide(): boolean {
      let hit = false;
      for (let i = 0; i < ROPE_POINTS - 1; i++) {
        const a = rope[i];
        const b = rope[i + 1];
        const abx = b.x - a.x;
        const aby = b.y - a.y;
        const len2 = abx * abx + aby * aby || 0.0001;
        let t = ((dia.x - a.x) * abx + (dia.y - a.y) * aby) / len2;
        t = Math.max(0, Math.min(1, t));
        const cx = a.x + abx * t;
        const cy = a.y + aby * t;
        let nx = dia.x - cx;
        let ny = dia.y - cy;
        const dist = Math.hypot(nx, ny);
        if (dist >= AXLE_RADIUS) continue;
        if (dist < 0.0001) {
          nx = 0;
          ny = -1;
        } else {
          nx /= dist;
          ny /= dist;
        }
        if (ny > 0) {
          // The diabolo always sits on top of the string.
          nx = -nx;
          ny = -ny;
        }
        const pen = AXLE_RADIUS - dist;
        dia.x += nx * pen * 0.35;
        dia.y += ny * pen * 0.35;
        const r = pen * 0.65;
        if (i > 0) {
          a.x -= nx * r * (1 - t);
          a.y -= ny * r * (1 - t);
        }
        if (i + 1 < ROPE_POINTS - 1) {
          b.x -= nx * r * t;
          b.y -= ny * r * t;
        }
        hit = true;
      }
      return hit;
    }

    function step() {
      frame++;
      handPrev.x = hand.x;
      handPrev.y = hand.y;

      if (!interacted) {
        const t = frame / 60;
        target.x = homeX() + Math.sin(t * 0.7) * 40 * scale();
        target.y = homeY() + Math.sin(t * 1.4) * 10;
      }
      hand.x += (target.x - hand.x) * 0.2;
      hand.y += (target.y - hand.y) * 0.2;
      sep += (sepTarget - sep) * 0.35;

      const g = GRAVITY / (SUBSTEPS * SUBSTEPS);
      let contact = false;
      for (let s = 0; s < SUBSTEPS; s++) {
        for (let i = 1; i < ROPE_POINTS - 1; i++) {
          const p = rope[i];
          const vx = (p.x - p.px) * 0.985;
          const vy = (p.y - p.py) * 0.985;
          p.px = p.x;
          p.py = p.y;
          p.x += vx;
          p.y += vy + g;
        }
        const vx = (dia.x - dia.px) * 0.999;
        const vy = dia.y - dia.py;
        dia.px = dia.x;
        dia.py = dia.y;
        dia.x += vx;
        dia.y += vy + g * 1.1;
        solveRope();
        if (collide()) contact = true;
        solveRope();
      }

      if (contact) {
        dia.px += (dia.x - dia.px) * 0.04; // a little friction along the string
        if (airborne && dia.y - dia.py > -0.2) airborne = false;
        lastContact = frame;
        // Pulling the sticks sideways spins it up, like the real thing.
        spin = Math.min(0.6, spin + Math.abs(hand.x - handPrev.x) * 0.0025);
      }
      spin = Math.max(0.05, spin * 0.9985);
      angle += spin;

      const lost = dia.y > H + 120 || dia.x < -120 || dia.x > W + 120;
      if (lost && droppedAt < 0) {
        droppedAt = frame;
        airborne = false;
        cb.current.onDrop?.();
      }
      if (droppedAt >= 0 && frame - droppedAt > 40) {
        droppedAt = -1;
        colorway = cb.current.nextColorway();
        place(true);
        airborne = true;
        spin = 0.22;
      }
    }

    function cupGradient(R: number) {
      const grd = ctx.createLinearGradient(0, -R, 0, R);
      const stops = colorway.cup;
      stops.forEach((c, i) => grd.addColorStop(i / (stops.length - 1), c));
      return grd;
    }

    function drawStick(tip: { x: number; y: number }, dir: number) {
      const s = scale();
      const gx = tip.x + dir * 46 * s;
      const gy = tip.y + 150 * s;
      ctx.lineCap = "round";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.6 * s;
      ctx.beginPath();
      ctx.moveTo(tip.x, tip.y);
      ctx.lineTo(gx, gy);
      ctx.stroke();
      ctx.lineWidth = 7 * s;
      ctx.beginPath();
      ctx.moveTo(tip.x + dir * 35 * s, tip.y + 114 * s);
      ctx.lineTo(gx, gy);
      ctx.stroke();
    }

    function drawCup(dir: number, R: number, Wc: number, s: number) {
      const ax = 4 * s * dir;
      const rx = (4 * s + Wc) * dir;
      const axR = 5 * s;
      ctx.beginPath();
      ctx.moveTo(ax, -axR);
      ctx.lineTo(rx, -R);
      ctx.lineTo(rx, R);
      ctx.lineTo(ax, axR);
      ctx.closePath();
      ctx.fillStyle = cupGradient(R);
      ctx.fill();

      // Soft bands that sweep across the cup as it spins. Kept faint for a matte look.
      ctx.save();
      ctx.clip();
      for (let k = 0; k < 6; k++) {
        const th = angle + (k * Math.PI) / 3;
        const c = Math.cos(th);
        if (c < 0) continue;
        const sn = Math.sin(th);
        ctx.strokeStyle = k % 2 ? "rgba(0,0,0,0.10)" : "rgba(255,255,255,0.16)";
        ctx.lineWidth = (2 + c * 6) * s;
        ctx.beginPath();
        ctx.moveTo(ax, sn * axR);
        ctx.lineTo(rx, sn * R);
        ctx.stroke();
      }
      ctx.restore();

      ctx.beginPath();
      ctx.ellipse(rx, 0, 7 * s, R, 0, 0, Math.PI * 2);
      ctx.fillStyle = colorway.rim;
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(rx, 0, 4 * s, R - 5 * s, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0,0,0,0.25)";
      ctx.fill();
    }

    function draw() {
      if (!rope.length) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const s = scale();

      drawStick(rope[0], -1);
      drawStick(rope[ROPE_POINTS - 1], 1);

      ctx.strokeStyle = ROPE;
      ctx.lineWidth = 1.2;
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(rope[0].x, rope[0].y);
      for (let i = 1; i < ROPE_POINTS; i++) ctx.lineTo(rope[i].x, rope[i].y);
      ctx.stroke();

      const R = 36 * s;
      const Wc = 40 * s;
      const tilt = Math.max(-0.35, Math.min(0.35, (dia.x - dia.px) * 0.06));
      ctx.save();
      ctx.translate(dia.x, dia.y - 1);
      ctx.rotate(tilt);
      drawCup(-1, R, Wc, s);
      drawCup(1, R, Wc, s);
      ctx.fillStyle = "#8A8F94";
      ctx.fillRect(-5 * s, -5 * s, 10 * s, 10 * s);
      ctx.restore();
    }

    function loop() {
      step();
      draw();
      raf = requestAnimationFrame(loop);
    }
    function start() {
      if (running || reduceMotion) return;
      running = true;
      raf = requestAnimationFrame(loop);
    }
    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let io: IntersectionObserver | null = null;
    if (reduceMotion) {
      interacted = true;
      draw();
    } else {
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerdown", onDown);
      // Only simulate while the stage is on screen.
      io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
      io.observe(canvas);
    }

    return () => {
      stop();
      ro.disconnect();
      io?.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      if (tossRef) tossRef.current = null;
    };
  }, [tossRef, reduceMotion]);

  return <canvas ref={canvasRef} className="stage-canvas" aria-hidden="true" />;
}
