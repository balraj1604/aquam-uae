import { useEffect, useRef } from 'react';
import { media, scrollBehavior } from '../lib/media';

const FRAME_COUNT = 168;
const stages = [
  ['01', 'HEPA + Activated Carbon Intake', 'Airborne particulate & odor removal'],
  ['02', 'Atmospheric Condenser Coils', 'Dew-point cooling & condensation'],
  ['03', '3-Stage Water Filtration', 'Sediment · UF Hollow-Fiber · Post-Carbon'],
  ['04', 'Natural-Stone Bio-Mineral Chamber', 'Balanced Japanese mineral infusion'],
  ['05', 'Patented UV-C Circulation Tank', 'Japan Patent No. 7525218 · 4–10°C chilled'],
];
const clamp = (value: number) => Math.max(0, Math.min(1, value));
const fade = (value: number, start: number, end: number) => clamp((value - start) / (end - start));
const smoothstep = (value: number, start: number, end: number) => {
  const t = fade(value, start, end);
  return t * t * (3 - 2 * t);
};

export function ScrollShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const desertRef = useRef<HTMLImageElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const loadingRef = useRef<HTMLDivElement>(null);
  const jump = (progress: number) => {
    const section = sectionRef.current!, viewport = viewportRef.current!;
    window.scrollTo({ top: section.offsetTop + (section.offsetHeight - viewport.offsetHeight) * progress, behavior: scrollBehavior() });
  };

  useEffect(() => {
    const section = sectionRef.current!, canvas = canvasRef.current!, viewport = viewportRef.current!;
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) return;
    const abort = new AbortController();
    const frames = new Map<number, ImageBitmap | HTMLImageElement>();
    const encoded = new Map<number, Blob>();
    const decoding = new Set<number>();
    const decodeFailed = new Set<number>();
    const keyframes = new Set([0, ...Array.from({ length: 21 }, (_, i) => i * 8), FRAME_COUNT - 1]);
    const priority = new Set([...keyframes, ...Array.from({ length: 18 }, (_, i) => i), ...Array.from({ length: 12 }, (_, i) => FRAME_COUNT - 12 + i)]);
    const poster = posterRef.current!;
    const overlays = Array.from(viewport.querySelectorAll<HTMLElement>('[data-overlay]'));
    const callouts = Array.from(viewport.querySelectorAll<HTMLElement>('[data-callout]'));
    const chapterButtons = Array.from(viewport.querySelectorAll<HTMLButtonElement>('.chapter-rail button'));
    const counter = viewport.querySelector<HTMLElement>('.frame-counter')!;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false, raf = 0, width = 0, height = 0, dpr = 1;
    let targetProgress = 0, smoothedProgress = 0, lastDrawn = -2, loaded = 0, active = true, dirty = true;
    let lastTime = performance.now(), previousChapter = -1;

    const nearest = (index: number) => {
      if (frames.has(index)) return index;
      for (let distance = 1; distance < FRAME_COUNT; distance++) {
        if (frames.has(index - distance)) return index - distance;
        if (frames.has(index + distance)) return index + distance;
      }
      return -1;
    };

    const draw = (source: CanvasImageSource, sourceWidth: number, sourceHeight: number, progress: number) => {
      const mobile = width < 768;
      const mechanism = fade(progress, .16, .22) * (1 - fade(progress, .54, .62));
      const desert = fade(progress, .60, .70);
      const compact = height < 740;
      const landing = smoothstep(progress, .78, .86);
      const top = (mobile ? (compact ? 300 : 345) + mechanism * 85 - desert * (compact ? 204 : 249) : 94) * (1 - landing);
      const bottom = (mobile ? 56 + desert * (compact ? 205 : 220) : 46) * (1 - landing);
      const pictureHeight = Math.max(130, height - top - bottom);
      // Cover a responsive safe area: preserve the entire monolith, leaving the HUD outside it.
      const scale = Math.max(width / sourceWidth, pictureHeight / sourceHeight);
      const drawnWidth = sourceWidth * scale, drawnHeight = sourceHeight * scale;
      const x = (width - drawnWidth) / 2, y = top + (pictureHeight - drawnHeight) / 2;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Extend only the edge pixels into the letterbox; no duplicate machine or blank flash.
      context.filter = 'blur(16px)';
      context.drawImage(source, 0, 0, sourceWidth, 1, x - 32, -32, drawnWidth + 64, top + 64);
      context.drawImage(source, 0, sourceHeight - 1, sourceWidth, 1, x - 32, height - bottom - 32, drawnWidth + 64, bottom + 64);
      context.filter = 'none';
      context.save(); context.beginPath(); context.rect(0, top, width, pictureHeight); context.clip();
      context.drawImage(source, x, y, drawnWidth, drawnHeight); context.restore();
      canvas.dataset.ready = 'true';
      poster.style.opacity = '0';
    };

    const show = (element: HTMLElement, opacity: number) => {
      element.style.opacity = String(opacity);
      element.style.setProperty('--overlay-y', `${reducedMotion.matches ? 0 : (1 - opacity) * 10}px`);
      element.style.visibility = opacity < .01 ? 'hidden' : 'visible';
      element.inert = opacity < .1;
    };

    const tick = (time: number) => {
      raf = 0;
      if (disposed || !active || document.hidden) return;
      const dt = Math.min(.05, Math.max(0, (time - lastTime) / 1000)); lastTime = time;
      const alpha = 1 - Math.exp(-10 * dt);
      const previousProgress = smoothedProgress;
      smoothedProgress = reducedMotion.matches ? targetProgress : smoothedProgress + (targetProgress - smoothedProgress) * alpha;
      if (Math.abs(targetProgress - smoothedProgress) < .00001) smoothedProgress = targetProgress;
      const index = Math.round(smoothedProgress * (FRAME_COUNT - 1));
      prepareNearby(index);
      const available = nearest(index);
      const reframing = (width < 768 && smoothedProgress > .16 && smoothedProgress < .70) || (smoothedProgress > .78 && smoothedProgress < .86);
      if (dirty || available !== lastDrawn || (reframing && previousProgress !== smoothedProgress)) {
        const source = frames.get(available);
        if (source) draw(source, source.width, source.height, smoothedProgress);
        else if (poster.complete && poster.naturalWidth) draw(poster, poster.naturalWidth, poster.naturalHeight, smoothedProgress);
        lastDrawn = available; dirty = false;
      }
      canvas.dataset.frame = String(available + 1);
      counter.textContent = `${String(index + 1).padStart(3, '0')} / 168`;
      show(overlays[0], 1 - smoothstep(smoothedProgress, .14, .18));
      show(overlays[1], smoothstep(smoothedProgress, .19, .22) * (1 - smoothstep(smoothedProgress, .54, .59)));
      show(overlays[2], smoothstep(smoothedProgress, .62, .68));
      callouts.forEach((element, i) => show(element, smoothstep(smoothedProgress, .205 + i * .043, .23 + i * .043) * (1 - smoothstep(smoothedProgress, .54, .59))));
      desertRef.current!.style.opacity = String(smoothstep(smoothedProgress, .86, .95));
      indicatorRef.current!.style.opacity = String(1 - smoothstep(smoothedProgress, .005, .045));
      viewport.style.setProperty('--progress', String(smoothedProgress));
      viewport.style.setProperty('--arrival-hud', String(smoothstep(smoothedProgress, .04, .10)));
      const chapter = smoothedProgress < .19 ? 0 : smoothedProgress < .62 ? 1 : 2;
      if (chapter !== previousChapter) {
        chapterButtons.forEach((button, i) => { button.setAttribute('aria-current', i === chapter ? 'step' : 'false'); });
        previousChapter = chapter;
      }
      if (smoothedProgress !== targetProgress) raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf && !disposed && active && !document.hidden) {
        lastTime = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      targetProgress = clamp(-rect.top / Math.max(1, section.offsetHeight - height));
      active = rect.bottom > 0 && rect.top < window.innerHeight;
      wake();
    };
    const resize = () => {
      width = viewport.clientWidth; height = viewport.clientHeight; dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = 'high';
      dirty = true; onScroll();
    };
    const onPoster = () => { dirty = true; wake(); };
    const onVisibility = () => { lastTime = performance.now(); if (!document.hidden) wake(); };
    poster.addEventListener('load', onPoster);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    reducedMotion.addEventListener('change', wake);
    const resizeObserver = new ResizeObserver(resize); resizeObserver.observe(viewport);
    resize(); smoothedProgress = targetProgress;
    // Paint the HTML-preloaded poster before any of the sequence requests finish.
    if (poster.complete && poster.naturalWidth) draw(poster, poster.naturalWidth, poster.naturalHeight, smoothedProgress);

    const trimCache = () => {
      const index = Math.round(smoothedProgress * (FRAME_COUNT - 1));
      const expendable = [...frames.keys()].filter(key => !keyframes.has(key)).sort((a, b) => Math.abs(b - index) - Math.abs(a - index));
      while (frames.size > 40 && expendable.length) {
        const key = expendable.shift()!, source = frames.get(key)!;
        if ('close' in source) source.close();
        frames.delete(key);
      }
      canvas.dataset.decoded = String(frames.size);
    };
    const decodeFrame = async (index: number) => {
      const blob = encoded.get(index);
      if (!blob || disposed || frames.has(index) || decoding.has(index) || decodeFailed.has(index)) return;
      decoding.add(index);
      try {
        let source: ImageBitmap | HTMLImageElement;
        if ('createImageBitmap' in window) {
          // Keep the supplied 1920px detail; bound decoded memory instead of downsampling.
          source = await createImageBitmap(blob);
        } else {
          const image = new Image(), url = URL.createObjectURL(blob); image.src = url;
          try { await image.decode(); source = image; } finally { URL.revokeObjectURL(url); }
        }
        if (disposed) { if ('close' in source) source.close(); return; }
        frames.set(index, source); trimCache();
        dirty = true; wake();
      } catch { decodeFailed.add(index); }
      finally { decoding.delete(index); }
    };
    const prepareNearby = (index: number) => {
      const direction = targetProgress >= smoothedProgress ? 1 : -1;
      const queue = [index];
      for (let distance = 1; distance <= 8; distance++) queue.push(index + distance * direction, index - distance * direction);
      queue.push(...keyframes);
      for (const key of queue) {
        if (decoding.size >= 4) break;
        if (encoded.has(key) && !frames.has(key) && !decoding.has(key) && !decodeFailed.has(key)) void decodeFrame(key);
      }
    };
    const loadFrame = async (index: number) => {
      try {
        const response = await fetch(media(`frames/frame-${String(index + 1).padStart(4, '0')}.webp`), { signal: abort.signal });
        if (!response.ok) throw new Error('Frame unavailable');
        const blob = await response.blob();
        if (disposed) return;
        encoded.set(index, blob); loaded++;
        if (loadingRef.current) { loadingRef.current.style.setProperty('--loaded', String(loaded / FRAME_COUNT)); loadingRef.current.setAttribute('aria-label', `${loaded} of 168 frames loaded`); }
        prepareNearby(Math.round(smoothedProgress * (FRAME_COUNT - 1)));
      } catch { /* Keep the last decoded frame or poster visible on an interrupted connection. */ }
    };
    const batches = async (queue: number[]) => {
      for (let start = 0; start < queue.length && !disposed; start += 4) {
        await Promise.all(queue.slice(start, start + 4).map(loadFrame));
        await new Promise(resolve => setTimeout(resolve, 16));
      }
    };
    const preload = async () => {
      // Start all priority requests together; the poster and HD photograph load eagerly in markup.
      await Promise.all([...priority].map(loadFrame));
      if (!disposed && loadingRef.current) loadingRef.current.dataset.complete = 'true';
      await batches(Array.from({ length: FRAME_COUNT }, (_, i) => i).filter(i => !encoded.has(i)));
      // Retry failures once; a missing frame never clears the canvas.
      if (!disposed && encoded.size < FRAME_COUNT) await batches(Array.from({ length: FRAME_COUNT }, (_, i) => i).filter(i => !encoded.has(i)));
      if (!disposed) canvas.dataset.loaded = String(encoded.size);
    };
    void preload();
    return () => {
      disposed = true; abort.abort(); cancelAnimationFrame(raf); resizeObserver.disconnect();
      window.removeEventListener('scroll', onScroll); document.removeEventListener('visibilitychange', onVisibility);
      reducedMotion.removeEventListener('change', wake); poster.removeEventListener('load', onPoster);
      frames.forEach(source => { if ('close' in source) source.close(); }); frames.clear(); encoded.clear();
    };
  }, []);

  return <section className="scroll-story" ref={sectionRef} id="arrival" aria-label="The AQ-20X atmospheric water story">
    <span className="story-anchor mechanism-anchor" id="mechanism" /><span className="story-anchor desert-anchor" id="desert" />
    <div className="story-viewport" ref={viewportRef}>
      <img ref={posterRef} className="story-poster" src={media('poster.webp')} alt="Seamless brushed-bronze AQUAM monolith, standing on warm stone" fetchPriority="high" />
      <canvas ref={canvasRef} className="story-canvas" aria-label="Scroll to open the bronze monolith, reveal its five water purification stages and arrive in the Arabian dunes" role="img" />
      <img ref={desertRef} className="story-desert-hd" src={media('editorial/desert-hero-aq20x-hd.webp')} width={1920} height={1080} alt="" aria-hidden="true" loading="eager" fetchPriority="high" decoding="async" />
      <div className="arrival-copy story-overlay" data-overlay="arrival"><p className="eyebrow">AQUAM · TOKYO — UAE</p><h1>Water from<br />thin air.</h1><p className="hero-spec technical">20 L / DAY&nbsp; · &nbsp;4–10°C&nbsp; · &nbsp;ZERO PLUMBING</p><div className="hero-actions"><a className="button button-dark" href="#collection">Explore Collection</a></div></div>
      <div className="mechanism-overlay story-overlay" data-overlay="mechanism"><div className="mechanism-heading"><p className="eyebrow">02 / BENEATH THE BRONZE</p><h2>Pure by design.</h2><p>Five stages. One extraordinary glass.</p></div><div className="callout-grid">{stages.map(([number, title, detail], i) => <article key={number} className={`stage-callout callout-${i + 1}`} data-callout={number}><span className="stage-index technical">{number}</span><div><h3>{title}</h3><p>{detail}</p></div></article>)}</div></div>
      <div className="desert-copy story-overlay" data-overlay="desert"><p className="eyebrow">03 / A NEW HORIZON</p><h2>From Tokyo studio<br />to Arabian dunes.</h2><p>Japanese precision, at home in the Emirates.</p><a className="text-link" href="#ritual">A closer look</a></div>
      <nav className="chapter-rail" aria-label="Story chapters"><div className="rail-track"><span /></div>{[['01', 'Arrival', 0], ['02', 'Mechanism', .46], ['03', 'Desert', .87]].map(([number, label, progress]) => <button key={number} onClick={() => jump(Number(progress))} aria-label={`Go to ${label} chapter`} aria-current={number === '01' ? 'step' : undefined}><span className="technical">{number}</span><span className="rail-label">{label}</span></button>)}</nav>
      <div className="story-bottom technical"><span>AQ-20X <span className="bottom-divider">/</span> THE ATMOSPHERIC MONOLITH</span><span className="frame-counter">001 / 168</span><span className="story-location">TOKYO → UAE <span className="status-dot" /></span></div>
      <div ref={loadingRef} className="frame-loading" role="img" aria-label="Loading cinematic frames"><span /><small className="technical">LOADING SEQUENCE</small></div>
      <span ref={indicatorRef} className="scroll-indicator" aria-hidden="true"><span /></span>
    </div>
  </section>;
}
