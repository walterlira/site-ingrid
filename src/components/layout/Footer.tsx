import { navItems, siteProfile } from '@/data/profile';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-light-subtle)] bg-[var(--bg-espresso-deep)] text-[var(--text-light)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-serif-editorial text-xl font-bold text-[var(--text-light)]">
            {siteProfile.name}
          </p>
          <p className="mt-1 text-[13px] text-[var(--text-light-muted)]/80">
            Especialista em Gestão Hospitalar · Master Black Belt
          </p>
          <p className="mt-4 text-[12px] text-[var(--text-light-muted)]/55">
            © {siteProfile.copyrightYear} {siteProfile.name}. Todos os direitos reservados.
          </p>
        </div>

        <nav aria-label="Navegação do rodapé" className="flex flex-wrap gap-x-6 gap-y-3">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[11px] font-semibold tracking-[0.16em] text-[var(--text-light-muted)]/80 uppercase transition-colors hover:text-[var(--accent-gold-bright)]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
