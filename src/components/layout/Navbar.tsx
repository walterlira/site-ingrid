import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems, siteProfile } from '@/data/profile';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.sectionId))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-[#251d15]/10 bg-[#f1ece4]/92 shadow-[0_6px_24px_-16px_rgba(25,18,10,0.3)] backdrop-blur-md'
          : 'border-b border-transparent bg-[#f3eee6]/85 backdrop-blur-xs'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Brand Identity */}
        <a
          href="#inicio"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-gold)]"
        >
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-[var(--accent-gold)]/75 ring-offset-2 ring-offset-[#f2ede5] transition-transform duration-300 group-hover:scale-105">
            <img
              src={siteProfile.avatarSrc}
              alt={siteProfile.name}
              width={40}
              height={40}
              className="h-full w-full object-cover"
            />
          </span>
          <span className="leading-tight">
            <span className="font-serif-editorial block text-[16px] font-bold text-[var(--text-dark)]">
              {siteProfile.name}
            </span>
            <span className="block text-[11px] font-medium text-[var(--text-dark-muted)]">
              {siteProfile.roleShort}
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                  isActive
                    ? 'text-[var(--accent-gold-dark)]'
                    : 'text-[var(--text-dark-muted)] hover:text-[var(--text-dark)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[var(--accent-gold)]"
                  />
                )}
              </a>
            );
          })}

          {/* Slot reservado para a Fase 2: Botão do Carrinho com badge de itens */}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#251d15]/15 text-[var(--text-dark)] transition-colors hover:bg-[#251d15]/5 lg:hidden cursor-pointer"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegação mobile"
          className="border-t border-[#251d15]/10 bg-[#f3eee6] px-6 py-5 lg:hidden"
        >
          <ul className="space-y-3" role="list">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-[12px] font-semibold tracking-[0.16em] text-[var(--text-dark)] uppercase transition-colors hover:bg-[#251d15]/6"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
