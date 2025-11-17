"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

const CANVAS_SIZE = 640;

function drawRing(ctx: CanvasRenderingContext2D) {
  const center = CANVAS_SIZE / 2;
  ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  const backdrop = ctx.createRadialGradient(
    center,
    center * 0.9,
    120,
    center,
    center,
    CANVAS_SIZE * 0.7
  );
  backdrop.addColorStop(0, "#060608");
  backdrop.addColorStop(1, "#1b1a20");
  ctx.fillStyle = backdrop;
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  ctx.save();
  ctx.translate(center, center);

  const metalGradient = ctx.createLinearGradient(-160, 0, 160, 0);
  metalGradient.addColorStop(0, "rgba(255,255,245,0.2)");
  metalGradient.addColorStop(0.5, "#d4c68d");
  metalGradient.addColorStop(1, "rgba(255,240,210,0.3)");

  ctx.strokeStyle = metalGradient;
  ctx.lineWidth = 34;
  ctx.beginPath();
  ctx.ellipse(0, 0, 190, 150, 0, 0, Math.PI * 2);
  ctx.shadowColor = "rgba(0,0,0,0.45)";
  ctx.shadowBlur = 45;
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.translate(center, center);
  const rubyCount = 14;
  const rubyGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 24);
  rubyGradient.addColorStop(0, "#910018");
  rubyGradient.addColorStop(0.5, "#c4002b");
  rubyGradient.addColorStop(1, "#3d0010");

  for (let i = 0; i < rubyCount; i += 1) {
    const angle = (i / rubyCount) * Math.PI * 2;
    const x = Math.cos(angle) * 150;
    const y = Math.sin(angle) * 120;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = rubyGradient;
    ctx.beginPath();
    ctx.ellipse(0, 0, 22, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  ctx.save();
  ctx.translate(center, center);
  const sapphireGradient = ctx.createRadialGradient(0, -10, 8, 0, 0, 110);
  sapphireGradient.addColorStop(0, "#3f4c5a");
  sapphireGradient.addColorStop(0.45, "#1c2f7a");
  sapphireGradient.addColorStop(0.7, "#132050");
  sapphireGradient.addColorStop(1, "#0b1326");

  ctx.fillStyle = sapphireGradient;
  ctx.beginPath();
  ctx.moveTo(-60, -80);
  ctx.lineTo(60, -85);
  ctx.lineTo(90, 10);
  ctx.lineTo(35, 85);
  ctx.lineTo(-35, 80);
  ctx.lineTo(-90, -5);
  ctx.closePath();
  ctx.shadowColor = "rgba(10, 20, 60, 0.6)";
  ctx.shadowBlur = 40;
  ctx.fill();

  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "rgba(220, 200, 140, 0.55)";
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.translate(center, center);
  ctx.globalAlpha = 0.6;
  for (let i = 0; i < 140; i += 1) {
    const radius = Math.random() * 210;
    const angle = Math.random() * Math.PI * 2;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    ctx.fillStyle = `rgba(255,255,255,${0.02 + Math.random() * 0.05})`;
    ctx.beginPath();
    ctx.arc(x, y, Math.random() * 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [createdAt] = useState(() => new Date().toLocaleString("fr-FR"));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    drawRing(context);
  }, []);

  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <h1>Bague Entourage Générée</h1>
        <p>
          Illustration numérique d&apos;une bague entourage avec un saphir aux
          reflets terreux et une couronne de rubis sang-de-pigeon.
        </p>
        <p className={styles.timestamp}>Généré le {createdAt}</p>
      </section>
      <div className={styles.canvasWrapper}>
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          aria-label="Illustration d'une bague entourage avec saphir et rubis"
        />
      </div>
      <section className={styles.details}>
        <h2>Détails de la composition</h2>
        <ul>
          <li>Saphir central aux nuances bleues profondes et veinures terreuses.</li>
          <li>Rubis sang-de-pigeon disposés en halo symétrique.</li>
          <li>Monture dorée légèrement patinée avec reflets soyeux.</li>
          <li>Éclats et poussière de lumière pour un rendu photographique.</li>
        </ul>
      </section>
    </main>
  );
}
