import { useEffect, useRef, useState } from 'react';
import { HERO_CARDS } from './data';

export function RampMark({ className = '' }) {
  return (
    <svg className={className} viewBox="171 0 56 48" fill="currentColor" aria-hidden="true">
      <path d="M227 47.7775V47.9892L196.5 48V47.7775C200.898 45.2687 203.934 42.7133 206.666 40.0431H219.189L227 47.7775ZM219.443 7.65904L211.712 0H211.488C211.488 0 211.618 14.2737 198.638 27.2553C185.936 39.9605 171 39.9892 171 39.9892V40.2117L178.876 48.0036C178.876 48.0036 193.595 48.1507 206.597 35.2696C219.552 22.4316 219.443 7.65904 219.443 7.65904Z" />
    </svg>
  );
}

function Card({ card, registerRef, guardRef, eager = false }) {
  const [flipped, setFlipped] = useState(false);
  const [backSrc, setBackSrc] = useState(card.back);
  return (
    <button
      type="button"
      className={`hero-card hero-card--${card.tone}${flipped ? ' is-flipped' : ''}`}
      ref={registerRef}
      aria-label={`${card.name} card — flip`}
      onClick={() => {
        if (guardRef && guardRef.current > 6) return;
        setFlipped((f) => !f);
      }}
    >
      <span className="hero-card__inner">
        <span
          className={`hero-card__face hero-card__face--front${card.contain ? ' hero-card__face--contain' : ''}`}
          style={card.bg ? { background: card.bg } : undefined}
        >
          <img
            src={card.front}
            alt=""
            draggable="false"
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            style={card.invert ? { filter: 'invert(1) drop-shadow(0.7px 0 0 #111) drop-shadow(-0.7px 0 0 #111) drop-shadow(0 0.7px 0 #111) drop-shadow(0 -0.7px 0 #111)' } : undefined}
          />
          <RampMark className="hero-card__logo" />
          <span className="hero-card__chip" aria-hidden="true" />
          <span className="hero-card__name">{card.name}</span>
        </span>
        <span className="hero-card__face hero-card__face--back" style={card.bg ? { background: card.bg } : undefined}>
          <img
            src={backSrc}
            alt=""
            draggable="false"
            loading="lazy"
            decoding="async"
            onError={() => backSrc !== card.front && setBackSrc(card.front)}
          />
          <RampMark className="hero-card__logo hero-card__logo--back" />
        </span>
      </span>
    </button>
  );
}

/**
 * The designersBuild hero: an infinite 3D marquee of employee cards.
 * Sized entirely in container-query units so the same component works
 * full-viewport and shrunk into the first grid tile.
 */
