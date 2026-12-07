import React, { useEffect, useRef } from 'react';
import { useTheme } from '../../../features/auth/context/ThemeContext';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  swayOffset: number;
  swaySpeed: number;
}

/**
 * SnowfallOverlay
 *
 * Lightweight, GPU-friendly HTML5 canvas snowfall animation controlled by
 * `snowEnabled` in ThemeContext. Respects `prefers-reduced-motion`.
 */
export const SnowfallOverlay: React.FC = () => {
  const { snowEnabled, snowIntensity, theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!snowEnabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const densityFactor =
      snowIntensity === 'gentle' ? 36 : snowIntensity === 'blizzard' ? 12 : 22;
    const maxFlakes =
      snowIntensity === 'gentle' ? 40 : snowIntensity === 'blizzard' ? 130 : 75;
    const speedMultiplier =
      snowIntensity === 'gentle' ? 0.7 : snowIntensity === 'blizzard' ? 1.55 : 1;

    const flakeCount = Math.min(maxFlakes, Math.max(20, Math.floor(width / densityFactor)));
    const flakes: Snowflake[] = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1.4 + Math.random() * 2.8,
      speedY: (0.55 + Math.random() * 1.15) * speedMultiplier,
      speedX: (Math.random() - 0.5) * 0.4 * speedMultiplier,
      opacity: 0.35 + Math.random() * 0.55,
      swayOffset: Math.random() * Math.PI * 2,
      swaySpeed: 0.01 + Math.random() * 0.02,
    }));

    const drawFlake = (flake: Snowflake) => {
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      if (theme === 'dark') {
        ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
        ctx.shadowColor = 'rgba(224, 242, 254, 0.55)';
        ctx.shadowBlur = flake.radius * 1.8;
      } else {
        // Soft winter-ice tint so snow stays clearly visible on light snow canvas
        ctx.fillStyle = `rgba(148, 163, 184, ${Math.min(0.75, flake.opacity * 0.7)})`;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.9)';
        ctx.shadowBlur = flake.radius * 2;
      }
      ctx.fill();
    };

    if (prefersReducedMotion) {
      ctx.clearRect(0, 0, width, height);
      flakes.forEach(drawFlake);
      return;
    }

    let animationFrameId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        flake.swayOffset += flake.swaySpeed;
        flake.y += flake.speedY;
        flake.x += flake.speedX + Math.sin(flake.swayOffset) * 0.35;

        if (flake.y > height + flake.radius) {
          flake.y = -flake.radius * 2;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + flake.radius) {
          flake.x = -flake.radius;
        } else if (flake.x < -flake.radius) {
          flake.x = width + flake.radius;
        }

        drawFlake(flake);
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [snowEnabled, snowIntensity, theme]);

  if (!snowEnabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none select-none z-30"
    />
  );
};

export default SnowfallOverlay;
