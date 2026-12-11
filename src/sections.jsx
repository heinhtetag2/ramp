import { useEffect, useRef, useState } from 'react';
import { POSTS } from './data';

/* ------------------------------- shared bits ------------------------------- */

export function Reveal({ children, className = '', delay = 0, as: Tag = 'div', style }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const root = document.querySelector('.scroller');
    const io = new IntersectionObserver(
      (es) => { if (es[0].isIntersecting) { setInView(true); io.disconnect(); } },
      { root, threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal${inView ? ' is-in' : ''} ${className}`} style={{ ...style, transitionDelay: inView ? `${delay}ms` : undefined }}>
      {children}
    </Tag>
  );
}

export function AutoVideo({ src, poster, className = '' }) {
  const ref = useRef(null);
  const loadedRef = useRef(false);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const root = document.querySelector('.scroller');
    // Only attach the source when the cell approaches the viewport (like the
    // original's windowed grid) so dozens of streams don't starve the page.
    const io = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting) {
          if (!loadedRef.current) {
            loadedRef.current = true;
            video.src = src;
            video.load();
          }
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { root, threshold: 0.15, rootMargin: '0px 0px 320px 0px' }
    );
    io.observe(video);
    return () => io.disconnect();
  }, [src]);
  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      loop
      muted
      playsInline
      preload="none"
      autoPlay={false}
      disablePictureInPicture
    />
  );
}

function CaptionTitle({ text }) {
  // The original's per-letter reveal never fires (its letters stay at
  // opacity 0), so the visible caption text comes from the aria-label span
  // pattern only — matching the reference exactly, letters stay hidden.
  return (
    <span className="cs-cap__t" aria-label={text}>
      {text.split('').map((ch, i) => (
        <span key={i} className="cs-cap__ltr" aria-hidden="true">
          {ch === ' ' ? ' ' : ch}
        </span>
      ))}
    </span>
  );
}

export function CaseCell({ item, idx, onOpen }) {
  return (
    <button
      type="button"
      className="cs-cell cs-cell--reveal"
      data-idx={idx}
      aria-label={`Open case study: ${item.title}`}
      onClick={() => onOpen(item)}
    >
      <AutoVideo src={item.src} poster={item.poster} className="cs-media" />
      <span className="cs-cap">
        <span className="cs-cap__dot" aria-hidden="true" />
        <CaptionTitle text={item.title} />
      </span>
    </button>
  );
}

/* ------------------------------ green circle ------------------------------- */

export function GreenCircle({ onOpen }) {
  const canvasRef = useRef(null);
  const state = useRef({ yaw: 0.8, dragging: false, lastX: 0, vyaw: 0, moved: 0, visible: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const root = document.querySelector('.scroller');
    const io = new IntersectionObserver((es) => { state.current.visible = es[0].isIntersecting; }, { root, threshold: 0.15 });
    io.observe(canvas);
    let raf;
    // tiny trees & houses seeded around the island rim
    const items = Array.from({ length: 30 }, (_, i) => ({
      a: (i / 30) * Math.PI * 2 + ((i * 29) % 11) * 0.045,
      rOff: 0.74 + ((i * 37) % 24) / 100,
      kind: i % 6 === 0 ? 'house' : i % 3 === 0 ? 'round' : 'pine',
      s: 0.6 + ((i * 41) % 40) / 80,
    }));
    const cars = Array.from({ length: 7 }, (_, i) => ({
      a: (i / 7) * Math.PI * 2 + i * 0.7,
      rOff: 0.38 + ((i * 31) % 30) / 100,
      color: ['#274b8f', '#c9a227', '#8f2f26', '#1d1f24', '#274b8f', '#c9a227', '#1d1f24'][i],
    }));
    const speckles = Array.from({ length: 1300 }, (_, i) => {
      const a = ((i * 137.508) % 360) * (Math.PI / 180);
      const r = Math.sqrt(((i * 61) % 100) / 100) * 0.97;
      return {
        a, r,
        h: 1.2 + ((i * 29) % 10) / 7,
        lean: ((i * 17) % 5) - 2,
        w: 0.8 + ((i * 13) % 3) * 0.3,
        color: ['#c9f28e', '#93d95c', '#b8ec84', '#7fc74f', '#a9e26e'][i % 5],
      };
    });
    const drawItem = (x, y, sc, kind) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(sc, sc);
      if (kind === 'pine') {
        ctx.fillStyle = '#7a4a2b';
        ctx.fillRect(-1.2, -3, 2.4, 5);
        ctx.fillStyle = '#2e6b34';
        ctx.beginPath();
        ctx.moveTo(0, -17); ctx.lineTo(6, -6); ctx.lineTo(-6, -6); ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(0, -12); ctx.lineTo(7.5, -1); ctx.lineTo(-7.5, -1); ctx.closePath(); ctx.fill();
      } else if (kind === 'round') {
        ctx.fillStyle = '#7a4a2b';
        ctx.fillRect(-1, -6, 2, 6);
        ctx.fillStyle = '#3f8a3e';
        ctx.beginPath(); ctx.arc(0, -11, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#57a855';
        ctx.beginPath(); ctx.arc(-2, -13, 3.6, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = '#fff6e8';
        ctx.fillRect(-6, -9, 12, 9);
        ctx.fillStyle = '#c4553b';
        ctx.beginPath();
        ctx.moveTo(-7.5, -9); ctx.lineTo(0, -15); ctx.lineTo(7.5, -9); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#3a3a3a';
        ctx.fillRect(-1.6, -5, 3.2, 5);
      }
      ctx.restore();
    };
    const draw = () => {
      const s = state.current;
      if (s.visible) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        if (canvas.width !== w * dpr) { canvas.width = w * dpr; canvas.height = h * dpr; }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        const cx = w / 2;
        const cy = h * 0.42;
        const Rx = Math.min(w * 0.46, 360);
        const Ry = Rx * 0.3;
        const depth = Rx * 0.06;
        if (!s.dragging) s.yaw += 0.004 + s.vyaw * 0.02;
        s.vyaw *= 0.96;
        // soft shadow below
        ctx.beginPath();
        ctx.ellipse(cx, cy + depth + Ry * 0.9, Rx * 0.62, Ry * 0.22, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(30,60,30,0.14)';
        ctx.fill();
        // flat grassy disc seen from above: just a thin dark front rim
        ctx.beginPath();
        ctx.ellipse(cx, cy + Rx * 0.05, Rx, Ry, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#2f5b2a';
        ctx.fill();
        // back-rim items (behind the grass surface)
        const placed = items.map((it) => {
          const a = it.a + s.yaw;
          const x = cx + Math.cos(a) * Rx * it.rOff;
          const y = cy + Math.sin(a) * Ry * it.rOff;
          const front = Math.sin(a) > 0;
          return { ...it, x, y, front, sc: it.s * (0.7 + (front ? 0.3 : 0.12)) * (Rx / 240) };
        });
        // grass top
        const grass = ctx.createRadialGradient(cx - Rx * 0.25, cy - Ry * 0.3, Rx * 0.15, cx, cy, Rx * 1.1);
        grass.addColorStop(0, '#d8f79b');
        grass.addColorStop(0.6, '#a5e063');
        grass.addColorStop(1, '#74b84e');
        ctx.beginPath();
        ctx.ellipse(cx, cy, Rx, Ry, 0, 0, Math.PI * 2);
        ctx.fillStyle = grass;
        ctx.fill();
        ctx.strokeStyle = 'rgba(30,70,25,0.35)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        // tiny cars circulating on the grass
        cars.forEach((car) => {
          const a = car.a + s.yaw * 1.15;
          const x = cx + Math.cos(a) * Rx * car.rOff;
          const y = cy + Math.sin(a) * Ry * car.rOff;
          const sc = (Rx / 240) * (0.34 + (Math.sin(a) > 0 ? 0.16 : 0.03));
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(Math.atan2(Math.cos(a), -Math.sin(a)) * 0.18);
          ctx.scale(sc, sc);
          ctx.fillStyle = car.color;
          ctx.beginPath();
          ctx.roundRect(-9, -3.4, 18, 6.8, 3);
          ctx.fill();
          ctx.fillStyle = 'rgba(20,24,30,0.85)';
          ctx.beginPath();
          ctx.roundRect(-3.5, -2.4, 7, 4.8, 2);
          ctx.fill();
          ctx.restore();
        });
        // front-rim items
        // fuzzy grass speckle (tiny blades over the disc)
        for (const sp of speckles) {
          const a = sp.a + s.yaw;
          const sx = cx + Math.cos(a) * Rx * sp.r;
          const sy = cy + Math.sin(a) * Ry * sp.r;
          ctx.strokeStyle = sp.color;
          ctx.lineWidth = sp.w;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + sp.lean, sy - sp.h);
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  return (
    <button
      type="button"
      className="cs-cell cs-cell--reveal cs-circle-world-tile"
      aria-label="Open Green circle world"
      onClick={() => { if (state.current.moved < 8) onOpen(); }}
      onPointerDown={(e) => { const s = state.current; s.dragging = true; s.moved = 0; s.lastX = e.clientX; }}
      onPointerMove={(e) => {
        const s = state.current;
        if (!s.dragging) return;
        const dx = e.clientX - s.lastX;
        s.lastX = e.clientX;
        s.moved += Math.abs(dx);
        s.yaw += dx * 0.008;
        s.vyaw = dx * 0.25;
      }}
      onPointerUp={() => { state.current.dragging = false; }}
      onPointerCancel={() => { state.current.dragging = false; }}
    >
      <canvas ref={canvasRef} className="cs-circle-world__cover" aria-hidden="true" />
      <span className="cs-cap">
        <span className="cs-cap__dot" aria-hidden="true" />
        <CaptionTitle text="Green circle" />
      </span>
    </button>
  );
}

/* ------------------------------- how we build ------------------------------ */

export function HowWeBuild({ onWatch }) {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [maxOffset, setMaxOffset] = useState(0);
  const [cardW, setCardW] = useState(0);

  const measure = () => {
    const vp = viewportRef.current;
    const track = trackRef.current;
    if (!vp || !track) return;
    const first = track.querySelector('.writing-blog-strip__card');
    if (!first) return;
    const w = first.getBoundingClientRect().width;
    const gap = 24;
    setCardW(w + gap);
    const max = Math.max(0, track.scrollWidth - vp.clientWidth + 48);
    setMaxOffset(max);
  };

  useEffect(() => {
    measure();
    const t = setTimeout(measure, 800);
    window.addEventListener('resize', measure);
    return () => { window.removeEventListener('resize', measure); clearTimeout(t); };
  }, []);

  const offset = Math.min(index * cardW, maxOffset);
  const atStart = index <= 0;
  const atEnd = offset >= maxOffset - 4;

  return (
    <div className="writing-blog-strip">
      <div className="writing-blog-strip__header">
        <h2 className="v2-section-title">How we build</h2>
        <div className="writing-blog-strip__controls" role="group" aria-label="Carousel controls">
          <button
            type="button"
            className="writing-blog-strip__control"
            aria-label="Show previous video"
            disabled={atStart}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            className="writing-blog-strip__control"
            aria-label="Show next video"
            disabled={atEnd}
            onClick={() => setIndex((i) => i + 1)}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <div className="writing-blog-strip__viewport" ref={viewportRef}>
        <ul className="writing-blog-strip__track" ref={trackRef} style={{ transform: `translate3d(${-offset}px,0,0)` }}>
          {POSTS.map((post) => (
            <li key={post.src} className="writing-blog-strip__card">
              <button
                type="button"
                className="writing-blog-strip__poster-button"
                aria-label={`Watch ${post.title}`}
                onClick={() => onWatch(post)}
              >
                <span className="writing-blog-strip__art">
                  <AutoVideo src={post.src} poster={post.poster} className="writing-blog-strip__preview" />
                </span>
              </button>
              <div className="writing-blog-strip__caption">
                <h3>{post.title}</h3>
                <p>{post.meta}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------ receipt gun ------------------------------- */

const GUN_RIGHT = 'https://ramp.design/landing/receipt-gun/money-gun-ramp-solar-cutout-clean-v3.png';
const GUN_LEFT = 'https://ramp.design/landing/receipt-gun/money-gun-ramp-solar-left-cutout-clean-v3.png';

/**
 * The footer money gun: follows the cursor while the careers section is on
 * screen (facing flips with horizontal movement), and clicking shoots a
 * receipt strip across the canvas.
 */
export function FooterGun() {
  const hostRef = useRef(null);
  const gunRef = useRef(null);
  const canvasRef = useRef(null);
  const state = useRef({ x: -400, y: -400, lx: -400, ly: -400, facing: 'left', tilt: 0, seen: false, parts: [], raf: 0 });

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const ctx = canvas.getContext('2d');
    const s = state.current;
    const root = document.querySelector('.scroller');
    const io = new IntersectionObserver((es) => { s.seen = es[0].isIntersecting; }, { root, threshold: 0.05 });
    io.observe(host);
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const onMove = (e) => {
      if (!s.seen) return;
      const dx = e.clientX - s.lx;
      const dy = e.clientY - s.ly;
      if (Math.abs(dx) > 3) s.facing = dx < 0 ? 'left' : 'right';
      s.tilt = Math.max(-16, Math.min(16, dy * 0.35));
      s.x = e.clientX; s.y = e.clientY; s.lx = e.clientX; s.ly = e.clientY;
      const gun = gunRef.current;
      if (gun) {
        gun.style.transform = `translate3d(${s.x}px,${s.y}px,0)`;
        gun.style.opacity = '1';
        const img = gun.firstElementChild;
        if (img) {
          if (img.dataset.facing !== s.facing) {
            img.dataset.facing = s.facing;
            img.src = s.facing === 'left' ? GUN_LEFT : GUN_RIGHT;
          }
          const off = s.facing === 'left' ? 8 : -220;
          img.style.transformOrigin = s.facing === 'left' ? '0% 40%' : '100% 40%';
          img.style.transform = `translateX(${off}px) rotate(${s.facing === 'left' ? s.tilt : -s.tilt}deg)`;
        }
      }
    };
    const drawReceipt = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, p.life);
      const w = p.len;
      const h = 64;
      ctx.fillStyle = '#f4f1e8';
      ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.fillStyle = '#e9e5d8';
      ctx.beginPath();
      ctx.moveTo(-w / 2, -h / 2);
      for (let x = -w / 2; x < w / 2; x += 10) { ctx.lineTo(x + 5, -h / 2 - 5); ctx.lineTo(x + 10, -h / 2); }
      ctx.lineTo(w / 2, h / 2);
      ctx.lineTo(-w / 2, h / 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(40,38,30,0.6)';
      for (let i = 0; i < 4; i++) ctx.fillRect(-w / 2 + 14, -h / 2 + 12 + i * 13, w * (0.45 + ((i * 37) % 40) / 100), 3);
      ctx.fillStyle = 'rgba(40,38,30,0.85)';
      ctx.font = '700 15px system-ui, sans-serif';
      ctx.fillText('ramp', w / 2 - 58, h / 2 - 12);
      ctx.restore();
    };
    const loop = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      s.parts = s.parts.filter((p) => p.life > 0);
      for (const p of s.parts) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.rot += p.vr; p.life -= 0.012;
        drawReceipt(p);
      }
      s.raf = requestAnimationFrame(loop);
    };
    const onClick = () => {
      if (!s.seen) return;
      const dir = s.facing === 'left' ? -1 : 1;
      s.parts.push({ x: s.x + dir * 30, y: s.y - 10, vx: dir * (4 + Math.random() * 2), vy: -3.4 - Math.random(), rot: dir * -0.5, vr: dir * 0.012, len: 230 + Math.random() * 60, life: 1 });
      for (let i = 0; i < 5; i++) s.parts.push({ x: s.x, y: s.y, vx: dir * (2 + Math.random() * 4), vy: -1 - Math.random() * 3, rot: Math.random() * 3, vr: (Math.random() - 0.5) * 0.08, len: 62 + Math.random() * 40, life: 1 });
    };
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('click', onClick);
    s.raf = requestAnimationFrame(loop);
    return () => {
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('click', onClick);
      cancelAnimationFrame(s.raf);
    };
  }, []);

  return (
    <>
      <span ref={hostRef} aria-hidden="true" />
      <canvas ref={canvasRef} className="receipt-gun__canvas" aria-hidden="true" />
      <div ref={gunRef} className="receipt-gun__gun" aria-hidden="true">
        <img src={GUN_LEFT} alt="" draggable="false" />
      </div>
    </>
  );
}