export default function HeroMarquee({ interactive = true, idSuffix = '' }) {
  const rootRef = useRef(null);
  const rowRef = useRef(null);
  const cardRefs = useRef([]);
  const state = useRef({
    offset: 0,
    velocity: 0,
    dragging: false,
    lastX: 0,
    dragDist: 0,
    mx: 0,
    my: 0,
    tmx: 0,
    tmy: 0,
  });

  useEffect(() => {
    let raf;
    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(50, now - last);
      last = now;
      const s = state.current;
      const row = rowRef.current;
      const root = rootRef.current;
      if (row && root) {
        const w = root.clientWidth || 1;
        const baseSpeed = (w / 1440) * 0.16 * dt; // ~230px/s at 1440, cards travel right -> left
        if (!s.dragging) {
          s.offset += baseSpeed + s.velocity * dt * 0.06;
          s.velocity *= Math.pow(0.94, dt / 16.7);
        }
        // measure one set for a seamless loop
        const setW = row.dataset.setW ? parseFloat(row.dataset.setW) : 0;
        if (setW > 0) {
          s.offset = ((s.offset % setW) + setW) % setW;
        }
        s.mx += (s.tmx - s.mx) * 0.06;
        s.my += (s.tmy - s.my) * 0.06;
        row.style.transform = `translate3d(${-s.offset}px,-50%,0)`;
        // per-card 3D tilt based on screen position (carousel curve)
        const rootRect = root.getBoundingClientRect();
        cardRefs.current.forEach((el) => {
          if (!el) return;
          const r = el.getBoundingClientRect();
          if (r.right < rootRect.left - 80 || r.left > rootRect.right + 80) {
            el.style.visibility = 'hidden';
            return;
          }
          el.style.visibility = '';
          const norm = (r.left + r.width / 2 - rootRect.left) / Math.max(1, rootRect.width) - 0.5; // -0.5..0.5
          const ry = norm * 70 + s.mx * -7;
          const rz = norm * -10;
          const rx = s.my * -5;
          const tz = -Math.abs(norm) * 120;
          const ty = Math.abs(norm) * rootRect.width * 0.03;
          el.style.transform = `translateY(${ty}px) rotateY(${ry}deg) rotateX(${rx}deg) rotateZ(${rz}deg) translateZ(${tz}px)`;
        });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const measure = () => {
      const first = row.querySelector('[data-set-first]');
      if (first) {
        // width of one set incl. trailing gap
        let w = 0;
        let el = first;
        const gap = parseFloat(getComputedStyle(row).gap) || 0;
        while (el && !el.hasAttribute('data-set-last')) {
          w += el.offsetWidth + gap;
          el = el.nextElementSibling;
        }
        if (el) w += el.offsetWidth + gap;
        row.dataset.setW = w > 0 ? w : row.scrollWidth / 2;
      }
    };
    measure();
    const t = setTimeout(measure, 600);
    window.addEventListener('resize', measure);
    return () => { window.removeEventListener('resize', measure); clearTimeout(t); };
  }, []);

  // The grid-tile instance counter-scales to keep cards at full-viewport
  // screen size (the original crops a constant-size hero into the tile).
  useEffect(() => {
    if (interactive) return;
    const root = rootRef.current;
    if (!root) return;
    const apply = () => {
      const w = root.clientWidth;
      if (w > 0) root.style.transform = `scale(${window.innerWidth / w})`;
    };
    apply();
    const t = setTimeout(apply, 500);
    window.addEventListener('resize', apply);
    return () => { window.removeEventListener('resize', apply); clearTimeout(t); };
  }, [interactive]);

  const dragDistRef = useRef(0);
  const onPointerDown = (e) => {
    if (!interactive) return;
    dragDistRef.current = 0;
    const s = state.current;
    s.dragging = true;
    s.captured = false;
    s.lastX = e.clientX;
    s.dragDist = 0;
    s.velocity = 0;
    // NOTE: don't setPointerCapture yet — capturing on pointerdown retargets
    // the subsequent click to this container and breaks card clicks/flips.
  };
  const onPointerMove = (e) => {
    const s = state.current;
    const root = rootRef.current;
    if (root) {
      const r = root.getBoundingClientRect();
      s.tmx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
      s.tmy = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
    }
    if (!s.dragging) return;
    const rectNow = root ? root.getBoundingClientRect() : null;
    const ratio = rectNow && root.clientWidth ? rectNow.width / root.clientWidth : 1;
    const dx = (e.clientX - s.lastX) / (ratio || 1);
    s.lastX = e.clientX;
    s.dragDist += Math.abs(dx);
    dragDistRef.current += Math.abs(dx);
    if (s.dragDist > 5 && !s.captured) {
      s.captured = true;
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
    s.offset -= dx;
    s.velocity = -dx * 1.4;
  };
  const endDrag = () => { state.current.dragging = false; };

  const set1 = HERO_CARDS;
  const sets = [0, 1];
  let cardIdx = -1;

  return (
    <div
      className="hero-marquee"
      ref={rootRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={() => { state.current.tmx = 0; state.current.tmy = 0; endDrag(); }}
    >
      <div className="hero-marquee__bg" aria-hidden="true" />
      <div className="hero-marquee__stage">
        <div className="hero-marquee__row" ref={rowRef}>
          {sets.map((set) =>
            set1.map((card, i) => {
              cardIdx += 1;
              const myIdx = cardIdx;
              return (
                <Card
                  key={`${set}-${card.name}`}
                  card={card}
                  guardRef={dragDistRef}
                  eager={interactive && set === 0}
                  registerRef={(el) => {
                    cardRefs.current[myIdx] = el;
                    if (set === 0 && i === 0) el && el.setAttribute('data-set-first', '');
                    if (set === 0 && i === set1.length - 1) el && el.setAttribute('data-set-last', '');
                  }}
                />
              );
            })
          )}
        </div>
      </div>
      <div className="hero-marquee__headline">
        <h1 className="hero-marquee__title" aria-label="ramp.design">
          <span className="hero-marquee__wordmark" aria-hidden="true">
            {'ramp.design'.split('').map((ch, i) => (
              <span key={i} className="hero-marquee__char-mask">
                <span className="hero-marquee__char" style={{ '--wordmark-i': i }}>{ch}</span>
              </span>
            ))}
          </span>
        </h1>
      </div>
      <span className="sr-only" data-suffix={idSuffix} />
    </div>
  );
}
