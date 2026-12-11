import { useCallback, useEffect, useRef, useState } from 'react';
import HeroMarquee, { RampMark } from './HeroMarquee';
import LifeGlobe from './LifeGlobe';
import { CaseCell, FooterGun, GreenCircle, HowWeBuild, Reveal } from './sections';
import { APPLY_URL, CASE_STUDIES, cs } from './data';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'fun', label: 'Fun' },
  { id: 'philosophy', label: 'Philosophy' },
];

const clamp01 = (v) => Math.max(0, Math.min(1, v));

export default function App() {
  const scrollerRef = useRef(null);
  const heroFixedRef = useRef(null);
  const tileRef = useRef(null);
  const stageRef = useRef(null);
  const [navScrolled, setNavScrolled] = useState(false);
  const [navIn, setNavIn] = useState(false);
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [viewer, setViewer] = useState(null); // {item, listIndex|null}
  const [photo, setPhoto] = useState(null);
  const [tileNear, setTileNear] = useState(false);
  const gateRef = useRef(0);

  /* ------------------------------ nav (fixed) ------------------------------ */
  const scrollToSection = useCallback((id) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    setMenuOpen(false);
    if (id === 'home') {
      scroller.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + scroller.scrollTop - 8;
    scroller.scrollTo({ top, behavior: 'smooth' });
  }, []);

  /* The original reveals its chrome only once the hero media is ready
     (a blank beat on load), so the nav fades in on the same cue. */
  useEffect(() => {
    const t = setTimeout(() => setNavIn(true), 980);
    return () => clearTimeout(t);
  }, []);

  /* --------------------- lazy-mount the hero tile --------------------- */
  useEffect(() => {
    const tile = tileRef.current;
    const scroller = scrollerRef.current;
    if (!tile || !scroller) return;
    const io = new IntersectionObserver(
      (es) => { if (es[0].isIntersecting) { setTileNear(true); io.disconnect(); } },
      { root: scroller, rootMargin: '700px 0px 700px 0px' }
    );
    io.observe(tile);
    return () => io.disconnect();
  }, []);

  /* --------------------------- hero gate scrub --------------------------- */
  useEffect(() => {
    const scroller = scrollerRef.current;
    const introT0 = performance.now();
    let raf = 0;
    let ticking = false;
    const update = () => {
      ticking = false;
      const st = scroller.scrollTop;
      const vh = window.innerHeight;
      const scrub = vh * 0.56;
      const p = clamp01(st / scrub);
      gateRef.current = p;
      setNavScrolled((prev) => {
        const next = st > 24;
        return prev === next ? prev : next;
      });
      const hero = heroFixedRef.current;
      const tile = tileRef.current;
      const stage = stageRef.current;
      if (hero && tile) {
        // Rect/crop morph: the panel box itself lerps from the full viewport
        // to the first grid tile (measured against the original: progress is
        // smootherstepped, radius ~87.27 * q^1.45, stage fades in with q).
        const q = p * p * p * (p * (p * 6 - 15) + 10);
        const vw = window.innerWidth;
        const rect = tile.getBoundingClientRect();
        const tileTopAtP1 = rect.top - (scrub - st);
        const pastScrub = Math.max(0, st - scrub);
        const left = rect.left * q;
        const top = tileTopAtP1 * q - pastScrub;
        const width = vw + (rect.width - vw) * q;
        const height = vh + (rect.height - vh) * q;
        hero.style.transform = 'none';
        hero.style.left = `${left}px`;
        hero.style.top = `${top}px`;
        hero.style.width = `${width}px`;
        hero.style.height = `${height}px`;
        const intro = clamp01((performance.now() - introT0 - 950) / 650);
        const inner = hero.firstElementChild;
        if (inner) {
          inner.style.transform = `scale(${vw / width})`;
          inner.style.opacity = String(intro);
        }
        const radius = Math.min(87.27, height * 0.21) * Math.pow(q, 1.45);
        hero.style.borderRadius = `${radius}px`;
        hero.style.clipPath = `inset(0px round ${radius}px)`;
        hero.style.opacity = String(st <= scrub ? 1 : clamp01(1 - pastScrub / 60));
        const tileInner = tile.firstElementChild;
        if (tileInner) tileInner.style.opacity = String(clamp01((p - 0.75) / 0.25));
        hero.style.visibility = st > scrub + 70 ? 'hidden' : '';
        if (stage) stage.style.opacity = String(q);
      }
      // Scrollspy: last section whose top passed (scrollTop + 100); once past
      // Philosophy's bottom - 100 nothing is current (matches the original).
      const secs = ['work', 'fun', 'philosophy'].map((id) => document.getElementById(id));
      if (secs.every(Boolean)) {
        const tops = secs.map((el) => el.getBoundingClientRect().top + st);
        const philBottom = secs[2].getBoundingClientRect().bottom + st;
        let next = 'home';
        if (tops[0] - 100 <= st) next = 'work';
        if (tops[1] - 100 <= st) next = 'fun';
        if (tops[2] - 100 <= st) next = 'philosophy';
        if (st >= philBottom - 100) next = '';
        setActive((prev) => (prev === next ? prev : next));
      }
      // Keep the intro fade smooth: self-schedule frames until it completes.
      if (performance.now() - introT0 < 1800 && !ticking) {
        ticking = true;
        raf = requestAnimationFrame(update);
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(update);
      }
    };
    update();
    const introTimers = [setTimeout(update, 900), setTimeout(update, 1300), setTimeout(update, 1750)];
    // The fixed hero covers the viewport; forward wheel gestures to the
    // scroller so scrolling keeps working while the panel is interactive.
    const heroEl = heroFixedRef.current;
    const onWheel = (e) => {
      if (!e.ctrlKey && Math.abs(e.deltaY) >= Math.abs(e.deltaX)) {
        e.preventDefault();
        scroller.scrollTop += e.deltaY;
      }
    };
    heroEl?.addEventListener('wheel', onWheel, { passive: false });
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      introTimers.forEach(clearTimeout);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      heroEl?.removeEventListener('wheel', onWheel);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* --------------------------------- viewer -------------------------------- */
  const openCase = useCallback((item) => {
    const listIndex = CASE_STUDIES.findIndex((c) => c.id === item.id);
    setViewer({ item, listIndex: listIndex >= 0 ? listIndex : null });
  }, []);

  const stepViewer = useCallback((dir) => {
    setViewer((v) => {
      if (!v || v.listIndex == null) return v;
      const n = CASE_STUDIES.length;
      const idx = (v.listIndex + dir + n) % n;
      return { item: CASE_STUDIES[idx], listIndex: idx };
    });
  }, []);

  useEffect(() => {
    if (!viewer && !photo) return;
    const onKey = (e) => {
      if (e.key === 'Escape') { setViewer(null); setPhoto(null); }
      if (viewer && e.key === 'ArrowRight') stepViewer(1);
      if (viewer && e.key === 'ArrowLeft') stepViewer(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [viewer, photo, stepViewer]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (scroller) scroller.style.overflowY = viewer || photo || menuOpen ? 'hidden' : '';
  }, [viewer, photo, menuOpen]);

  const watchPost = useCallback((post) => {
    setViewer({ item: { title: post.title, src: post.src, poster: post.poster, name: post.meta }, listIndex: null });
  }, []);

  /* --------------------------------- render -------------------------------- */
  return (
    <div className="app">
      {/* ------------------------------- top nav ------------------------------ */}
      <header className={`v2-top-nav${navScrolled ? ' is-scrolled' : ''}${navIn ? ' is-in' : ''}`}>
        <a
          className="v2-top-nav__brand"
          href="#home"
          aria-label="Ramp Design home"
          onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
        >
          <RampMark />
        </a>
        <nav className="v2-section-nav" aria-label="Homepage sections">
          <ul className="v2-section-nav__list">
            {NAV_LINKS.map(({ id, label }) => (
              <li key={id} className="v2-section-nav__item">
                <a
                  className="v2-section-nav__link"
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  onClick={(e) => { e.preventDefault(); scrollToSection(id); }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="v2-mobile-menu-toggle"
          aria-label={menuOpen ? 'Close section menu' : 'Open section menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
        <div className="v2-nav-cta-group">
          <a className="v2-blog-nav" href="https://ramp.design/blog">
            <span className="v2-blog-nav__label">Blog</span>
          </a>
          <a className="v2-apply-nav" href={APPLY_URL} target="_blank" rel="noreferrer">
            <span className="v2-apply-nav__label">Apply now <span aria-hidden="true" className="arrow">↗</span></span>
          </a>
        </div>
      </header>

      {menuOpen && (
        <div className="v2-mobile-menu" role="dialog" aria-label="Section menu">
          <ul className="v2-mobile-menu__list">
            {NAV_LINKS.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} onClick={(e) => { e.preventDefault(); scrollToSection(id); }}>{label}</a>
              </li>
            ))}
          </ul>
          <div className="v2-mobile-menu__actions">
            <a href="https://ramp.design/blog">Blog</a>
            <a href={APPLY_URL} target="_blank" rel="noreferrer">Apply now ↗</a>
          </div>
        </div>
      )}

      {/* ------------------------------ hero (fixed gate layer) ------------------------------ */}
      <div className="ssg-hero" aria-hidden="false">
        <div className="ssg-hero__transform" ref={heroFixedRef}>
          <HeroMarquee interactive />
        </div>
      </div>

      {/* --------------------------------- scroller --------------------------------- */}
      <div className="scroller ssg-root" ref={scrollerRef}>
        <div className="ssg-scrub" aria-hidden="true" />
        <div className="ssg-stage" ref={stageRef}>
          <div className="latest-landing-sections">
            {/* ------------------------------- work ------------------------------- */}
            <section id="work" className="v2-major-section v2-major-section--work">
              <h2 className="sr-only">Our work</h2>
              <Reveal className="cs-head">
                <span className="cs-eyebrow">Case studies</span>
                <h2 className="cs-title">
                  A whole world of design at Ramp<span className="cs-title__dot">.</span>
                </h2>
              </Reveal>

              <div className="cs-grid">
                <div className="cs-grid__row cs-grid__row--hero-aspect" style={{ gridTemplateColumns: '1fr 1fr' }}>
                  <div
                    className="cs-cell cs-cell--hero-tile"
                    ref={tileRef}
                    role="button"
                    tabIndex={0}
                    aria-label="Open ramp.design hero"
                    onClick={() => scrollToSection('home')}
                    onKeyDown={(e) => { if (e.key === 'Enter') scrollToSection('home'); }}
                  >
                    {tileNear ? (
                      <HeroMarquee interactive={false} idSuffix="tile" />
                    ) : (
                      <div className="hero-marquee hero-marquee--placeholder" aria-hidden="true" />
                    )}
                  </div>
                  <CaseCell item={cs('azeem-mic-wave')} idx={0} onOpen={openCase} />
                </div>

                <div className="cs-grid__row" style={{ gridTemplateColumns: '3fr 4fr' }}>
                  <CaseCell item={cs('penny')} idx={1} onOpen={openCase} />
                  <CaseCell item={cs('charts-glow-up')} idx={2} onOpen={openCase} />
                </div>

                <div className="cs-grid__row cs-grid__row--solo">
                  <CaseCell item={cs('solar-system-teaser')} idx={3} onOpen={openCase} />
                </div>

                <div className="cs-grid__row" style={{ gridTemplateColumns: '4fr 3fr' }}>
                  <CaseCell item={cs('mobile')} idx={4} onOpen={openCase} />
                  <GreenCircle onOpen={() => {}} />
                </div>

                <div className="cs-grid__row cs-grid__row--solo">
                  <CaseCell item={cs('designing-onramp-2026')} idx={5} onOpen={openCase} />
                </div>

                <div className="cs-grid__row" style={{ gridTemplateColumns: '2fr 3fr' }}>
                  <CaseCell item={cs('ramp-emerging-talent-demo')} idx={6} onOpen={openCase} />
                  <CaseCell item={cs('stack-demo')} idx={7} onOpen={openCase} />
                </div>

                <div className="cs-grid__row" style={{ gridTemplateColumns: '3fr 2fr' }}>
                  <CaseCell item={cs('swag-sizzle')} idx={8} onOpen={openCase} />
                  <CaseCell item={cs('lovefinance')} idx={9} onOpen={openCase} />
                </div>

                <div className="cs-grid__row" style={{ gridTemplateColumns: '1fr 1fr' }}>
                  <CaseCell item={cs('agents-website-2')} idx={10} onOpen={openCase} />
                  <CaseCell item={cs('tv')} idx={11} onOpen={openCase} />
                </div>
              </div>
            </section>

            {/* -------------------------------- fun -------------------------------- */}
            <section id="fun" className="v2-major-section v2-major-section--people">
              <div id="team" className="meet-section">
                <div className="life-at-ramp" aria-labelledby="life-at-ramp-title">
                  <LifeGlobe onOpenPhoto={setPhoto} />
                </div>
              </div>
            </section>

            {/* ------------------------------ philosophy ------------------------------ */}
            <section id="philosophy" className="v2-major-section v2-major-section--writing">
              <HowWeBuild onWatch={watchPost} />
            </section>

            {/* ------------------------------- careers ------------------------------- */}
            <section id="careers" className="v2-major-section v2-major-section--careers" aria-labelledby="careers-title">
              <footer className="receipt-gun-footer">
                <Reveal className="receipt-gun-footer__invitation">
                  <h2 id="careers-title" className="receipt-gun-footer__title">Build with us</h2>
                  <a className="receipt-gun-footer__cta" href={APPLY_URL} target="_blank" rel="noreferrer">
                    Apply now <span aria-hidden="true">↗</span>
                  </a>
                </Reveal>
                <FooterGun />
              </footer>
            </section>
          </div>
        </div>
      </div>

      {/* ------------------------------ case viewer ------------------------------ */}
      {viewer && (
        <div className="csd" role="dialog" aria-modal="true" aria-label={viewer.item.title}>
          <button type="button" className="photo-lightbox-close" aria-label="Close" onClick={() => setViewer(null)}>×</button>
          {viewer.listIndex != null && (
            <>
              <button type="button" className="csd__nav csd__nav--prev" aria-label="Previous case study" onClick={() => stepViewer(-1)}>←</button>
              <button type="button" className="csd__nav csd__nav--next" aria-label="Next case study" onClick={() => stepViewer(1)}>→</button>
            </>
          )}
          <div className="csd__stage" onClick={(e) => e.stopPropagation()}>
            <video
              key={viewer.item.src}
              src={viewer.item.src}
              poster={viewer.item.poster}
              autoPlay
              muted
              loop
              playsInline
              controls
              className="csd__video"
            />
            <div className="csd__meta">
              <div className="csd__titles">
                <h3>{viewer.item.title}</h3>
                {viewer.item.name && <p>{viewer.item.name}</p>}
              </div>
              {viewer.item.link && (
                <a className="csd__outbound" href={viewer.item.link} target="_blank" rel="noreferrer">
                  View <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>
          <button type="button" className="csd__backdrop" aria-label="Close viewer" onClick={() => setViewer(null)} />
        </div>
      )}

      {/* ----------------------------- photo lightbox ----------------------------- */}
      {photo && (
        <div className="life-photo-detail" role="dialog" aria-modal="true" aria-label={photo.caption}>
          <button type="button" className="photo-lightbox-close" aria-label="Close" onClick={() => setPhoto(null)}>×</button>
          <figure className="life-photo-detail__stage">
            <img src={photo.src.replace('w=640', 'w=1600')} alt={photo.caption} className="life-photo-detail__image" />
            <figcaption className="life-photo-detail__caption">{photo.caption}</figcaption>
          </figure>
          <button type="button" className="life-photo-detail__backdrop" aria-label="Close" onClick={() => setPhoto(null)} />
        </div>
      )}
    </div>
  );
}
