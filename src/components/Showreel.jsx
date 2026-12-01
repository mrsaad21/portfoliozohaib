import { Play } from 'lucide-react';
import { site } from '../data/site.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

export default function Showreel({ onOpen }) {
  const s = site.showreel;
  const item = {
    id: 'showreel', title: s.title, category: 'Showreel', tags: [], description: s.description,
    thumbnail: s.poster, video: s.video, aspect: '16/9',
    details: { format: '16:9 landscape', ...(s.duration ? { duration: s.duration } : {}) },
  };

  return (
    <section id="showreel" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading title="Showreel" />
      <Reveal className="mt-10">
        {s.video ? (
          <button
            type="button"
            onClick={() => onOpen([item], item)}
            aria-label="Play showreel"
            className="group relative block aspect-video w-full overflow-hidden rounded-2xl bg-soft"
          >
            {s.poster && <img src={s.poster} alt="Showreel poster" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />}
            <span className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover:bg-black/20">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform group-hover:scale-105 sm:h-24 sm:w-24">
                <Play size={32} fill="currentColor" className="ml-1" />
              </span>
            </span>
            {s.duration && <span className="absolute bottom-4 right-4 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white">{s.duration}</span>}
          </button>
        ) : (
          <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-accent/60 bg-tint px-6 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-black"><Play size={26} fill="currentColor" className="ml-0.5" /></span>
            <p className="text-sm font-medium uppercase tracking-wider text-accent-dark">Placeholder</p>
            <p className="max-w-sm text-muted">Showreel coming soon. Add the video path in src/data/site.js.</p>
          </div>
        )}
      </Reveal>
    </section>
  );
}
