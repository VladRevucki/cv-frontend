import { useTranslation } from '../../../shared/lib';

export function MobileMenuPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useTranslation();
  if (!open) return null;
  const items = [
    { href: '#achievements', label: t.nav.achievements },
    { href: '#experience', label: t.nav.experience },
    { href: '#stack', label: t.nav.stack },
  { href: '#portfolio', label: t.nav.portfolio },
  ];
  return (
    <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#070b14]/95 px-4 py-3 space-y-1">
      {items.map((it) => (
        <a
          key={it.href}
          href={it.href}
          onClick={onClose}
          className="block px-3 py-2 rounded-lg text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          {it.label}
        </a>
      ))}
    </div>
  );
}