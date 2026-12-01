import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { getAspect, getEmbed, getThumbnail } from '../lib/media.js';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"]), video[controls]';

export default function PlayerModal({ player, onClose, onNavigate }) {
  const { list, index } = player;
  const p = list[index];
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const embed = getEmbed(p.video);
  const aspect = getAspect(p);
  const portrait = (() => { const [w, h] = aspect.split('/').map(Number); return h > w; })();
  const many = list.length > 1;

  // Lock scroll, move focus in, and give it back on close.
  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      if (previous && previous.focus) previous.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return; }
      if (e.key === 'ArrowRight' && e.target.tagName !== 'VIDEO') onNavigate(1);
      if (e.key === 'ArrowLeft' && e.target.tagName !== 'VIDEO') onNavigate(-1);
      if (e.key === 'Tab' && panelRef.current) {
        const nodes = [...panelRef.current.querySelectorAll(FOCUSABLE)];
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (!panelRef.current.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
        else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onNavigate]);

  const details = Object.entries(p.details || {});

  return (
    <div role="dialog" aria-modal="true" aria-label={p.title} className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6">
      <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" onClick={onClose} />
      <div ref={panelRef} className={`relative grid max-h-[94dvh] w-full overflow-y-auto rounded-2xl border border-line bg-[#0e0e0e] shadow-2xl ${portrait ? 'max-w-4xl md:grid-cols-[auto_1fr]' : 'max-w-5xl'}`}>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close player" className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-black shadow">
          <X size={20} />
        </button>

        <div className="flex justify-center bg-black">
          <div className={portrait ? 'h-[min(64dvh,680px)] max-w-full' : 'w-full'} style={{ aspectRatio: aspect }}>
            {embed ? (
              <iframe key={embed.src} src={embed.src} title={p.title} className="h-full w-full" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            ) : p.video ? (
              <video key={p.video} src={p.video} poster={getThumbnail(p) || undefined} className="h-full w-full bg-black object-contain" controls autoPlay playsInline preload="auto" />
            ) : null}
          </div>
        </div>

        <div className="flex flex-col p-6 sm:p-8 md:min-w-[300px]">
          <p className="pr-10 text-xs font-medium uppercase tracking-wider text-accent-dark">{p.category}</p>
          <h2 className="mt-2 text-3xl">{p.title}</h2>
          {p.tags?.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((t) => <li key={t} className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">{t}</li>)}
            </ul>
          )}
          {p.description && <p className="mt-5 leading-relaxed text-muted">{p.description}</p>}
          {p.contribution && (
            <p className="mt-5 leading-relaxed"><span className="font-semibold">My contribution: </span><span className="text-muted">{p.contribution}</span></p>
          )}
          {p.tools?.length > 0 && (
            <p className="mt-3 text-sm"><span className="font-semibold">Tools: </span><span className="text-muted">{p.tools.join(', ')}</span></p>
          )}
          {details.length > 0 && (
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 text-sm">
              {details.map(([k, v]) => (
                <div key={k}><dt className="text-xs uppercase tracking-wider text-muted">{k}</dt><dd className="mt-1 font-medium">{v}</dd></div>
              ))}
            </dl>
          )}
          {many && (
            <div className="mt-auto flex items-center justify-between gap-3 pt-8">
              <button type="button" onClick={() => onNavigate(-1)} className="inline-flex items-center gap-1 rounded-full border border-line px-4 py-2 text-sm font-medium hover:border-ink">
                <ChevronLeft size={16} /> Previous
              </button>
              <span className="text-xs text-muted" aria-live="polite">{index + 1} / {list.length}</span>
              <button type="button" onClick={() => onNavigate(1)} className="inline-flex items-center gap-1 rounded-full border border-line px-4 py-2 text-sm font-medium hover:border-ink">
                Next <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
