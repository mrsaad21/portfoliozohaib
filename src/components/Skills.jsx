import { site } from '../data/site.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

export default function Skills() {
  const { skills } = site;
  return (
    <section id="skills" className="bg-tint py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading title={skills.title} eyebrow="Skills" />
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
          {skills.columns.map((col, i) => (
            <Reveal key={col.title} delay={i * 0.08}>
              <h3 className="border-b-2 border-accent pb-3 text-xl">{col.title}</h3>
              <ul className="divide-y divide-line">
                {col.items.map((item) => <li key={item} className="py-3.5 text-muted">{item}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
