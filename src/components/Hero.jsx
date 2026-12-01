import { useRef } from 'react';
import { ArrowDown, Play } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { site } from '../data/site.js';
import { projects } from '../data/projects.js';
import { getAspect, getPreviewSrc, getThumbnail } from '../lib/media.js';
import { useInView } from '../lib/hooks.js';
import MaskedHeadline from './MaskedHeadline.jsx';
import PreviewVideo from './PreviewVideo.jsx';
import Reveal from './Reveal.jsx';

function Tile({ project, list, onOpen, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, 0.3);
  const reduced = useReducedMotion();

  if (!project) {
    return (
      <div className={`flex aspect-[9/16] items-center justify-center rounded-xl border border-dashed border-accent/60 bg-tint p-2 text-center text-[11px] font-medium uppercase tracking-wider text-accent-dark sm:rounded-2xl ${className}`}>
        Featured video
      </div>
    );
  }
  const thumb = getThumbnail(project);
  return (
    <button
      ref={ref}
      type="button"
      onClick={() => onOpen(list, project)}
      aria-label={`Play ${project.title}`}
      className={`group relative block overflow-hidden rounded-xl bg-soft sm:rounded-2xl ${className}`}
      style={{ aspectRatio: getAspect(project) }}
    >
      {thumb && <img src={thumb} alt="" loading="eager" decoding="async" className="absolute inset-0 h-full w-full object-cover" />}
      <PreviewVideo src={getPreviewSrc(project)} active={inView && !reduced} />
      <span className="absolute bottom-2 left-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-black transition-transform group-hover:scale-105">
        <Play size={14} fill="currentColor" />
      </span>
    </button>
  );
}

export default function Hero({ onOpen }) {
  const { hero } = site;
  const featured = projects.filter((p) => p.featured && !p.placeholder).slice(0, 3);
  const slots = [0, 1, 2].map((i) => featured[i] || null);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0d0d0d] to-black pt-28 sm:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28">
        <div>
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.14em] text-accent-dark">{hero.eyebrow}</p>
          <MaskedHeadline lines={hero.headlineLines} className="text-5xl leading-[1.02] sm:text-6xl lg:text-7xl" />
          <Reveal delay={0.5}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">{hero.text}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-white">
                {hero.primaryCta} <ArrowDown size={16} />
              </a>
              <a href="#contact" className="inline-flex items-center rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold transition-colors hover:border-white">
                {hero.secondaryCta}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3}>
          <div className="mx-auto grid max-w-md grid-cols-3 items-start gap-2.5 sm:gap-4 lg:max-w-none">
            <Tile project={slots[0]} list={featured} onOpen={onOpen} className="mt-8" />
            <Tile project={slots[1]} list={featured} onOpen={onOpen} className="" />
            <Tile project={slots[2]} list={featured} onOpen={onOpen} className="mt-14" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
