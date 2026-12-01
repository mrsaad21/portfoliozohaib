import Reveal from './Reveal.jsx';

export default function SectionHeading({ title, intro, eyebrow }) {
  return (
    <Reveal className="max-w-2xl">
      {eyebrow && <p className="mb-3 text-sm font-medium uppercase tracking-[0.14em] text-accent-dark">{eyebrow}</p>}
      <h2 className="text-4xl sm:text-5xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
    </Reveal>
  );
}
