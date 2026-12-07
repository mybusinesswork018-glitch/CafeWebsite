import React, { useEffect, useRef, useState } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { LanguageCode, SUPPORTED_LANGUAGES } from '../i18n/translations';
import { useLanguage } from '../i18n/LanguageContext';

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeOption =
    SUPPORTED_LANGUAGES.find((item) => item.code === language) ?? SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelect = (code: LanguageCode) => {
    setLanguage(code);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.nav.languageLabel}
        className="inline-flex items-center gap-1.5 sm:gap-2 h-10 sm:h-10 px-2.5 sm:px-3 rounded-sm bg-[#131316]/90 border border-[#C8A45D]/28 hover:border-[#D95D24] text-xs font-medium text-[#F5EFE6] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D24]"
      >
        <Globe className="w-3.5 h-3.5 text-[#C8A45D] shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{activeOption.nativeLabel}</span>
        <span className="sm:hidden">{activeOption.shortLabel}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#B6ADA0] transition-transform duration-200 shrink-0 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.nav.languageLabel}
          className="absolute right-0 mt-2 w-44 rounded-sm bg-[#121215] border border-[#C8A45D]/30 shadow-[0_18px_40px_rgba(0,0,0,0.85)] py-1.5 z-50"
        >
          {SUPPORTED_LANGUAGES.map((option) => {
            const isSelected = option.code === language;
            return (
              <li key={option.code} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => handleSelect(option.code)}
                  lang={option.code}
                  className={`w-full px-3.5 py-2.5 text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#D95D24]/20 text-[#F5EFE6] font-semibold'
                      : 'text-[#B6ADA0] hover:bg-white/[0.05] hover:text-[#F5EFE6]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{option.nativeLabel}</span>
                    {option.code !== 'en' && (
                      <span className="text-[11px] text-[#B6ADA0]/75 font-sans">
                        ({option.englishLabel})
                      </span>
                    )}
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-[#D95D24] shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
