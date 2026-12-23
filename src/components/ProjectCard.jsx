import { Link } from 'react-router-dom';
import { MediaElement } from './MediaElement';

export const ProjectCard = ({ id, title, description, cover, category, year, compact = false }) => (
  <Link to={`/projet/${id}`} className="project-card">
    <div className="project-visual">
      <MediaElement
        src={cover}
        alt=""
        className="project-image"
        sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 380px"
        lazy={!compact}
      />
    </div>
    <div className="project-info">
      <h3>{title}</h3>
      {!compact && <p>{description}</p>}
      <p className="project-stats">
        <span>{category}</span>
        <span>{year}</span>
      </p>
    </div>
  </Link>
);
