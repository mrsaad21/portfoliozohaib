import { ArrowUp } from 'lucide-react';
import { site } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:px-8">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <a href="#top" className="inline-flex items-center gap-1.5 font-medium text-ink hover:text-accent-dark">Back to top <ArrowUp size={16} /></a>
      </div>
    </footer>
  );
}
