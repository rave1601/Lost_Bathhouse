"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import { CleaningRoomArtwork } from "@/components/scenes/CleaningRoomArtwork";
import type { VisitorState } from "@/types/story";

type Point = { x: number; y: number };
type StrokeSegment = { from: Point; to: Point; radius: number };
type ActivePointer = { id: number; lastPoint: Point | null };
type Particle = { x: number; y: number; vx: number; vy: number; age: number; lifetime: number; size: number };
type SectionId = "crown" | "left" | "right" | "belly";
type PointerHandlers = {
  down: (event: ReactPointerEvent<HTMLCanvasElement>) => void;
  move: (event: ReactPointerEvent<HTMLCanvasElement>) => void;
  end: (event: ReactPointerEvent<HTMLCanvasElement>) => void;
};

const DESIGN_SIZE = 600;
const BRUSH_RADIUS = 43;
const PROGRESS_SAMPLE_SIZE = 128;

const sections: { id: SectionId; label: string; description: string }[] = [
  { id: "crown", label: "Crown", description: "Scrub the crown of the Sootling" },
  { id: "left", label: "Left side", description: "Scrub the left side of the Sootling" },
  { id: "right", label: "Right side", description: "Scrub the right side of the Sootling" },
  { id: "belly", label: "Belly", description: "Scrub the belly of the Sootling" },
];

const keyboardScrubs: Record<SectionId, Point[][]> = {
  crown: [
    [{ x: 178, y: 177 }, { x: 422, y: 177 }],
    [{ x: 160, y: 216 }, { x: 440, y: 216 }],
    [{ x: 154, y: 254 }, { x: 446, y: 254 }],
    [{ x: 176, y: 292 }, { x: 424, y: 292 }],
  ],
  left: [
    [{ x: 164, y: 230 }, { x: 164, y: 438 }],
    [{ x: 202, y: 232 }, { x: 202, y: 460 }],
    [{ x: 240, y: 250 }, { x: 240, y: 475 }],
  ],
  right: [
    [{ x: 360, y: 250 }, { x: 360, y: 475 }],
    [{ x: 398, y: 232 }, { x: 398, y: 460 }],
    [{ x: 436, y: 230 }, { x: 436, y: 438 }],
  ],
  belly: [
    [{ x: 174, y: 382 }, { x: 426, y: 382 }],
    [{ x: 160, y: 420 }, { x: 440, y: 420 }],
    [{ x: 178, y: 458 }, { x: 422, y: 458 }],
    [{ x: 212, y: 492 }, { x: 388, y: 492 }],
  ],
};

function createSootlingPath() {
  const path = new Path2D();
  path.moveTo(299, 148);
  path.bezierCurveTo(337, 132, 370, 146, 391, 171);
  path.bezierCurveTo(434, 179, 455, 218, 448, 254);
  path.bezierCurveTo(481, 285, 471, 333, 449, 360);
  path.bezierCurveTo(467, 397, 451, 435, 421, 452);
  path.bezierCurveTo(408, 489, 365, 508, 330, 492);
  path.bezierCurveTo(301, 520, 258, 516, 235, 491);
  path.bezierCurveTo(193, 503, 153, 478, 153, 443);
  path.bezierCurveTo(119, 422, 123, 375, 148, 350);
  path.bezierCurveTo(122, 315, 132, 274, 157, 251);
  path.bezierCurveTo(147, 211, 183, 176, 222, 174);
  path.bezierCurveTo(244, 151, 271, 143, 299, 148);
  path.closePath();
  return path;
}

