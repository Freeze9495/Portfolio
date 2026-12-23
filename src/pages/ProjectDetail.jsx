import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import mediaFiles from '../data/media.json';
import { projectsData } from '../data/projects';
import { GamePlayer } from '../components/GamePlayer';
import { ImageLightbox } from '../components/ImageLightbox';
import { MediaElement } from '../components/MediaElement';
import { PageMeta } from '../components/PageMeta';
import { NotFound } from './NotFound';
import { isVideo } from '../utils/media';

const toImage = ({ src, caption }) => ({ src: mediaFiles[src].src, thumb: mediaFiles[src].thumb, alt: caption });

// Les vidéos ont leurs propres contrôles ; seules les images s'agrandissent.
const Media = ({ src, caption, className, onOpen }) => isVideo(src) ? (
  <div className={className}>
    <MediaElement src={src} alt={caption} className="project-video" />
  </div>
) : (
  <button type="button" className={className} aria-label={`Agrandir : ${caption}`} onClick={onOpen}>
    <MediaElement src={src} alt="" sizes="(max-width: 768px) 90vw, 480px" />
  </button>
);

export const ProjectDetail = () => {
  const { id } = useParams();
  const project = projectsData.find((p) => p.id === id);
  const [lightbox, setLightbox] = useState(null);

  if (!project) return <NotFound />;

  const { title, category, description, summary, stack, links = [], cover, hero, game, media } = project;
  const coverMedia = { src: cover, caption: `Aperçu du projet ${title}` };
  const [descriptionMedia = coverMedia, technologiesMedia = coverMedia, ...gallery] = media;
  const galleryImages = gallery.filter(({ src }) => !isVideo(src));
  const openAlone = (item) => setLightbox({ images: [toImage(item)], index: 0 });

  return (
    <article className="project-detail">
      <PageMeta title={title} description={description} image={mediaFiles[cover].og} />

      <Link to="/projets" className="btn-back">← Retour aux projets</Link>

      <header className="project-detail-header">
        <h1>{title}</h1>
        <span className="tag">{category}</span>
      </header>

      {game && <GamePlayer url={game} title={title} poster={hero} />}

      {hero && !game && (
        <div className="project-hero-image">
          <MediaElement src={hero.src} alt={hero.caption} lazy={false} className={isVideo(hero.src) ? 'project-video' : undefined} />
        </div>
      )}

      <section className="project-two-cols">
        <div className="section-text">
          <h2>Description du projet</h2>
          {summary.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <Media {...descriptionMedia} className="clickable-media" onOpen={() => openAlone(descriptionMedia)} />
      </section>

      <section className="project-two-cols reverse">
        <Media {...technologiesMedia} className="clickable-media" onOpen={() => openAlone(technologiesMedia)} />
        <div className="section-text">
          <h2>Technologies utilisées</h2>
          <div className="tech-list" role="list">
            {stack.map((tech) => <span key={tech} role="listitem" className="tag">{tech}</span>)}
          </div>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="project-gallery-section">
          <h2>Galerie du projet</h2>
          <div className="project-gallery">
            {gallery.map((item) => (
              <Media
                key={item.src}
                {...item}
                className="gallery-item"
                onOpen={() => setLightbox({ images: galleryImages.map(toImage), index: galleryImages.indexOf(item) })}
              />
            ))}
          </div>
        </section>
      )}

      <div className="project-actions">
        <Link to="/projets" className="btn btn-outline">Tous les projets</Link>
        {links.map(({ label, url }) => (
          <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="btn">
            {label}<span className="sr-only"> (nouvel onglet)</span>
          </a>
        ))}
      </div>

      {lightbox && (
        <ImageLightbox images={lightbox.images} initialIndex={lightbox.index} onClose={() => setLightbox(null)} />
      )}
    </article>
  );
};
