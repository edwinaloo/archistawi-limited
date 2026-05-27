'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LogoMark = () => (
  <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
    <rect x="2" y="2" width="36" height="36" stroke="#c9a96e" strokeWidth="1.2" />
    <line x1="2" y1="2" x2="20" y2="20" stroke="#c9a96e" strokeWidth="1.2" />
    <line x1="38" y1="2" x2="20" y2="20" stroke="#c9a96e" strokeWidth="1.2" />
    <circle cx="20" cy="20" r="2.8" fill="#c9a96e" />
    <line x1="20" y1="20" x2="20" y2="38" stroke="#c9a96e" strokeWidth="1.2" />
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const updateNav = () => {
      const hero = document.querySelector<HTMLElement>('.hero, .page-hero');
      if (!hero) { setScrolled(window.scrollY > 50); return; }
      const rect = hero.getBoundingClientRect();
      setScrolled(rect.bottom <= 80);
    };
    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();
    return () => window.removeEventListener('scroll', updateNav);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = '';
  };

  const toggleMenu = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    document.body.style.overflow = next ? 'hidden' : '';
  };

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <div
        className={`nav-overlay${menuOpen ? ' visible' : ''}`}
        onClick={closeMenu}
      />
      <nav className={`navbar${scrolled ? ' scrolled' : ' transparent'}`}>
        <Link href="/" className="nav-logo" onClick={closeMenu}>
          <LogoMark />
          <div className="logo-text">
            <span className="logo-name">Archistawi</span>
            <span className="logo-sub">Architecture &amp; Design</span>
          </div>
        </Link>

        <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
          <li><Link href="/" className={isActive('/') ? 'active' : ''} onClick={closeMenu}>Home</Link></li>
          <li><Link href="/services" className={isActive('/services') ? 'active' : ''} onClick={closeMenu}>Services</Link></li>
          <li><Link href="/portfolio" className={isActive('/portfolio') ? 'active' : ''} onClick={closeMenu}>Portfolio</Link></li>
          <li><Link href="/contact" className={isActive('/contact') ? 'active' : ''} onClick={closeMenu}>About</Link></li>
          <li><Link href="/contact" className="nav-cta" onClick={closeMenu}>Get a Quote</Link></li>
        </ul>

        <button
          className={`hamburger${menuOpen ? ' active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>
    </>
  );
}
