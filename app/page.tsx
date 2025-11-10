"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Palette = {
  background: string;
  base: string;
  shadow: string;
  highlight: string;
  accent: string;
  glow: string;
};

const palettes: Palette[] = [
  {
    background: "#05070f",
    base: "#1f253a",
    shadow: "#121626",
    highlight: "#3c4b79",
    accent: "#9cf6ff",
    glow: "#3047ff"
  },
  {
    background: "#110f1c",
    base: "#352554",
    shadow: "#211433",
    highlight: "#6844a3",
    accent: "#ff9fde",
    glow: "#503bff"
  },
  {
    background: "#041014",
    base: "#1f3a44",
    shadow: "#0f2429",
    highlight: "#3f6e7b",
    accent: "#8fffe0",
    glow: "#15d2ff"
  },
  {
    background: "#180c1b",
    base: "#40263f",
    shadow: "#1d0f1f",
    highlight: "#71385e",
    accent: "#ff8c69",
    glow: "#ff4571"
  },
  {
    background: "#050b18",
    base: "#1f2b3e",
    shadow: "#0f1828",
    highlight: "#35516f",
    accent: "#8ae6ff",
    glow: "#21b6ff"
  }
];

type Point = { x: number; y: number };

function createRng(seed: number) {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function drawPolygon(
  ctx: CanvasRenderingContext2D,
  points: Point[],
  fill: string,
  stroke?: { color: string; width: number; alpha?: number }
) {
  if (!points.length) {
    return;
  }
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  points.slice(1).forEach((point) => ctx.lineTo(point.x, point.y));
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    const { alpha = 1 } = stroke;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = stroke.color;
    ctx.lineWidth = stroke.width;
    ctx.stroke();
    ctx.restore();
  }
}

function drawFurHighlights(
  ctx: CanvasRenderingContext2D,
  palette: Palette,
  rng: () => number
) {
  const strokes = 22;
  ctx.save();
  ctx.globalAlpha = 0.35;
  ctx.strokeStyle = palette.highlight;
  ctx.lineWidth = 4;
  for (let i = 0; i < strokes; i += 1) {
    const startX = 200 + rng() * 200;
    const startY = 300 + rng() * 140;
    const length = 40 + rng() * 80;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.quadraticCurveTo(
      startX + length * 0.2,
      startY - 25,
      startX + length,
      startY - 15
    );
    ctx.stroke();
  }
  ctx.restore();
}

