import { useEffect, useRef, useState } from 'react';
import { LIFE_PHOTOS } from './data';

// Fibonacci-sphere distribution, matching the original photo globe.
const POINTS = LIFE_PHOTOS.map((_, i) => {
  const n = LIFE_PHOTOS.length;
  const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
  const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);
  return {
    x: Math.sin(phi) * Math.cos(theta),
    y: Math.cos(phi) * 0.82,
    z: Math.sin(phi) * Math.sin(theta),
    tilt: ((i * 37) % 9) - 4,
  };
});

export default function LifeGlobe({ onOpenPhoto, registerInView }) {
  const stageRef = useRef(null);
  const photoRefs = useRef([]);
  const state = useRef({ yaw: 0.7, pitch: 0.35, vyaw: 0, vpitch: 0, dragging: false, lastX: 0, lastY: 0, moved: 0 });
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const io = new IntersectionObserver(
      (entries) => {
        const v = entries[0].isIntersecting;
        setInView(v);
        registerInView?.(v);
      },
      { root: document.querySelector('.scroller'), threshold: 0.08 }
    );
    io.observe(stage);
    return () => io.disconnect();
  }, [registerInView]);

  useEffect(() => {
    if (!inView) return;
    let raf;
    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(50, now - last);
      last = now;
      const s = state.current;
      const stage = stageRef.current;
      if (stage) {
        if (!s.dragging) {
          // The reference tumbles slowly on the vertical axis (photos
          // circulate top -> front -> bottom) with a slower yaw drift.
          s.yaw += 0.00018 * dt + s.vyaw * dt * 0.016;
          s.pitch += 0.0005 * dt + s.vpitch * dt * 0.016;
          s.vyaw *= Math.pow(0.95, dt / 16.7);
          s.vpitch *= Math.pow(0.95, dt / 16.7);
        }
        const W = stage.clientWidth;
        const H = stage.clientHeight;
        const RX = Math.min(W * 0.46, 660);
        const RY = Math.min(H * 0.44, 500);
        const cy = Math.cos(s.pitch);
        const sy = Math.sin(s.pitch);
        const cyy = Math.cos(s.yaw);
        const syy = Math.sin(s.yaw);
        photoRefs.current.forEach((el, i) => {
          if (!el) return;
          const p = POINTS[i];
          // rotate around Y (yaw), then X (pitch)
          const x1 = p.x * cyy + p.z * syy;
          const z1 = -p.x * syy + p.z * cyy;
          const y1 = p.y * cy - z1 * sy;
          const z2 = p.y * sy + z1 * cy;
          const depth = (z2 + 1) / 2; // 0 back, 1 front
          const x = x1 * RX;
          const y = y1 * RY;
          const front = z2 > -0.05;
          // Original keeps every photo the same size, flat to the screen;
          // back photos are just blurred and faded.
          const az = (Math.atan2(x1, z2) * 180) / Math.PI;
          const pol = (Math.asin(Math.max(-1, Math.min(1, y1))) * 180) / Math.PI;
          el.style.transform = `translate(-50%,-50%) translate3d(${x}px,${y}px,${(z2 * 180).toFixed(1)}px) rotateY(${az.toFixed(1)}deg) rotateX(${(-pol).toFixed(1)}deg)`;
          el.style.zIndex = front ? 8 : 2;
          el.style.opacity = z2 < 0 ? (0.12 + depth * 0.4).toFixed(3) : 1;
          el.style.filter = z2 < 0 ? `blur(${(-z2 * 20).toFixed(1)}px) saturate(${(0.7 + depth * 0.3).toFixed(2)})` : 'none';
          el.style.pointerEvents = front ? 'auto' : 'none';
          el.setAttribute('aria-hidden', front ? 'false' : 'true');
          el.tabIndex = front ? 0 : -1;
        });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  const onDown = (e) => {
    const s = state.current;
    s.dragging = true;
    s.captured = false;
    s.moved = 0;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    // Capture only once a real drag starts, otherwise the click retargets
    // to this container and photo buttons never receive it.
  };
  const onMove = (e) => {
    const s = state.current;
    if (!s.dragging) return;
    if (s.moved > 5 && !s.captured) {
      s.captured = true;
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
    const dx = e.clientX - s.lastX;
    const dy = e.clientY - s.lastY;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    s.moved += Math.abs(dx) + Math.abs(dy);
    s.yaw += dx * 0.005;
    s.pitch += dy * 0.003;
    s.vyaw = dx * 0.28;
    s.vpitch = dy * 0.2;
  };
  const onUp = () => { state.current.dragging = false; };

  return (
    <div className="life-at-ramp__stage" ref={stageRef}>
      <div
        className="life-at-ramp__sphere"
        role="group"
        aria-label="Life at Ramp photo globe. Drag to rotate, choose a photo to read more, or use the arrow keys to explore visible photos."
        tabIndex={0}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={(e) => {
          const s = state.current;
          if (e.key === 'ArrowRight') s.yaw -= 0.22;
          if (e.key === 'ArrowLeft') s.yaw += 0.22;
          if (e.key === 'ArrowDown') s.pitch += 0.12;
          if (e.key === 'ArrowUp') s.pitch -= 0.12;
        }}
      >
        <div className="life-at-ramp__center">
          <h2 id="life-at-ramp-title" className="life-at-ramp__title">
            <span>Beyond</span>
            <span>the work</span>
          </h2>
          <p className="life-at-ramp__dek">
            Field trips, workshops, and the in-between moments that keep us curious.
          </p>
        </div>
        {LIFE_PHOTOS.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            className="life-at-ramp__photo"
            ref={(el) => (photoRefs.current[i] = el)}
            aria-label={`Read more about ${photo.caption}`}
            onClick={() => {
              if (state.current.moved < 8) onOpenPhoto(photo);
            }}
          >
            <span className="life-at-ramp__card" style={{ aspectRatio: photo.ar }}>
              <img src={photo.src} alt="" draggable="false" loading="eager" decoding="async" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
