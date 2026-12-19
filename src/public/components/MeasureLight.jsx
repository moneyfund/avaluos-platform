import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

// Points on the actual eaves and terrace, in half-resolution photo coordinates.
// The photo and the transparent canvas share the same crop and camera transform.
const edges = [
  [[525, 250], [675, 308], [675, 351]],
  [[506, 390], [851, 309], [979, 384], [979, 552]],
  [[506, 414], [850, 352], [850, 555], [511, 532]],
];

export default function MeasureLight() {
  const canvas = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const ctx = canvas.current.getContext('2d');
    if (!ctx) return;
    let frame;
    const start = performance.now() + 500;
    const draw = now => {
      const progress = (now - start) / 2850;
      ctx.clearRect(0, 0, 2200, 1467);
      if (progress > 1.43) return;
      ctx.save();
      ctx.scale(2, 2);
      ctx.strokeStyle = '#ffe0a1';
      ctx.fillStyle = '#fff7df';
      ctx.shadowColor = '#e9b253';
      ctx.lineWidth = .9;
      ctx.lineJoin = 'round';
      edges.forEach((points, index) => {
        const t = Math.min(1, Math.max(0, progress - index * .14));
        if (t === 0) return;
        ctx.globalAlpha = Math.min(.82, (1 - t) * 3.1, t * 8);
        ctx.shadowBlur = 4;
        let [x, y] = points[0];
        ctx.beginPath();
        ctx.moveTo(x, y);
        const stage = (1 - (1 - t) ** 2.6) * (points.length - 1);
        for (let i = 1; i < points.length; i++) {
          const fraction = Math.min(1, Math.max(0, stage - i + 1));
          x += (points[i][0] - x) * fraction;
          y += (points[i][1] - y) * fraction;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(x, y, 2.3, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
      frame = requestAnimationFrame(draw);
    };
    const timer = setTimeout(() => { frame = requestAnimationFrame(draw); }, 500);
    return () => { clearTimeout(timer); cancelAnimationFrame(frame); ctx.clearRect(0, 0, 2200, 1467); };
  }, [reduced]);
  return reduced ? null : <canvas ref={canvas} width="2200" height="1467" aria-hidden="true" />;
}
