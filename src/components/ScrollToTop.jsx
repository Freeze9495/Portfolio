import { useState, useEffect } from 'react';

export const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Afficher le bouton après 400px de scroll
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  // Fonction pour remonter en haut avec animation
  const scrollToTop = () => {
    window.scrollTo({ top: 0 }); // fluide ou non selon le CSS (prefers-reduced-motion)
  };

  return (
    <>
      {isVisible && (
        <button
          type="button"
          onClick={scrollToTop}
          className="scroll-to-top"
          aria-label="Retour en haut"
        >
          ↑
        </button>
      )}
    </>
  );
};
