import { site } from '../data/site.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

export default function About() {
  const { about } = site;
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading title={about.title} eyebrow="About" />
          {about.image && (
            <Reveal delay={0.15}>
              <div className="relative mt-10 overflow-hidden rounded-3xl border border-line bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a]">
                <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" />
                <img src={about.image} alt={about.imageAlt} width="904" height="1134" loading="lazy" decoding="async" className="relative mx-auto block w-full max-w-sm" />
              </div>
            </Reveal>
          )}
        </div>
        <Reveal delay={0.1}>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {about.facts.map((f) => (
              <div key={f.label} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]">
                <dt className="text-sm font-medium uppercase tracking-wider text-muted">{f.label}</dt>
                <dd className="font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
