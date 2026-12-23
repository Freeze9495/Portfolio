import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const burgerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change (state adjusted during render, as React recommends instead of an effect)
  const [prevLocation, setPrevLocation] = useState(location);
  if (location !== prevLocation) {
    setPrevLocation(location);
    setMenuOpen(false);
  }

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Échap ferme le menu et rend le focus au bouton
  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      burgerRef.current.focus();
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Navigation principale" onKeyDown={handleKeyDown}>
      <Link to="/" className="nav-logo" aria-label="Raphaël P., accueil">Raphaël P.</Link>

      <button
        type="button"
        ref={burgerRef}
        className={`nav-burger ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={menuOpen}
        aria-controls="nav-links"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div id="nav-links" className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <Link to="/#accueil" onClick={closeMenu}>Accueil</Link>
        <Link to="/#about" onClick={closeMenu}>À propos</Link>
        <NavLink to="/projets" className={() => ''} onClick={closeMenu}>Projets</NavLink>
        <NavLink to="/parcours" className={() => ''} onClick={closeMenu}>Parcours</NavLink>
        <Link to="/#contact" onClick={closeMenu}>Contact</Link>
      </div>
    </nav>
  );
};
