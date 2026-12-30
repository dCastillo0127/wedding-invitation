import { useEffect, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import './Navigation.css';

const NAV_LINKS = [
  { href: '#details', label: 'Details' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#dress-code', label: 'Attire' },
  { href: '#venue', label: 'Venue' },
  { href: '#rsvp', label: 'RSVP' },
];

export function Navigation({ visible }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const onScroll = () => {
      const heroEl = document.getElementById('hero');
      if (heroEl) {
        setScrolled(heroEl.getBoundingClientRect().top <= 120);
      } else {
        setScrolled(window.scrollY > window.innerHeight * 1.8);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [visible]);

  if (!visible) return null;

  return (
    <header className={`site-nav ${scrolled ? 'site-nav--visible' : ''}`}>
      <div className="site-nav__inner container">
        <a href="#hero" className="site-nav__brand" onClick={() => setMenuOpen(false)}>
          {weddingConfig.couple.monogram}
        </a>

        <button
          type="button"
          className="site-nav__toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className={`site-nav__burger ${menuOpen ? 'is-open' : ''}`} />
        </button>

        <nav
          id="primary-nav"
          className={`site-nav__links ${menuOpen ? 'site-nav__links--open' : ''}`}
          aria-label="Wedding invitation sections"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`site-nav__link ${link.href === '#rsvp' ? 'site-nav__link--cta' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
