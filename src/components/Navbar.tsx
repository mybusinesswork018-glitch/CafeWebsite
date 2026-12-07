import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { LanguageSelector } from './LanguageSelector';
import { useLanguage } from '../i18n/LanguageContext';

export const Navbar: React.FC = () => {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.menu, href: '#menu' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.celebrations, href: '#celebrations' },
    { label: t.nav.reviews, href: '#reviews' },
    { label: t.nav.contact, href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#0B0B0C]/92 backdrop-blur-md border-b border-[#C8A45D]/18 shadow-[0_10px_40px_rgba(0,0,0,0.65)]'
          : 'bg-gradient-to-b from-[#0B0B0C]/85 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3 lg:gap-4 xl:gap-6">
        {/* Zone 1: Brand mark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D24] rounded-sm shrink-0"
          aria-label="Black Bird's Cafe Home"
        >
          <BrandMark size="sm" showWordmark />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-3.5 xl:gap-6"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-[13px] xl:text-sm font-medium text-[#F5EFE6]/82 hover:text-[#F5EFE6] transition-colors whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D24] rounded-sm"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute left-0 -bottom-0.5 w-0 h-[1.5px] bg-[#D95D24] transition-all duration-200 group-hover:w-full"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Language dropdown + Primary action + mobile toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <LanguageSelector />

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-3.5 xl:px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#F5EFE6] bg-[#D95D24] hover:bg-[#EA7339] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D]"
          >
            {t.nav.cta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-[#C8A45D]/25 text-[#F5EFE6] hover:border-[#D95D24] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D24]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-[#0E0E11] border-t border-[#C8A45D]/15 px-5 py-5 max-h-[calc(100dvh-4rem)] overflow-y-auto no-scrollbar"
        >
          <div className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-3 px-3 text-base font-medium text-[#F5EFE6]/90 hover:text-[#D95D24] hover:bg-white/[0.03] rounded-sm transition-colors border-b border-white/[0.04] last:border-b-0"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="pt-4 mt-2 border-t border-[#C8A45D]/15">
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="w-full inline-flex items-center justify-center px-5 py-3 text-xs font-semibold tracking-wider uppercase text-[#F5EFE6] bg-[#D95D24] hover:bg-[#EA7339] rounded-sm transition-colors"
            >
              {t.nav.ctaMobile}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
