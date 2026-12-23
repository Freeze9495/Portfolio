import { useRef, useState } from 'react';
import { MediaElement } from './MediaElement';
import '../styles/game-player.css';

// En dessous, le jeu passe en affichage empilé, injouable dans un cadre : on l'ouvre directement.
// Même condition dans game-player.css.
const FITS_IN_PAGE = '(min-width: 900px) and (min-height: 600px)';

export const GamePlayer = ({ url, title, poster }) => {
  const frameRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const play = (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !window.matchMedia(FITS_IN_PAGE).matches) return;
    e.preventDefault();
    setPlaying(true);
  };

  const playFullscreen = () => {
    setPlaying(true);
    frameRef.current.requestFullscreen().catch(() => {}); // refusé par le navigateur : le jeu reste dans la page
  };

  return (
    <div className="game-player">
      <div ref={frameRef} className="project-hero-image game-frame">
        {playing ? (
          <iframe src={url} title={title} allow="fullscreen" onLoad={(e) => e.currentTarget.focus()} />
        ) : (
          <a href={url} className="game-poster" aria-label={`Jouer à ${title}`} onClick={play}>
            <MediaElement src={poster.src} alt="" lazy={false} />
            <span className="game-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            </span>
          </a>
        )}
      </div>

      <div className="project-actions">
        <button type="button" className="btn btn-outline game-fullscreen" onClick={playFullscreen}>Plein écran</button>
        {/* Le cadre s'arrête : deux parties ouvertes écraseraient la même sauvegarde */}
        <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-outline" onClick={() => setPlaying(false)}>
          Ouvrir dans un nouvel onglet
        </a>
      </div>
    </div>
  );
};
