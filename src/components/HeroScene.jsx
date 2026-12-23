import { useEffect, useState, useRef } from 'react';

// Pas de WebGL si l'utilisateur réduit les animations, économise ses données, ou sur mobile modeste.
const canAnimate = () => {
  const { deviceMemory = 8, hardwareConcurrency = 8, connection } = navigator;
  const isModestPhone = matchMedia('(pointer: coarse)').matches && (deviceMemory <= 4 || hardwareConcurrency <= 4);
  return !matchMedia('(prefers-reduced-motion: reduce)').matches && !connection?.saveData && !isModestPhone;
};

export const HeroScene = () => {
  const canvasHost = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!canAnimate()) return;
    let stop;
    let cancelled = false;
    const canvas = document.createElement('canvas');

    const load = async () => {
      try {
        const { startHeroScene } = await import('./heroSceneGl');
        if (cancelled) return;
        canvasHost.current.append(canvas);
        stop = startHeroScene(canvas);
        setReady(true);
      } catch {
        canvas.remove(); // WebGL indisponible : la grille CSS reste affichée
      }
    };

    // Après le texte et les images du premier écran
    const start = () => setTimeout(load, 300);
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener('load', start);
      stop?.();
      canvas.remove();
    };
  }, []);

  return <div ref={canvasHost} className={`hero-scene ${ready ? 'ready' : ''}`} aria-hidden="true" />;
};
