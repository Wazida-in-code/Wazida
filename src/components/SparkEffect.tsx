"use client";

import { useEffect, useRef } from "react";

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  opacity: number;
  color: string;
}

// Electric blue, bright blue, light blue, and cyan (RGB triplets).
const SPARK_COLORS = ["59, 130, 246", "96, 165, 250", "147, 197, 253", "103, 232, 249"];
const MAX_SPARKS = 140;

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function createSpark(
  x: number,
  y: number,
  options: { burst?: boolean; opacity?: number } = {},
): Spark {
  const { burst = false, opacity = 0.8 } = options;
  const angle = Math.random() * Math.PI * 2;
  const speed = burst ? randomBetween(0.02, 0.09) : randomBetween(0.005, 0.03);
  const maxLife = burst ? randomBetween(420, 800) : randomBetween(500, 900);

  return {
    x,
    y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed - randomBetween(0.005, 0.02),
    life: maxLife,
    maxLife,
    size: burst ? randomBetween(0.7, 2.1) : randomBetween(0.6, 1.5),
    opacity,
    color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
  };
}

/**
 * Subtle electric-blue sparks that follow touches, clicks, mouse movement,
 * and scrolling. Rendered on a fixed canvas behind the page content.
 */
export default function SparkEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    let sparks: Spark[] = [];
    let width = window.innerWidth;
    let height = window.innerHeight;
    let frameId = 0;
    let lastFrameTime = 0;
    let lastScrollSpawn = 0;
    let lastMoveSpawn = 0;

    const resize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const addSparks = (next: Spark[]) => {
      sparks.push(...next);
      if (sparks.length > MAX_SPARKS) {
        sparks.splice(0, sparks.length - MAX_SPARKS);
      }
    };

    const draw = (time: number) => {
      const delta = Math.min(time - lastFrameTime || 16.67, 48);
      lastFrameTime = time;

      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "lighter";

      sparks = sparks.filter((spark) => {
        spark.life -= delta;
        if (spark.life <= 0) return false;

        spark.x += spark.vx * delta;
        spark.y += spark.vy * delta;
        spark.vx *= 0.985;
        spark.vy *= 0.985;

        const progress = spark.life / spark.maxLife;
        const alpha = Math.sin(progress * Math.PI) * spark.opacity;
        const radius = spark.size * (0.6 + progress * 0.4);

        // Soft outer glow plus a tiny bright core.
        context.beginPath();
        context.arc(spark.x, spark.y, radius * 3, 0, Math.PI * 2);
        context.fillStyle = `rgba(${spark.color}, ${alpha * 0.14})`;
        context.fill();

        context.beginPath();
        context.arc(spark.x, spark.y, radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(${spark.color}, ${alpha})`;
        context.fill();

        return true;
      });

      context.globalCompositeOperation = "source-over";

      if (sparks.length > 0) {
        frameId = window.requestAnimationFrame(draw);
      } else {
        frameId = 0;
        context.clearRect(0, 0, width, height);
      }
    };

    const startLoop = () => {
      if (frameId === 0) {
        lastFrameTime = performance.now();
        frameId = window.requestAnimationFrame(draw);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (reducedMotion) return;

      const count = Math.round(randomBetween(8, 13));
      const burst = Array.from({ length: count }, () =>
        createSpark(event.clientX, event.clientY, { burst: true }),
      );
      addSparks(burst);
      startLoop();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotion || event.pointerType !== "mouse") return;

      const now = performance.now();
      if (now - lastMoveSpawn < 90) return;
      lastMoveSpawn = now;

      addSparks([
        createSpark(
          event.clientX + randomBetween(-3, 3),
          event.clientY + randomBetween(-3, 3),
          { opacity: 0.45 },
        ),
      ]);
      startLoop();
    };

    const handleScroll = () => {
      if (reducedMotion) return;

      const now = performance.now();
      if (now - lastScrollSpawn < 120) return;
      lastScrollSpawn = now;

      const count = Math.round(randomBetween(1, 2));
      const scattered = Array.from({ length: count }, () =>
        createSpark(randomBetween(0, width), randomBetween(0, height), {
          opacity: 0.35,
        }),
      );
      addSparks(scattered);
      startLoop();
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;

      if (reducedMotion) {
        detachListeners();
        window.cancelAnimationFrame(frameId);
        frameId = 0;
        sparks = [];
        context.clearRect(0, 0, width, height);
      } else {
        resize();
        attachListeners();
      }
    };

    const attachListeners = () => {
      window.addEventListener("resize", resize);
      window.addEventListener("pointerdown", handlePointerDown, { passive: true });
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("scroll", handleScroll, { passive: true });
    };

    const detachListeners = () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
    };

    resize();
    if (!reducedMotion) attachListeners();
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      motionQuery.removeEventListener("change", handleMotionChange);
      detachListeners();
      window.cancelAnimationFrame(frameId);
      sparks = [];
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
