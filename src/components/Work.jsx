import { useMemo, useState } from 'react';
import { site } from '../data/site.js';
import { projects } from '../data/projects.js';
import SectionHeading from './SectionHeading.jsx';
import ProjectCard, { PlaceholderCard } from './ProjectCard.jsx';

const categories = site.work.categories;

export default function Work({ onOpen }) {
  const [cat, setCat] = useState('All');

  const items = useMemo(() => {
    const base = cat === 'All' ? projects : projects.filter((p) => p.category === cat);
    const wanted = cat === 'All' ? categories.slice(1) : [cat];
    // Any category with no entries at all gets an automatic placeholder.
    const missing = wanted.filter((c) => !projects.some((p) => p.category === c)).map((c) => ({
      id: `auto-placeholder-${c}`, placeholder: true, title: 'Project coming soon', category: c, tags: ['Placeholder'],
      description: 'Add your own project here in src/data/projects.js.',
    }));
    return [...base, ...missing];
  }, [cat]);

  const playable = items.filter((p) => !p.placeholder);

  return (
    <section id="work" className="bg-tint py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading title={site.work.title} intro={site.work.intro} />

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${cat === c ? 'border-ink bg-ink text-black' : 'border-line bg-soft text-muted hover:border-ink hover:text-ink'}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div key={cat} className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) =>
            p.placeholder
              ? <PlaceholderCard key={p.id} project={p} index={i} />
              : <ProjectCard key={p.id} project={p} index={i} onOpen={(proj) => onOpen(playable, proj)} />
          )}
        </div>
      </div>
    </section>
  );
}
