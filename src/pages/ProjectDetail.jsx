import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { projectsData } from '../data/projects';
import { ImageLightbox } from '../components/ImageLightbox';
import { PageMeta } from '../components/PageMeta';
import { NotFound } from './NotFound';
import { isVideo } from '../utils/media';

// Déclaré hors du rendu : sinon React remonte les vidéos (retour à 0) à chaque changement d'état.
const MediaElement = ({ src, alt, className = '' }) => {
  if (isVideo(src)) {
    return (
      <video
        src={src}
        loop
        muted
        playsInline
        controls
        aria-label={alt}
        className={`project-video ${className}`}
      />
    );
  }
  return <img src={src} alt={alt} className={className} loading="lazy" />;
};

// Une image s'ouvre en grand via un vrai bouton ; une vidéo garde ses propres commandes.
const ZoomableMedia = ({ src, alt, className, onOpen }) => (
  isVideo(src) ? (
    <div className={className}><MediaElement src={src} alt={alt} /></div>
  ) : (
    <button type="button" className={className} onClick={onOpen} aria-label={`Agrandir : ${alt}`}>
      <MediaElement src={src} alt="" />
    </button>
  )
);

export const ProjectDetail = () => {
  const { id } = useParams();
  const project = projectsData.find(p => p.id === id);

  const [lightbox, setLightbox] = useState(null); // { images, index } ou null

  if (!project) return <NotFound />;

  const descriptionMedia = project.videoDescription || project.imageDescription;
  const galleryImages = project.gallery
    .filter((src) => !isVideo(src))
    .map((src, i) => ({ src, alt: `${project.title}, image ${i + 1}` }));

  return (
    <div className="project-detail">
      <PageMeta title={project.title} description={project.description} />

      {/* Back button */}
      <Link to="/projets" className="btn-back">
        ← Retour aux projets
      </Link>

      {/* Header */}
      <div className="project-detail-header">
        <h1>{project.title}</h1>
        <span className="tag">{project.category}</span>
      </div>

      {/* Hero avec support vidéo */}
      <div className="project-hero-image">
        <MediaElement
          src={project.imageHero || project.image}
          alt={project.title}
        />
      </div>

      {/* Section 1 - Description */}
      <section className="project-two-cols">
        <div className="section-text">
          <h2>Description du projet</h2>
          <p>{project.fullDescription || project.description}</p>
        </div>
        {descriptionMedia && (
          <ZoomableMedia
            className="clickable-media"
            src={descriptionMedia}
            alt={`${project.title}, aperçu du projet`}
            onOpen={() => setLightbox({ images: [{ src: descriptionMedia, alt: `${project.title}, aperçu du projet` }], index: 0 })}
          />
        )}
      </section>

      {/* Section 2 - Technologies */}
      {project.imageTechnologies && (
        <div className="project-two-cols reverse">
          <ZoomableMedia
            className="clickable-media"
            src={project.imageTechnologies}
            alt={`${project.title}, autre vue`}
            onOpen={() => setLightbox({ images: [{ src: project.imageTechnologies, alt: `${project.title}, autre vue` }], index: 0 })}
          />
          <div className="section-text">
            <h2>Technologies utilisées</h2>
            <ul className="tech-list">
              {project.technologies.map((tech) => (
                <li key={tech} className="tag">{tech}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Galerie */}
      {galleryImages.length > 0 && (
        <section className="project-gallery-section">
          <h2>Galerie du projet</h2>
          <div className="project-gallery">
            {galleryImages.map((image, index) => (
              <ZoomableMedia
                key={image.src}
                className="gallery-item"
                {...image}
                onOpen={() => setLightbox({ images: galleryImages, index })}
              />
            ))}
          </div>
        </section>
      )}

      {/* Boutons d'action */}
      <div className="project-actions">
        <Link to="/projets" className="btn btn-outline">
          Tous les projets
        </Link>
        {project.projectLink && (
          <a
            href={project.projectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            {project.projectLinkText || 'Voir le projet'}
          </a>
        )}
      </div>

      {/* Lightbox pour l'agrandissement des images */}
      {lightbox && (
        <ImageLightbox
          images={lightbox.images}
          initialIndex={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
};
