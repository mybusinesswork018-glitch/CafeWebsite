import React, { useEffect, useRef } from 'react';

interface EmberParticle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  hue: 'orange' | 'gold' | 'ivory';
  alpha: number;
  phase: number;
}

export const Canvas3DBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let isHidden = document.hidden;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particleCount = width < 768 ? 42 : 76;
    const focalLength = 520;
    const depthSpan = 900;

    const particles: EmberParticle[] = Array.from({ length: particleCount }, (_, idx) => {
      const hueChoice: EmberParticle['hue'] =
        idx % 5 === 0 ? 'gold' : idx % 3 === 0 ? 'ivory' : 'orange';
      return {
        x: (Math.random() - 0.5) * width * 1.4,
        y: (Math.random() - 0.5) * height * 1.4,
        z: Math.random() * depthSpan + 80,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -0.1 - Math.random() * 0.22,
        vz: (Math.random() - 0.5) * 0.18,
        radius: 0.9 + Math.random() * 2.1,
        hue: hueChoice,
        alpha: 0.2 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
      };
    });

    const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
    let scrollTarget = window.scrollY;
    let scrollCurrent = window.scrollY;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.targetX = (e.clientX / width - 0.5) * 2;
      pointer.targetY = (e.clientY / height - 0.5) * 2;
    };

    const onScroll = () => {
      scrollTarget = window.scrollY;
    };

    const onVisibility = () => {
      isHidden = document.hidden;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    let time = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      pointer.currentX += (pointer.targetX - pointer.currentX) * 0.04;
      pointer.currentY += (pointer.targetY - pointer.currentY) * 0.04;
      scrollCurrent += (scrollTarget - scrollCurrent) * 0.06;

      const cx = width * 0.5 + pointer.currentX * 26;
      const cy = height * 0.45 + pointer.currentY * 18;

      // Subtle cinematic volumetric orange & gold horizon glow
      const warmGlow = ctx.createRadialGradient(
        cx,
        height * 0.28 - (scrollCurrent * 0.05) % 240,
        10,
        cx,
        height * 0.28,
        Math.max(width, height) * 0.65
      );
      warmGlow.addColorStop(0, 'rgba(217, 93, 36, 0.09)');
      warmGlow.addColorStop(0.45, 'rgba(200, 164, 93, 0.035)');
      warmGlow.addColorStop(1, 'rgba(11, 11, 12, 0)');
      ctx.fillStyle = warmGlow;
      ctx.fillRect(0, 0, width, height);

      // Subtle 3D architectural perspective arcs
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(pointer.currentX * 0.035 + scrollCurrent * 0.00018);
      for (let ring = 0; ring < 2; ring++) {
        const rx = Math.min(width * 0.42, 420) + ring * 130;
        const ry = rx * 0.34;
        ctx.beginPath();
        ctx.ellipse(0, 40 + ring * 30, rx, ry, ring === 0 ? -0.14 : 0.1, 0, Math.PI * 2);
        ctx.strokeStyle =
          ring === 0 ? 'rgba(200, 164, 93, 0.07)' : 'rgba(217, 93, 36, 0.06)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();

      // Project & depth-sort 3D particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.z += p.vz;

          if (p.y < -height * 0.75) p.y = height * 0.75;
          if (p.x < -width * 0.75) p.x = width * 0.75;
          if (p.x > width * 0.75) p.x = -width * 0.75;
          if (p.z < 60) p.z = depthSpan;
          if (p.z > depthSpan + 80) p.z = 70;
        }

        const parallaxX = p.x - pointer.currentX * (1 - p.z / depthSpan) * 75;
        const parallaxY =
          p.y - pointer.currentY * (1 - p.z / depthSpan) * 55 - (scrollCurrent * 0.14 * (1 - p.z / depthSpan));

        // Wrap vertical parallax cleanly so particles remain visible across long scrolls
        const wrappedY =
          ((((parallaxY + height * 0.75) % (height * 1.5)) + height * 1.5) % (height * 1.5)) -
          height * 0.75;

        const scale = focalLength / (focalLength + p.z);
        const screenX = width * 0.5 + parallaxX * scale;
        const screenY = height * 0.5 + wrappedY * scale;

        if (screenX < -20 || screenX > width + 20 || screenY < -20 || screenY > height + 20) {
          continue;
        }

        const pulse = prefersReducedMotion ? 1 : 0.75 + 0.25 * Math.sin(time * 0.015 + p.phase);
        const depthFade = Math.max(0.1, 1 - p.z / (depthSpan + 120));
        const finalAlpha = p.alpha * depthFade * pulse;
        const projectedRadius = Math.max(0.6, p.radius * scale * 2.1);

        let colorRgb = '217, 93, 36';
        if (p.hue === 'gold') colorRgb = '200, 164, 93';
        if (p.hue === 'ivory') colorRgb = '245, 239, 230';

        if (projectedRadius > 1.8) {
          const halo = ctx.createRadialGradient(
            screenX,
            screenY,
            0,
            screenX,
            screenY,
            projectedRadius * 4.2
          );
          halo.addColorStop(0, `rgba(${colorRgb}, ${finalAlpha * 0.75})`);
          halo.addColorStop(1, `rgba(${colorRgb}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(screenX, screenY, projectedRadius * 4.2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${colorRgb}, ${finalAlpha})`;
        ctx.beginPath();
        ctx.arc(screenX, screenY, projectedRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      time += 1;
      if (!prefersReducedMotion && !isHidden) {
        animationId = window.requestAnimationFrame(renderFrame);
      } else if (!prefersReducedMotion && isHidden) {
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
};
