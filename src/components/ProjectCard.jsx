import { Link } from 'react-router-dom';
import { MediaElement } from './MediaElement';

export const ProjectCard = ({ id, title, description, cover, stack }) => {
  return (
    <Link to={`/projet/${id}`} className="project-card">
      <MediaElement
        src={cover}
        alt=""
        className="project-image"
        sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 380px"
      />
      <div className="project-overlay">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="project-tags">
          {stack.slice(0, 3).map((tech) => (
            <span key={tech} className="tag">{tech}</span>
          ))}
        </div>
      </div>
    </Link>
  );
};
