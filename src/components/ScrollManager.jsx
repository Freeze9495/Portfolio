import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Remonte en haut à chaque nouvelle page, ou va à l'ancre demandée. Retour arrière : le navigateur s'en charge.
export const ScrollManager = () => {
  const { pathname, hash, key } = useLocation(); // key : recliquer sur la même ancre doit défiler aussi
  const navigationType = useNavigationType();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash, key]);

  // À part : changer de filtre ou d'ancre ne remonte pas la page
  useEffect(() => {
    if (navigationType !== 'POP' && !window.location.hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, navigationType]);

  return null;
};
