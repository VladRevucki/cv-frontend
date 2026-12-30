import { Menu, X } from 'lucide-react';
import { ThemeToggle } from '../../../features/theme';
import { LanguageSwitcher } from '../../../features/language-switcher';
import { useMobileMenu, MobileMenuPanel } from '../../../features/mobile-menu';
import { useTranslation } from '../../../shared/lib';

const navItems = (t: ReturnType<typeof useTranslation>) => [
  { href: '#achievements', label: t.nav.achievements },
  { href: '#experience', label: t.nav.experience },
  { href: '#stack', label: t.nav.stack },
  { href: '#portfolio', label: t.nav.portfolio },
];

export function Header() {
  const { open, toggle, close } = useMobileMenu();
  const t = useTranslation();
  const items = navItems(t);
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/75 dark:bg-[#070b14]/75 border-b border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center text-white font-mono font-bold text-sm shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            VR
          </div>
          <div className="leading-tight">
            <span className="font-semibold text-sm sm:text-base tracking-tight block">Владислав Ревуцкий</span>
            <span className="text-[11px] font-mono text-cyan-600 dark:text-cyan-400 block">Front-End Developer</span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          {items.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="px-3.5 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <a
            href="https://t.me/vlad_revucki"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-sm font-medium shadow-md shadow-cyan-500/20 transition-all hover:-translate-y-0.5"
          >
            <span>{t.nav.contact}</span>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
          <button
            onClick={toggle}
            aria-label="Меню"
            className="md:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      <MobileMenuPanel open={open} onClose={close} />
    </header>
  );
}