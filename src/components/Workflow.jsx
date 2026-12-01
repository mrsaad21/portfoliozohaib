import { motion, useReducedMotion } from 'framer-motion';
import { site } from '../data/site.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

function Bar({ delay }) {
  const reduced = useReducedMotion();
  return (
    <div className="h-[3px] w-full overflow-hidden rounded-full bg-soft" aria-hidden="true">
      {reduced ? (
        <div className="h-full w-full bg-accent" />
      ) : (
        <motion.div
          className="h-full origin-left bg-accent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
    </div>
  );
}

export default function Workflow() {
  const { workflow } = site;
  return (
    <section id="process" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading title={workflow.title} eyebrow="Process" />
      <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {workflow.steps.map((s, i) => (
          <li key={s.title}>
            <Bar delay={i * 0.25} />
            <Reveal delay={i * 0.1}>
              <p className="mt-5 font-display text-sm font-semibold text-accent-dark">0{i + 1}</p>
              <h3 className="mt-2 text-xl">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
