import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import mediaFiles from '../data/media.json';
import { projectsData } from '../data/projects';
import { ImageLightbox } from '../components/ImageLightbox';
import { MediaElement } from '../components/MediaElement';
import { PageMeta } from '../components/PageMeta';
import { NotFound } from './NotFound';
import { isVideo } from '../utils/media';
import '../styles/project-nav.css';

const FACTS = [
  ['year', 'Année'],
  ['context', 'Contexte'],
  ['role', 'Rôle'],
  ['team', 'Équipe'],
  ['duration', 'Durée']
];

const CASE_STUDY = [
  ['problem', 'Problème'],
  ['process', 'Démarche'],
  ['outcome', 'Résultat'],
  ['learned', 'Ce que j\'ai appris']
];

export const ProjectDetail = () => {
  const { id } = useParams();
  const index = projectsData.findIndex((p) => p.id === id);
  const project = projectsData[index];
  const [lightboxIndex, setLightboxIndex] = useState(null);

  if (!project) return <NotFound />;

  const previous = projectsData.at(index - 1); // -1 : le dernier projet
  const next = projectsData[(index + 1) % projectsData.length];
  const { title, category, description, summary, stack, links = [], cover, hero, media } = project;
  const images = media.filter(({ src }) => !isVideo(src)).map(({ src, caption }) => ({ key: src, src: mediaFiles[src].src, thumb: mediaFiles[src].thumb, alt: caption }));

  return (
    <article className="project-detail">
      <PageMeta title={title} description={description} image={mediaFiles[cover].og} />

      <Link to="/projets" className="btn-back">← Retour aux projets</Link>

      <header className="project-detail-header">
        <span className="tag">{category}</span>
        <h1>{title}</h1>
        <p className="project-lead">{description}</p>
        {links.length > 0 && (
          <div className="project-actions">
            {links.map(({ label, url }) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="btn">
                {label}<span className="sr-only"> (nouvel onglet)</span>
              </a>
            ))}
          </div>
        )}
      </header>

      {hero && (
        <div className="project-hero-image">
          <MediaElement src={hero.src} alt={hero.caption} lazy={false} />
        </div>
      )}

      <div className="project-body">
        <dl className="project-facts">
          {FACTS.filter(([key]) => project[key]).map(([key, label]) => (
            <div key={key}>
              <dt>{label}</dt>
              <dd>{project[key]}</dd>
            </div>
          ))}
          <div>
            <dt>Technologies</dt>
            <dd>
              <ul className="tech-list">
                {stack.map((tech) => <li key={tech} className="tag">{tech}</li>)}
              </ul>
            </dd>
          </div>
        </dl>

        <div className="section-text">
          <h2>Le projet</h2>
          {summary.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {CASE_STUDY.filter(([key]) => project[key]).map(([key, label]) => (
            <section key={key}>
              <h2>{label}</h2>
              <p>{project[key]}</p>
            </section>
          ))}
        </div>
      </div>

      {media.length > 0 && (
        <section className="project-gallery-section">
          <h2>En images</h2>
          <div className="project-gallery">
            {media.map(({ src, caption }) => (
              <figure key={src}>
                {isVideo(src) ? (
                  <MediaElement src={src} alt={caption} />
                ) : (
                  <button
                    type="button"
                    className="gallery-item"
                    aria-label={`Agrandir : ${caption}`}
                    onClick={() => setLightboxIndex(images.findIndex((image) => image.key === src))}
                  >
                    <MediaElement src={src} alt="" sizes="(max-width: 768px) 90vw, 480px" />
                  </button>
                )}
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <nav className="project-nav" aria-label="Autres projets">
        <Link to={`/projet/${previous.id}`}><span>Projet précédent</span>{previous.title}</Link>
        <Link to={`/projet/${next.id}`}><span>Projet suivant</span>{next.title}</Link>
      </nav>

      {lightboxIndex !== null && (
        <ImageLightbox images={images} initialIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} />
      )}
    </article>
  );
};
