import { useEffect, useRef, useState } from "react";
import { media } from "../lib/media";
import { filtrationStages } from "../data/products";

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const fade = (p: number, a: number, b: number) => {
  const t = clamp((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export function ScrollShowcase() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const sectionRef = useRef<HTMLElement>(null),
    viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null),
    posterRef = useRef<HTMLImageElement>(null),
    desertRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    // This guard runs before creating queues, fetching or decoding any frame.
    if (reduced) return;
    const section = sectionRef.current!,
      viewport = viewportRef.current!,
      canvas = canvasRef.current!,
      poster = posterRef.current!;
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return;
    const ctx = context;
    const mobile = window.innerWidth < 768;
    // 84 frames including the final frame on mobile; 168 on desktop.
    const indices = Array.from({ length: mobile ? 84 : 168 }, (_, i) =>
      mobile ? i * 2 + 1 : i,
    );
    const keyframes = new Set([
      indices[0],
      indices[Math.floor(indices.length * 0.33)],
      indices[Math.floor(indices.length * 0.66)],
      167,
    ]);
    const frames = new Map<number, ImageBitmap>();
    const blobs = new Map<number, Blob>(),
      pending = new Set<number>(),
      failed = new Set<number>(),
      decoding = new Set<number>();
    const abort = new AbortController();
    const overlays = [
      ...viewport.querySelectorAll<HTMLElement>("[data-overlay]"),
    ];
    const callouts = [
      ...viewport.querySelectorAll<HTMLElement>("[data-callout]"),
    ];
    let disposed = false,
      raf = 0,
      activeFetches = 0,
      target = 0,
      progress = 0,
      width = 0,
      height = 0,
      dpr = 1,
      dirty = true,
      lastFrame = -1,
      previousTime = 0;
    const indexAt = (p: number) =>
      indices[Math.round(p * (indices.length - 1))];
    const closeBitmap = (bitmap: ImageBitmap) => bitmap.close();
    const wake = () => {
      if (
        !disposed &&
        !raf &&
        !document.hidden &&
        section.getBoundingClientRect().bottom > 0
      )
        raf = requestAnimationFrame(tick);
    };
    const decode = async (index: number) => {
      if (
        disposed ||
        frames.has(index) ||
        decoding.has(index) ||
        !blobs.has(index) ||
        decoding.size >= 2
      )
        return;
      decoding.add(index);
      try {
        const source = await createImageBitmap(blobs.get(index)!);
        if (disposed) {
          source.close();
          return;
        }
        frames.set(index, source);
        const distant = [...frames.keys()]
          .filter((i) => !keyframes.has(i))
          .sort(
            (a, b) =>
              Math.abs(b - indexAt(progress)) - Math.abs(a - indexAt(progress)),
          );
        while (frames.size > 14 && distant.length) {
          const i = distant.shift()!;
          closeBitmap(frames.get(i)!);
          frames.delete(i);
        }
        dirty = true;
        wake();
      } catch {
        failed.add(index);
      } finally {
        decoding.delete(index);
      }
    };
    const nearby = () => {
      const at = indexAt(progress);
      [...indices]
        .sort((a, b) => Math.abs(a - at) - Math.abs(b - at))
        .slice(0, 5)
        .forEach((i) => {
          if (!failed.has(i)) void decode(i);
        });
    };
    const pump = () => {
      if (disposed) return;
      // Re-evaluate priority after every completion, so fast scrolling changes the queue immediately.
      const at = indexAt(target);
      const queue = indices
        .filter((i) => !blobs.has(i) && !pending.has(i) && !failed.has(i))
        .sort(
          (a, b) =>
            Number(keyframes.has(b)) - Number(keyframes.has(a)) ||
            Math.abs(a - at) - Math.abs(b - at),
        );
      while (activeFetches < 6 && queue.length) {
        const index = queue.shift()!;
        activeFetches++;
        pending.add(index);
        void fetch(
          media(`frames/frame-${String(index + 1).padStart(4, "0")}.webp`),
          { signal: abort.signal },
        )
          .then((r) => {
            if (!r.ok) throw new Error("Frame unavailable");
            return r.blob();
          })
          .then((blob) => {
            if (!disposed) {
              blobs.set(index, blob);
              nearby();
              if (keyframes.has(index)) void decode(index);
            }
          })
          .catch(() => {
            if (!disposed) failed.add(index);
          })
          .finally(() => {
            activeFetches--;
            pending.delete(index);
            pump();
          });
      }
    };
    const show = (el: HTMLElement, opacity: number) => {
      el.style.opacity = String(opacity);
      el.style.visibility = opacity < 0.02 ? "hidden" : "visible";
      el.inert = opacity < 0.1;
    };
    function tick(time: number) {
      raf = 0;
      if (disposed || document.hidden) return;
      const dt = Math.min(0.05, (time - (previousTime || time - 16)) / 1000);
      previousTime = time;
      progress += (target - progress) * (1 - Math.exp(-10 * dt));
      if (Math.abs(target - progress) < 0.0001) progress = target;
      nearby();
      const at = indexAt(progress);
      const nearest = [...frames.keys()].sort(
        (a, b) => Math.abs(a - at) - Math.abs(b - at),
      )[0];
      const source =
        frames.get(nearest) ??
        (poster.complete && poster.naturalWidth ? poster : null);
      if (source && (dirty || nearest !== lastFrame)) {
        const sw =
          source instanceof HTMLImageElement
            ? source.naturalWidth
            : source.width;
        const sh =
          source instanceof HTMLImageElement
            ? source.naturalHeight
            : source.height;
        // The central monolith fills the safe image area below the mobile typography.
        const top = mobile ? Math.min(360, height * 0.49) : 76;
        const area = height - top;
        const scale = Math.max(width / sw, area / sh);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = "#ECE6DC";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(
          source,
          (width - sw * scale) / 2,
          top + (area - sh * scale) / 2,
          sw * scale,
          sh * scale,
        );
        poster.style.opacity = "0";
        lastFrame = nearest;
        dirty = false;
      }
      show(overlays[0], 1 - fade(progress, 0.15, 0.21));
      show(
        overlays[1],
        fade(progress, 0.21, 0.27) * (1 - fade(progress, 0.65, 0.71)),
      );
      show(overlays[2], fade(progress, 0.73, 0.82));
      // One filtration caption per beat; the full breakdown lives in Technology.
      const beat = Math.min(
        4,
        Math.max(0, Math.floor((progress - 0.26) / 0.078)),
      );
      callouts.forEach((el, i) => show(el, i === beat ? 1 : 0));
      viewport.style.setProperty("--progress", String(progress));
      // Desert landing: crossfade to the Retina HD desert scene with the lady,
      // and lift the left sand wash so she stays crisp.
      const landing = fade(progress, 0.84, 0.95);
      if (desertRef.current) desertRef.current.style.opacity = String(landing);
      viewport.style.setProperty("--story-wash", String(1 - landing));
      if (progress !== target) wake();
    }
    const scroll = () => {
      target = clamp(
        -section.getBoundingClientRect().top /
          Math.max(1, section.offsetHeight - height),
      );
      wake();
    };
    const resize = () => {
      width = viewport.clientWidth;
      height = viewport.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      dirty = true;
      scroll();
    };
    const posterLoad = () => {
      dirty = true;
      wake();
    };
    const visibility = () => {
      previousTime = 0;
      wake();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(viewport);
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    poster.addEventListener("load", posterLoad);
    resize();
    progress = target;
    pump();
    return () => {
      disposed = true;
      abort.abort();
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", visibility);
      poster.removeEventListener("load", posterLoad);
      frames.forEach(closeBitmap);
      frames.clear();
      blobs.clear();
      poster.style.opacity = "";
      for (const element of [...overlays, ...callouts]) {
        element.style.opacity = "";
        element.style.visibility = "";
        element.inert = false;
      }
    };
  }, [reduced]);
  return (
    <section
      className={`scroll-story${reduced ? " reduced-story" : ""}`}
      ref={sectionRef}
      id="arrival"
      aria-label="AQUAM atmospheric water"
    >
      <div className="story-viewport" ref={viewportRef}>
        <img
          ref={posterRef}
          className="story-poster"
          src={media("poster.webp")}
          alt="AQ-20X in the UAE brushed-bronze concept finish"
          fetchPriority="high"
          width="1920"
          height="1080"
        />
        {!reduced && (
          <canvas
            ref={canvasRef}
            className="story-canvas"
            aria-label="AQ-20X opens to reveal its water treatment system, then stands in a desert concept scene"
            role="img"
          />
        )}
        {!reduced && (
          <img
            ref={desertRef}
            className="story-desert-hd"
            src={media("editorial/desert-hero-aq20x-hd.webp")}
            width="1920"
            height="1080"
            alt=""
            aria-hidden="true"
            decoding="async"
          />
        )}
        <div className="arrival-copy story-overlay" data-overlay="arrival">
          <p className="eyebrow">01 / AIR TO WATER · AQUAM UAE</p>
          <h1>Pure water,<br />drawn from UAE air.</h1>
          <p className="hero-spec">
            Japanese engineering. A new source of independence.
          </p>
          <div className="hero-actions">
            <a className="button button-glass" href="#collection">Discover</a>
          </div>
        </div>
        <div className="mechanism-copy story-overlay" data-overlay="mechanism">
          <p className="eyebrow">THE MECHANISM</p>
          <h2>Air in. Water out.</h2>
          <p>Five stages between.</p>
          <div className="stage-beats">
            {filtrationStages.map((stage, i) => (
              <div key={stage.title} data-callout={i}>
                <h3>{stage.title}</h3>
                <p>{stage.detail}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="desert-copy story-overlay" data-overlay="desert">
          <p className="eyebrow">THE DESERT MONOLITH</p>
          <h2>A new water source.</h2>
          <p>Engineered for the air at your site.</p>
          <p className="small-note">Concept scene. AQ-20X is for indoor use.</p>
          <a className="text-link" href="#water-quality">
            From air to glass ↓
          </a>
        </div>
        {!reduced && <div className="story-progress" aria-hidden="true" />}
      </div>
    </section>
  );
}
