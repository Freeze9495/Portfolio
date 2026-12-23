import { Link } from 'react-router-dom';

export const ProjectCard = ({ id, title, description, cover, stack }) => {
  return (
    <Link to={`/projet/${id}`} className="project-card">
      <img src={cover} alt="" className="project-image" loading="lazy" />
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
