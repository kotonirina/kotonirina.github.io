import { useEffect, useRef, useState } from 'react';
import { profile, sectionIds, sectionLabel, ui, type Locale } from '../content';
import { useActiveSection } from '../hooks/useActiveSection';
import { useTheme } from '../hooks/useTheme';
import { Icon } from './Icon';
export function Header({ lang }: { lang: Locale }) {
  const { dark, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (
        event instanceof KeyboardEvent
          ? event.key === 'Escape'
          : !header.current?.contains(event.target as Node)
      )
        setOpen(false);
    };
    addEventListener('keydown', close);
    addEventListener('pointerdown', close);
    return () => {
      removeEventListener('keydown', close);
      removeEventListener('pointerdown', close);
    };
  }, [open]);

  return (
    <header className="header" ref={header}>
      <div className="shell header-inner">
        <a className="brand" href="#top">
          <span className="brand-mark">
            <i />
            <i />
            <i />
          </span>
          <span>
            {profile.name}
            <small>{ui.tagline[lang]}</small>
          </span>
        </a>
        <nav aria-label={ui.navLabel[lang]} className={open ? 'nav open' : 'nav'}>
          {sectionIds.map((id) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {sectionLabel[id][lang]}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a
            className="lang"
            href={lang === 'en' ? '/fr/' : '/'}
            hrefLang={lang === 'en' ? 'fr' : 'en'}
            lang={lang === 'en' ? 'fr' : 'en'}
          >
            {lang === 'en' ? 'FR' : 'EN'}
          </a>
          <button type="button" className="icon-button" onClick={toggle} aria-label={ui.theme[lang]}>
            <Icon name={dark ? 'sun' : 'moon'} />
          </button>
          <button
            type="button"
            className="icon-button mobile-toggle"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={ui.menu[lang]}
          >
            <Icon name="menu" />
          </button>
        </div>
      </div>
    </header>
  );
}
