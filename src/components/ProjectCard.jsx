import { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { getAspect, getPreviewSrc, getThumbnail } from '../lib/media.js';
import { useCanHover, useInView } from '../lib/hooks.js';
import PreviewVideo from './PreviewVideo.jsx';
import Reveal from './Reveal.jsx';

const Tags = ({ tags = [] }) => (
  <span className="mt-4 flex flex-wrap gap-2">
    {tags.map((t) => <span key={t} className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">{t}</span>)}
  </span>
);

export function PlaceholderCard({ project, index = 0 }) {
  return (
    <Reveal delay={(index % 3) * 0.06}>
      <div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-accent/60 bg-tint p-6 text-center" style={{ aspectRatio: getAspect(project) }}>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-dark">Placeholder</span>
          <span className="text-sm text-muted">Your video goes here</span>
        </div>
        <p className="mt-5 text-xs font-medium uppercase tracking-wider text-accent-dark">{project.category}</p>
        <h3 className="mt-1.5 text-xl">{project.title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{project.description}</p>
      </div>
    </Reveal>
  );
}

export default function ProjectCard({ project, onOpen, index = 0 }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const canHover = useCanHover();
  const inView = useInView(ref, 0.65);
  const [hover, setHover] = useState(false);
  const active = !reduced && (canHover ? hover : inView);
  const thumb = getThumbnail(project);

  return (
    <Reveal delay={(index % 3) * 0.06}>
      <button
        ref={ref}
        type="button"
        onClick={() => onOpen(project)}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        className="group block w-full text-left"
      >
        <span className="relative block overflow-hidden rounded-2xl bg-soft" style={{ aspectRatio: getAspect(project) }}>
          {thumb && <img src={thumb} alt={`${project.title} thumbnail`} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />}
          <PreviewVideo src={getPreviewSrc(project)} active={active} />
          {project.details?.duration && (
            <span className="absolute right-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">{project.details.duration}</span>
          )}
          <span className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-black transition-transform group-hover:scale-105">
            <Play size={16} fill="currentColor" className="ml-0.5" />
          </span>
        </span>
        <span className="mt-5 block text-xs font-medium uppercase tracking-wider text-accent-dark">{project.category}</span>
        <span className="mt-1.5 block font-display text-xl font-semibold tracking-[-0.03em]">{project.title}</span>
        <span className="mt-2 line-clamp-3 block text-[15px] leading-relaxed text-muted">{project.description}</span>
        <Tags tags={project.tags} />
      </button>
    </Reveal>
  );
}
