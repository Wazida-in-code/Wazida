"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  size: number;
  life: number;
};

export default function CursorSpark() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const cursor = cursorRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !cursor || !ctx) return;

    const particles: Particle[] = [];

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let hovering = false;
    let animationId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      particles.push({
        x: mouseX - 18,
        y: mouseY + 18,
        size: Math.random() * 3 + 1,
        life: 1,
      });
    };

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      hovering = !!target.closest("a, button, [role='button'], input");

      cursor.classList.toggle("cursor-hover", hovering);
    };

    const animate = () => {
      currentX += (mouseX - currentX) * 0.9;
      currentY += (mouseY - currentY) * 0.9;
      cursor.style.transform = `
  translate3d(${currentX}px, ${currentY}px, 0)
  translate(-50%, -50%)
`;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= 0.025;
        p.size *= 0.985;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59, 130, 246, ${p.life})`;
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#38bdf8";
        ctx.fill();

        if (p.life <= 0) {
          particles.splice(i, 1);
        }
      }

      ctx.shadowBlur = 0;

      animationId = requestAnimationFrame(animate);
    };

    resize();
    animationId = requestAnimationFrame(animate);

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleHover);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleHover);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[9998]"
        aria-hidden="true"
      />

      <div ref={cursorRef} className="cute-cursor">
        <img src="/images/cursor-girl.png" alt="" draggable={false} />
      </div>
    </>
  );
}