function drawAmbientStars(
  ctx: CanvasRenderingContext2D,
  palette: Palette,
  rng: () => number
) {
  ctx.save();
  const total = 60;
  for (let i = 0; i < total; i += 1) {
    const x = rng() * ctx.canvas.width;
    const y = rng() * ctx.canvas.height * 0.6;
    const size = 0.7 + rng() * 2.4;
    ctx.beginPath();
    ctx.fillStyle = i % 3 === 0 ? palette.accent : palette.glow;
    ctx.globalAlpha = 0.2 + rng() * 0.45;
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawWolf(
  ctx: CanvasRenderingContext2D,
  palette: Palette,
  seed: number
) {
  const { width, height } = ctx.canvas;
  const rng = createRng(seed);

  const backgroundGradient = ctx.createLinearGradient(0, 0, width, height);
  backgroundGradient.addColorStop(0, palette.background);
  backgroundGradient.addColorStop(1, palette.shadow);

  ctx.fillStyle = backgroundGradient;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.globalAlpha = 0.3;
  ctx.fillStyle = palette.glow;
  ctx.beginPath();
  ctx.arc(width * 0.5, height * 0.42, width * 0.33, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const centerX = width * 0.5;
  const earHeight = height * 0.32;
  const earWidth = width * 0.18;

  drawPolygon(
    ctx,
    [
      { x: centerX - earWidth, y: earHeight },
      { x: centerX - earWidth * 0.5, y: height * 0.12 },
      { x: centerX - earWidth * 0.2, y: earHeight * 1.05 }
    ],
    palette.base,
    { color: palette.shadow, width: 6, alpha: 0.7 }
  );

  drawPolygon(
    ctx,
    [
      { x: centerX - earWidth * 0.82, y: earHeight * 0.95 },
      { x: centerX - earWidth * 0.52, y: height * 0.19 },
      { x: centerX - earWidth * 0.34, y: earHeight * 0.98 }
    ],
    palette.highlight
  );

  drawPolygon(
    ctx,
    [
      { x: centerX + earWidth, y: earHeight },
      { x: centerX + earWidth * 0.5, y: height * 0.12 },
      { x: centerX + earWidth * 0.2, y: earHeight * 1.05 }
    ],
    palette.base,
    { color: palette.shadow, width: 6, alpha: 0.7 }
  );

  drawPolygon(
    ctx,
    [
      { x: centerX + earWidth * 0.82, y: earHeight * 0.95 },
      { x: centerX + earWidth * 0.52, y: height * 0.19 },
      { x: centerX + earWidth * 0.34, y: earHeight * 0.98 }
    ],
    palette.highlight
  );

  ctx.beginPath();
  ctx.moveTo(centerX, height * 0.28);
  ctx.quadraticCurveTo(centerX - width * 0.26, height * 0.45, centerX - width * 0.2, height * 0.78);
  ctx.lineTo(centerX - width * 0.08, height * 0.94);
  ctx.lineTo(centerX + width * 0.08, height * 0.94);
  ctx.lineTo(centerX + width * 0.2, height * 0.78);
  ctx.quadraticCurveTo(centerX + width * 0.26, height * 0.45, centerX, height * 0.28);
  ctx.closePath();
  ctx.fillStyle = palette.base;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(centerX, height * 0.34);
  ctx.quadraticCurveTo(centerX - width * 0.18, height * 0.5, centerX - width * 0.14, height * 0.72);
  ctx.lineTo(centerX, height * 0.86);
  ctx.lineTo(centerX + width * 0.14, height * 0.72);
  ctx.quadraticCurveTo(centerX + width * 0.18, height * 0.5, centerX, height * 0.34);
  ctx.closePath();
  ctx.fillStyle = palette.highlight;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(centerX, height * 0.48);
  ctx.quadraticCurveTo(centerX - width * 0.1, height * 0.62, centerX - width * 0.06, height * 0.78);
  ctx.lineTo(centerX, height * 0.86);
  ctx.lineTo(centerX + width * 0.06, height * 0.78);
  ctx.quadraticCurveTo(centerX + width * 0.1, height * 0.62, centerX, height * 0.48);
  ctx.closePath();
  ctx.fillStyle = palette.shadow;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(centerX, height * 0.55);
  ctx.quadraticCurveTo(centerX - width * 0.06, height * 0.66, centerX - width * 0.04, height * 0.74);
  ctx.lineTo(centerX, height * 0.79);
  ctx.lineTo(centerX + width * 0.04, height * 0.74);
  ctx.quadraticCurveTo(centerX + width * 0.06, height * 0.66, centerX, height * 0.55);
  ctx.closePath();
  ctx.fillStyle = palette.highlight;
  ctx.globalAlpha = 0.7;
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.beginPath();
  ctx.arc(centerX - width * 0.07, height * 0.55, width * 0.03, Math.PI, 0);
  ctx.arc(centerX + width * 0.07, height * 0.55, width * 0.03, Math.PI, 0);
  ctx.fillStyle = palette.shadow;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(centerX - width * 0.07, height * 0.52, width * 0.02, 0, Math.PI * 2);
  ctx.arc(centerX + width * 0.07, height * 0.52, width * 0.02, 0, Math.PI * 2);
  ctx.fillStyle = palette.accent;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(centerX, height * 0.58);
  ctx.quadraticCurveTo(centerX - width * 0.02, height * 0.68, centerX, height * 0.7);
  ctx.quadraticCurveTo(centerX + width * 0.02, height * 0.68, centerX, height * 0.58);
  ctx.closePath();
  ctx.fillStyle = palette.shadow;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(centerX, height * 0.72, width * 0.025, 0, Math.PI * 2);
  ctx.fillStyle = palette.shadow;
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(centerX, height * 0.74, width * 0.028, width * 0.012, 0, 0, Math.PI, true);
  ctx.fillStyle = palette.highlight;
  ctx.fill();

  drawFurHighlights(ctx, palette, rng);
  drawAmbientStars(ctx, palette, rng);

  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(centerX, height * 0.82, width * 0.36, Math.PI * 0.65, Math.PI * 0.35, true);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(centerX, height * 0.82, width * 0.42, Math.PI * 0.62, Math.PI * 0.38, true);
  ctx.stroke();
  ctx.restore();
}

export default function Page() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [seed, setSeed] = useState(() => Date.now());

  const renderWolf = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }
    drawWolf(ctx, palettes[paletteIndex], seed);
  }, [paletteIndex, seed]);

  useEffect(() => {
    renderWolf();
  }, [renderWolf]);

  const handleGenerate = () => {
    setSeed((current) => current + 17 + Math.floor(Math.random() * 1000));
    setPaletteIndex((current) => (current + 1) % palettes.length);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const anchor = document.createElement("a");
    anchor.href = canvas.toDataURL("image/png");
    anchor.download = `walf-${seed}.png`;
    anchor.click();
  };

  return (
    <main className="page">
      <header className="page__header">
        <div>
          <h1>Walf Image Forge</h1>
          <p>
            Forge luminous wolf-inspired imagery in one click. Each variation
            blends bold geometry, layered fur, and aurora accents to bring your
            walf muse to life.
          </p>
        </div>
        <div className="metadata">
          <span className="metadata__label">palette</span>
          <span className="metadata__value">
            {paletteIndex + 1} / {palettes.length}
          </span>
          <span className="metadata__label">seed</span>
          <span className="metadata__value">{seed}</span>
        </div>
      </header>

      <div className="canvas-wrapper">
        <canvas
          ref={canvasRef}
          width={640}
          height={640}
          aria-label="Stylized wolf illustration canvas"
        />
      </div>

      <div className="controls">
        <button type="button" onClick={handleGenerate}>
          Generate Variation
        </button>
        <button type="button" onClick={handleDownload}>
          Download PNG
        </button>
      </div>

      <p className="hint">
        The illustration is rendered entirely in-browser with HTML canvas. Save
        your favorite walf and remix colors by tapping generate again.
      </p>
    </main>
  );
}