function drawSootling(ctx: CanvasRenderingContext2D, path: Path2D, happy: boolean) {
  ctx.clearRect(0, 0, DESIGN_SIZE, DESIGN_SIZE);
  const shadow = ctx.createRadialGradient(302, 498, 18, 302, 498, 188);
  shadow.addColorStop(0, "rgba(5, 11, 15, .48)");
  shadow.addColorStop(1, "rgba(5, 11, 15, 0)");
  ctx.fillStyle = shadow;
  ctx.beginPath(); ctx.ellipse(302, 491, 190, 36, 0, 0, Math.PI * 2); ctx.fill();

  ctx.save();
  ctx.fillStyle = "rgba(14, 22, 27, .98)";
  ctx.strokeStyle = "rgba(121, 139, 111, .35)";
  ctx.lineWidth = 4; ctx.fill(path); ctx.stroke(path); ctx.clip(path);
  const body = ctx.createRadialGradient(250, 214, 12, 302, 330, 253);
  body.addColorStop(0, "#394641"); body.addColorStop(.48, "#273431"); body.addColorStop(1, "#111b21");
  ctx.fillStyle = body; ctx.fill(path);
  const sheen = ctx.createRadialGradient(250, 220, 4, 252, 222, 134);
  sheen.addColorStop(0, "rgba(174, 190, 143, .14)"); sheen.addColorStop(1, "rgba(174, 190, 143, 0)");
  ctx.fillStyle = sheen; ctx.fillRect(120, 130, 360, 250);
  if (happy) {
    ctx.fillStyle = "rgba(154, 183, 130, .24)";
    ctx.beginPath(); ctx.ellipse(226, 342, 27, 13, -.16, 0, Math.PI * 2); ctx.ellipse(374, 342, 27, 13, .16, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  ctx.fillStyle = "#35483b"; ctx.strokeStyle = "rgba(132, 155, 104, .55)"; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(214, 186); ctx.quadraticCurveTo(181, 141, 200, 126); ctx.quadraticCurveTo(226, 149, 233, 181); ctx.closePath();
  ctx.moveTo(380, 183); ctx.quadraticCurveTo(416, 141, 430, 158); ctx.quadraticCurveTo(418, 184, 390, 198); ctx.closePath();
  ctx.fill(); ctx.stroke();

  const drawEye = (x: number, y: number) => {
    ctx.save(); ctx.shadowColor = "rgba(249, 204, 116, .9)"; ctx.shadowBlur = happy ? 27 : 19;
    if (happy) {
      ctx.beginPath(); ctx.arc(x, y + 3, 15, Math.PI * 1.08, Math.PI * 1.92); ctx.lineWidth = 6; ctx.strokeStyle = "#f2d58d"; ctx.stroke();
    } else {
      ctx.fillStyle = "#f1c46e"; ctx.beginPath(); ctx.ellipse(x, y, 11, 15, 0, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0; ctx.fillStyle = "#30312b"; ctx.beginPath(); ctx.ellipse(x + 2, y + 2, 4, 7, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };
  drawEye(245, 309); drawEye(357, 309);

  ctx.save(); ctx.strokeStyle = happy ? "#a7bd8c" : "rgba(139, 156, 127, .7)"; ctx.lineWidth = happy ? 6 : 4; ctx.lineCap = "round"; ctx.beginPath();
  if (happy) { ctx.moveTo(274, 360); ctx.quadraticCurveTo(300, 385, 327, 359); }
  else { ctx.moveTo(285, 367); ctx.quadraticCurveTo(300, 361, 315, 367); }
  ctx.stroke(); ctx.restore();
  if (happy) {
    ctx.fillStyle = "rgba(246, 218, 145, .85)";
    [[211, 278], [394, 277], [300, 215]].forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill(); });
  }
}

function drawGrime(ctx: CanvasRenderingContext2D, path: Path2D) {
  ctx.save(); ctx.clip(path); ctx.fillStyle = "rgba(106, 82, 48, .88)"; ctx.fillRect(100, 110, 400, 430);
  const mudPatches = [
    [203, 228, 62, 44, -.3], [356, 220, 51, 33, .22], [276, 271, 48, 37, -.18], [397, 320, 59, 48, .38],
    [200, 348, 47, 60, -.2], [318, 389, 72, 43, .12], [242, 445, 58, 34, .32], [371, 438, 42, 31, -.3], [305, 187, 30, 22, .1],
  ];
  mudPatches.forEach(([x, y, rx, ry, rotation], index) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rotation);
    ctx.fillStyle = index % 2 ? "rgba(58, 54, 37, .67)" : "rgba(133, 102, 54, .72)";
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(197, 165, 97, .22)"; ctx.beginPath(); ctx.ellipse(-rx * .2, -ry * .28, rx * .38, ry * .19, -.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  });
  ctx.strokeStyle = "rgba(77, 128, 76, .92)"; ctx.lineWidth = 19; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(194, 205); ctx.bezierCurveTo(238, 231, 181, 268, 224, 299); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(390, 257); ctx.bezierCurveTo(351, 289, 430, 315, 384, 348); ctx.stroke();
  ctx.lineWidth = 9; ctx.strokeStyle = "rgba(139, 164, 99, .8)";
  ctx.beginPath(); ctx.moveTo(270, 414); ctx.quadraticCurveTo(328, 384, 360, 423); ctx.stroke();
  for (let index = 0; index < 38; index += 1) {
    const x = 151 + ((index * 71) % 298); const y = 177 + ((index * 47) % 286); const radius = 2 + (index % 4);
    ctx.fillStyle = index % 3 ? "rgba(32, 43, 38, .55)" : "rgba(189, 158, 93, .38)";
    ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function CleaningGame({ visitor, onContinue }: { visitor: VisitorState; onContinue: () => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cleanCanvasRef = useRef<HTMLCanvasElement>(null);
  const grimeCanvasRef = useRef<HTMLCanvasElement>(null);
  const effectsCanvasRef = useRef<HTMLCanvasElement>(null);
  const metricsRef = useRef({ width: 0, height: 0, dpr: 1, scale: 1, offsetX: 0, offsetY: 0 });
  const strokesRef = useRef<StrokeSegment[]>([]);
  const activePointerRef = useRef<ActivePointer | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const initialDirtRef = useRef(0);
  const completeRef = useRef(false);
  const animationFrameRef = useRef<number | null>(null);
  const progressFrameRef = useRef<number | null>(null);
  const pointerHandlersRef = useRef<PointerHandlers>({ down: () => {}, move: () => {}, end: () => {} });
  const actionsRef = useRef<{ reset: () => void; cleanSection: (section: SectionId) => void }>({
    reset: () => {},
    cleanSection: (section) => { void section; },
  });
  const [cleanliness, setCleanliness] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [cleanedSections, setCleanedSections] = useState<SectionId[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    const cleanCanvas = cleanCanvasRef.current;
    const grimeCanvas = grimeCanvasRef.current;
    const effectsCanvas = effectsCanvasRef.current;
    if (!stage || !cleanCanvas || !grimeCanvas || !effectsCanvas) return;
    const cleanCtx = cleanCanvas.getContext("2d");
    const grimeCtx = grimeCanvas.getContext("2d");
    const effectsCtx = effectsCanvas.getContext("2d");
    const sampleCanvas = document.createElement("canvas");
    sampleCanvas.width = PROGRESS_SAMPLE_SIZE; sampleCanvas.height = PROGRESS_SAMPLE_SIZE;
    const sampleCtx = sampleCanvas.getContext("2d", { willReadFrequently: true });
    const hitCanvas = document.createElement("canvas");
    hitCanvas.width = DESIGN_SIZE; hitCanvas.height = DESIGN_SIZE;
    const hitCtx = hitCanvas.getContext("2d");
    if (!cleanCtx || !grimeCtx || !effectsCtx || !sampleCtx || !hitCtx) return;
    const stageElement = stage as HTMLDivElement;
    const cleanCanvasElement = cleanCanvas as HTMLCanvasElement;
    const grimeCanvasElement = grimeCanvas as HTMLCanvasElement;
    const effectsCanvasElement = effectsCanvas as HTMLCanvasElement;
    const cleanContext = cleanCtx as CanvasRenderingContext2D;
    const grimeContext = grimeCtx as CanvasRenderingContext2D;
    const effectsContext = effectsCtx as CanvasRenderingContext2D;
    const sampleContext = sampleCtx as CanvasRenderingContext2D;
    const hitContext = hitCtx as CanvasRenderingContext2D;
    const bodyPath = createSootlingPath();

    function transform(ctx: CanvasRenderingContext2D) {
      const { dpr, scale, offsetX, offsetY } = metricsRef.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.translate(offsetX, offsetY); ctx.scale(scale, scale);
    }

    function applyErase(segment: StrokeSegment) {
      ctxSaveErase();
      grimeContext.lineCap = "round"; grimeContext.lineJoin = "round"; grimeContext.lineWidth = segment.radius * 2;
      if (segment.from.x === segment.to.x && segment.from.y === segment.to.y) {
        grimeContext.beginPath(); grimeContext.arc(segment.from.x, segment.from.y, segment.radius, 0, Math.PI * 2); grimeContext.fill();
      } else {
        grimeContext.beginPath(); grimeContext.moveTo(segment.from.x, segment.from.y); grimeContext.lineTo(segment.to.x, segment.to.y); grimeContext.stroke();
      }
      grimeContext.restore();
    }

    function ctxSaveErase() {
      grimeContext.save(); transform(grimeContext); grimeContext.globalCompositeOperation = "destination-out"; grimeContext.globalAlpha = 1;
      grimeContext.fillStyle = "rgba(0,0,0,1)"; grimeContext.strokeStyle = "rgba(0,0,0,1)";
    }

    function readDirtyCount() {
      sampleContext.clearRect(0, 0, PROGRESS_SAMPLE_SIZE, PROGRESS_SAMPLE_SIZE);
      sampleContext.drawImage(grimeCanvasElement, 0, 0, PROGRESS_SAMPLE_SIZE, PROGRESS_SAMPLE_SIZE);
      const pixels = sampleContext.getImageData(0, 0, PROGRESS_SAMPLE_SIZE, PROGRESS_SAMPLE_SIZE).data;
      let count = 0;
      for (let index = 3; index < pixels.length; index += 4) if (pixels[index] > 12) count += 1;
      return count;
    }

    function sampleProgress() {
      if (completeRef.current) { setCleanliness(100); return; }
      if (!initialDirtRef.current) return;
      const remaining = readDirtyCount();
      const percent = Math.max(0, Math.min(100, Math.round(((initialDirtRef.current - remaining) / initialDirtRef.current) * 100)));
      setCleanliness((current) => current === percent ? current : percent);
      if (percent >= 90) {
        completeRef.current = true; setIsComplete(true); setCleanliness(100);
        cleanContext.setTransform(metricsRef.current.dpr, 0, 0, metricsRef.current.dpr, 0, 0);
        cleanContext.clearRect(0, 0, metricsRef.current.width, metricsRef.current.height); transform(cleanContext);
        drawSootling(cleanContext, bodyPath, true);
      }
    }

    function scheduleProgress() {
      if (progressFrameRef.current !== null) return;
      progressFrameRef.current = window.requestAnimationFrame(() => { progressFrameRef.current = null; sampleProgress(); });
    }

    function redraw() {
      const bounds = stageElement.getBoundingClientRect();
      const width = Math.max(1, bounds.width); const height = Math.max(1, bounds.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const scale = Math.min(width / DESIGN_SIZE, height / DESIGN_SIZE);
      const offsetX = (width - DESIGN_SIZE * scale) / 2; const offsetY = (height - DESIGN_SIZE * scale) / 2;
      metricsRef.current = { width, height, dpr, scale, offsetX, offsetY };
      [cleanCanvasElement, grimeCanvasElement, effectsCanvasElement].forEach((canvas) => { canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr); });

      cleanContext.setTransform(dpr, 0, 0, dpr, 0, 0); cleanContext.clearRect(0, 0, width, height); transform(cleanContext); drawSootling(cleanContext, bodyPath, completeRef.current);
      grimeContext.setTransform(dpr, 0, 0, dpr, 0, 0); grimeContext.clearRect(0, 0, width, height); transform(grimeContext); drawGrime(grimeContext, bodyPath);
      initialDirtRef.current = readDirtyCount();
      strokesRef.current.forEach(applyErase);
      effectsContext.setTransform(dpr, 0, 0, dpr, 0, 0); effectsContext.clearRect(0, 0, width, height);
      scheduleProgress();
    }

    function pointFromEvent(event: ReactPointerEvent<HTMLCanvasElement>): Point {
      const rect = grimeCanvasElement.getBoundingClientRect(); const { scale, offsetX, offsetY } = metricsRef.current;
      return { x: (event.clientX - rect.left - offsetX) / scale, y: (event.clientY - rect.top - offsetY) / scale };
    }

    function isOnCreature(point: Point) { return hitContext.isPointInPath(bodyPath, point.x, point.y); }

    function addParticleSplash(point: Point) {
      const { scale, offsetX, offsetY } = metricsRef.current;
      const x = offsetX + point.x * scale; const y = offsetY + point.y * scale;
      for (let index = 0; index < 3; index += 1) {
        particlesRef.current.push({ x, y, vx: (Math.random() - .5) * 2.4, vy: -1 - Math.random() * 1.5, age: 0, lifetime: .35 + Math.random() * .28, size: 2 + Math.random() * 2.4 });
      }
      if (particlesRef.current.length > 120) particlesRef.current.splice(0, particlesRef.current.length - 120);
      if (animationFrameRef.current === null) animationFrameRef.current = window.requestAnimationFrame(animateParticles);
    }

    function animateParticles() {
      animationFrameRef.current = null;
      const { width, height, dpr } = metricsRef.current;
      effectsContext.setTransform(dpr, 0, 0, dpr, 0, 0); effectsContext.clearRect(0, 0, width, height);
      particlesRef.current = particlesRef.current.filter((particle) => {
        particle.age += 1 / 60; particle.x += particle.vx; particle.y += particle.vy; particle.vy += .025;
        const opacity = Math.max(0, 1 - particle.age / particle.lifetime);
        if (!opacity) return false;
        effectsContext.globalAlpha = opacity * .78; effectsContext.fillStyle = "#d6ead7";
        effectsContext.beginPath(); effectsContext.ellipse(particle.x, particle.y, particle.size * .72, particle.size, -.35, 0, Math.PI * 2); effectsContext.fill(); effectsContext.globalAlpha = 1;
        return true;
      });
      if (particlesRef.current.length) animationFrameRef.current = window.requestAnimationFrame(animateParticles);
    }

    function scrubSection(section: SectionId) {
      if (completeRef.current) return;
      keyboardScrubs[section].forEach((points) => {
        for (let index = 1; index < points.length; index += 1) {
          const segment = { from: points[index - 1], to: points[index], radius: BRUSH_RADIUS };
          strokesRef.current.push(segment); applyErase(segment);
        }
      });
      setCleanedSections((current) => current.includes(section) ? current : [...current, section]);
      addParticleSplash({ x: 300, y: 330 }); scheduleProgress();
    }

    function reset() {
      strokesRef.current = []; particlesRef.current = []; activePointerRef.current = null; completeRef.current = false;
      if (animationFrameRef.current !== null) window.cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
      setCleanliness(0); setIsComplete(false); setCleanedSections([]); redraw();
    }

    pointerHandlersRef.current = {
      down(event) {
        if (completeRef.current || !event.isPrimary || (event.pointerType !== "touch" && event.button !== 0) || activePointerRef.current) return;
        const point = pointFromEvent(event);
        if (!isOnCreature(point)) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        activePointerRef.current = { id: event.pointerId, lastPoint: point };
        const dot = { from: point, to: point, radius: BRUSH_RADIUS };
        strokesRef.current.push(dot); applyErase(dot); addParticleSplash(point); scheduleProgress();
      },
      move(event) {
        const active = activePointerRef.current;
        if (completeRef.current || !active || active.id !== event.pointerId) return;
        const point = pointFromEvent(event);
        if (!isOnCreature(point)) { active.lastPoint = null; return; }
        if (!active.lastPoint) {
          const dot = { from: point, to: point, radius: BRUSH_RADIUS };
          strokesRef.current.push(dot); applyErase(dot); scheduleProgress();
        } else {
          const distance = Math.hypot(point.x - active.lastPoint.x, point.y - active.lastPoint.y);
          if (distance > .5) {
            const segment = { from: active.lastPoint, to: point, radius: BRUSH_RADIUS };
            strokesRef.current.push(segment); applyErase(segment); scheduleProgress();
            if (distance > 25) addParticleSplash(point);
          }
        }
        active.lastPoint = point;
      },
      end(event) { if (activePointerRef.current?.id === event.pointerId) activePointerRef.current = null; },
    };
    actionsRef.current = { reset, cleanSection: scrubSection };

    const observer = new ResizeObserver(redraw);
    observer.observe(stageElement); window.addEventListener("resize", redraw); redraw();
    return () => {
      observer.disconnect(); window.removeEventListener("resize", redraw);
      if (animationFrameRef.current !== null) window.cancelAnimationFrame(animationFrameRef.current);
      if (progressFrameRef.current !== null) window.cancelAnimationFrame(progressFrameRef.current);
      animationFrameRef.current = null; progressFrameRef.current = null; particlesRef.current = [];
      activePointerRef.current = null; strokesRef.current = [];
      pointerHandlersRef.current = { down: () => {}, move: () => {}, end: () => {} };
      actionsRef.current = { reset: () => {}, cleanSection: () => {} };
      cleanCanvasElement.width = 0; cleanCanvasElement.height = 0;
      grimeCanvasElement.width = 0; grimeCanvasElement.height = 0;
      effectsCanvasElement.width = 0; effectsCanvasElement.height = 0;
      sampleCanvas.width = 0; sampleCanvas.height = 0;
      hitCanvas.width = 0; hitCanvas.height = 0;
    };
  }, []);

  return (
    <section className={`cleaning-game-scene${isComplete ? " is-complete" : ""}`} role="region" aria-labelledby="cleaning-game-title" data-story-scene tabIndex={-1}>
      <CleaningRoomArtwork />
      <header className="cleaning-game-heading">
        <p><Sparkles size={14} aria-hidden="true" /> Bathhouse shift · Task 01</p>
        <h1 id="cleaning-game-title">Give the Sootling a scrub.</h1>
      </header>

      <div className="cleaning-game-topline">
        <p className="scrub-instruction"><span aria-hidden="true">✦</span> Drag the sponge over the muddy spirit.</p>
        <div className="cleanliness-meter">
          <div className="meter-label"><span>Cleanliness</span><strong>{cleanliness}%</strong></div>
          <div className="meter-track" role="progressbar" aria-label="Sootling cleanliness" aria-valuemin={0} aria-valuemax={100} aria-valuenow={cleanliness}><span style={{ width: `${cleanliness}%` }} /></div>
        </div>
      </div>

      <div className="cleaning-game-stage" ref={stageRef} role="group" aria-label="The Sootling is a round shadow spirit covered in swamp grime. Scrub to clean it." aria-describedby="keyboard-cleaning-instructions">
        <span className="sr-only" id="keyboard-cleaning-instructions">Use the scrub buttons below to clean predefined sections with a keyboard, or drag the sponge over the creature with a pointer.</span>
        <canvas ref={cleanCanvasRef} className="sootling-clean-canvas" aria-hidden="true" />
        <canvas ref={grimeCanvasRef} className={`sootling-grime-canvas${isComplete ? " grime-cleared" : ""}`} aria-hidden="true" onPointerDown={(event) => pointerHandlersRef.current.down(event)} onPointerMove={(event) => pointerHandlersRef.current.move(event)} onPointerUp={(event) => pointerHandlersRef.current.end(event)} onPointerCancel={(event) => pointerHandlersRef.current.end(event)} onLostPointerCapture={(event) => pointerHandlersRef.current.end(event)} />
        <canvas ref={effectsCanvasRef} className="sootling-effects-canvas" aria-hidden="true" />
      </div>

      <div className="cleaning-game-dock">
        <div className="keyboard-scrub-tools">
          <p><span className="dock-hint-desktop">Scrub a section</span><span className="dock-hint-mobile">Drag a finger or use a section button</span></p>
          <div className="scrub-section-buttons">
            {sections.map((section) => (
              <button key={section.id} className="scrub-section-button" type="button" onClick={() => actionsRef.current.cleanSection(section.id)} aria-label={section.description} aria-pressed={cleanedSections.includes(section.id)} disabled={isComplete || cleanedSections.includes(section.id)}>
                <span>{section.label}</span>{cleanedSections.includes(section.id) && <span className="section-check" aria-hidden="true">✓</span>}
              </button>
            ))}
          </div>
        </div>
        <div className="cleaning-game-actions">
          <span className="game-tip">{visitor.name}, a good scrub needs a little elbow grease.</span>
          <button className="game-reset-button" type="button" onClick={() => actionsRef.current.reset()} aria-label="Reset the cleaning game"><RotateCcw size={16} aria-hidden="true" /><span>Reset</span></button>
          <button className="game-continue-button" type="button" onClick={onContinue} disabled={!isComplete}>Continue<ArrowRight size={17} aria-hidden="true" /></button>
        </div>
        <p className="sr-only" aria-live="polite" aria-atomic="true">{isComplete ? `The Sootling is clean. ${visitor.name}, you may continue.` : ""}</p>
      </div>
    </section>
  );
}
