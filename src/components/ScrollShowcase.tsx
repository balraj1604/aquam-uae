import { useEffect, useRef, useState } from 'react';
import { chapters, clamp, evaluateStory, smoothstep } from '../story';
import type { MonolithScene } from '../scene';
import { Arrow } from './Icons';

export function ScrollShowcase() {
  const section = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const chrome = useRef<HTMLDivElement>(null);
  const progressLine = useRef<HTMLDivElement>(null);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [fallback, setFallback] = useState(true);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let scene: MonolithScene | undefined;
    let disposed = false, frame = 0, current = 0, target = 0, lastIndex = -1, lastTime = 0;
    let top = 0, distance = 1;
    const measure = () => {
      if (!section.current) return;
      top = section.current.getBoundingClientRect().top + window.scrollY;
      distance = Math.max(1, section.current.offsetHeight - window.innerHeight);
      onScroll();
    };
    const render = (time: number) => {
      frame = 0;
      if (disposed) return;
      const dt = Math.min((time - lastTime) / 1000 || 0.016, 0.06); lastTime = time;
      current = preference.matches ? target : current + (target - current) * (1 - Math.exp(-dt * 13));
      if (Math.abs(target - current) < 0.00002) current = target;
      const state = evaluateStory(current);
      if (state.chapter !== lastIndex) { lastIndex = state.chapter; setChapterIndex(state.chapter); }
      scene?.update(current);
      const photoOpacity = preference.matches ? (state.chapter === 6 ? 1 : 0) : state.photo;
      if (photo.current) photo.current.style.opacity = String(photoOpacity);
      if (chrome.current) chrome.current.style.opacity = String(1 - photoOpacity);
      section.current?.style.setProperty('--chapter-opacity', String(1 - smoothstep(0.89, 0.925, current)));
      section.current?.style.setProperty('--landing-caption-opacity', String(smoothstep(0.55, 0.95, photoOpacity)));
      if (progressLine.current) progressLine.current.style.transform = `scaleX(${current})`;
      if (current !== target) frame = requestAnimationFrame(render);
    };
    const schedule = () => { if (!frame) { lastTime = performance.now() - 16; frame = requestAnimationFrame(render); } };
    function onScroll() {
      const next = clamp((window.scrollY - top) / distance);
      if (next !== target) { target = next; schedule(); }
    }
    const load = async () => {
      setReduced(preference.matches);
      if (preference.matches) { scene?.dispose(); scene = undefined; setFallback(true); measure(); return; }
      if (scene) return;
      try {
        const { createScene } = await import('../scene');
        if (disposed || preference.matches || !host.current) return;
        scene = createScene(host.current); scene.update(current); setFallback(false);
      } catch { setFallback(true); }
    };
    const lost = (event: Event) => { event.preventDefault(); scene?.dispose(); scene = undefined; setFallback(true); };
    const element = host.current;
    element?.addEventListener('webglcontextlost', lost, true);
    const resizeObserver = new ResizeObserver(measure); resizeObserver.observe(section.current!);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    preference.addEventListener('change', load);
    measure(); void load();
    return () => { disposed = true; cancelAnimationFrame(frame); scene?.dispose(); resizeObserver.disconnect(); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', measure); preference.removeEventListener('change', load); element?.removeEventListener('webglcontextlost', lost, true); };
  }, []);
  const goToChapter = (index: number) => {
    if (!section.current) return;
    const top = section.current.getBoundingClientRect().top + window.scrollY;
    const distance = section.current.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + chapters[index].target * distance, behavior: reduced ? 'instant' : 'smooth' });
  };
  const chapter = chapters[chapterIndex];
  return <section ref={section} className="scroll-story" id="mechanism" aria-label="Explore the AQ-20X, from air to water">
    <div className="story-stage">
      <div className="story-topline"><span>THE DESERT MONOLITH</span><span>JAPANESE ENGINEERING · UAE EDITION</span></div>
      <div className="story-photo" ref={photo} aria-hidden="true"><img src="./images/hero-desert-aq20x.jpg" alt="" /><div className="landing-caption"><span className="eyebrow">A NEW KIND OF OASIS</span><p>The essential,<br /><em>reimagined.</em></p></div></div>
      <div className="story-chrome" ref={chrome}>
        <div className={`story-copy ${chapterIndex === 0 ? 'is-arrival' : ''}`} key={chapter.id}>
          <p className="eyebrow"><span className="red-dash" />{chapter.eyebrow}</p>
          {chapterIndex === 0 ? <h1>Water, drawn <br />from <em>desert air.</em></h1> : <h1>{chapter.title}</h1>}
          <p className="story-description">{chapter.description}</p>
          {chapterIndex === 0 ? <button className="text-link story-start" onClick={() => goToChapter(1)}>EXPLORE THE EXTRAORDINARY <Arrow /></button> : <p className="technical story-detail">{chapter.detail}</p>}
        </div>
        <div className="story-visual">
          <div className="visual-coordinate coordinate-left" aria-hidden="true">25°12′N</div>
          <div className="scene-host" ref={host} />
          {fallback && <img className="scene-fallback" src="./images/aq-20x.png" alt="AQ-20X brushed-bronze atmospheric water generator" />}
          <span className="visual-caption technical">AQ–20X <span>ATMOSPHERIC WATER GENERATOR</span></span>
          <div className="visual-coordinate coordinate-right" aria-hidden="true">55°16′E</div>
        </div>
        <aside className="story-fact" key={`${chapter.id}-fact`}>
          <span className="technical">{String(chapterIndex).padStart(2, '0')} / 06</span>
          <div className="fact-rule" />
          <strong>{chapter.metric}</strong><span className="technical">{chapter.unit}</span><p>{chapter.caption}</p>
          <span className="technical story-fact-bottom">{chapterIndex === 0 ? 'NO PIPES. NO BOTTLES.' : 'THE ART OF ATMOSPHERIC WATER'}</span>
        </aside>
        <div className="scroll-note"><span className="scroll-stem" />{reduced ? 'SCROLL TO DISCOVER' : 'SCROLL TO REVEAL'}<span className="technical">AIR → WATER</span></div>
      </div>
      <div className="chapter-navigation">
        <div className="chapter-progress" ref={progressLine} />
        <nav aria-label="Mechanism chapters">{chapters.map((item, index) => <button key={item.id} onClick={() => goToChapter(index)} aria-current={chapterIndex === index ? 'step' : undefined} aria-label={`${String(index).padStart(2, '0')} ${item.short}`}><span className="chapter-number">{String(index).padStart(2, '0')}</span><span className="chapter-name">{item.short}</span><span className="chapter-dot" /></button>)}</nav>
      </div>
      <a className="skip-experience" href="#collection">SKIP TO COLLECTION <Arrow /></a>
    </div>
  </section>;
}
