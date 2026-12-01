import { ArrowUpRight, Mail, MessageCircle, Linkedin } from 'lucide-react';
import { site } from '../data/site.js';
import Reveal from './Reveal.jsx';

function Row({ icon: Icon, label, value, href }) {
  const inner = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-soft text-accent-dark"><Icon size={20} /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-medium uppercase tracking-wider text-muted">{label}</span>
        <span className={`mt-0.5 block truncate text-lg font-medium ${href ? '' : 'text-muted'}`}>{value}</span>
      </span>
      {href && <ArrowUpRight size={20} className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />}
    </>
  );
  const cls = 'flex items-center gap-4 border-b border-line py-5';
  return href ? (
    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className={`group ${cls}`}>{inner}</a>
  ) : (
    <div className={cls} aria-disabled="true">{inner}</div>
  );
}

export default function Contact() {
  const c = site.contact;
  return (
    <section id="contact" className="bg-tint py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.14em] text-accent-dark">Contact</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl">{c.heading}</h2>
          <p className="mt-5 text-lg text-muted">{c.line}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="border-t border-line">
            <Row icon={Mail} label="Email" value={c.email || 'Coming soon'} href={c.email ? `mailto:${c.email}` : ''} />
            <Row icon={MessageCircle} label="WhatsApp" value={c.whatsappNumber ? c.whatsappDisplay : 'Coming soon'} href={c.whatsappNumber ? `https://wa.me/${c.whatsappNumber}` : ''} />
            <Row icon={Linkedin} label="LinkedIn" value={c.linkedin ? 'linkedin.com/in/zohaib-islam' : 'Coming soon'} href={c.linkedin} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
