import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { CV_URL } from '../config/site';
import { careerData, languagesData } from '../data/career';
import '../styles/parcours.css';

export const Parcours = () => (
  <div className="section page-top">
    <PageMeta
      title="Parcours"
      description="Parcours de Raphaël Piechocki : BUT MMI en alternance chez KLONA, baccalauréat général, BAFA, langues."
    />
    <p className="section-label">// parcours</p>
    <h1 className="section-title">Mon parcours</h1>
    <p className="section-subtitle">
      Je me dirige vers le développement, la XR et le jeu vidéo, et je souhaite poursuivre en master après le BUT.
    </p>

    <h2 className="sr-only">Formation et expériences</h2>
    <ol className="timeline">
      {careerData.map(({ date, title, place, detail }) => (
        <li key={title}>
          <p className="timeline-date">{date}</p>
          <div>
            <h3>{title}</h3>
            <p>{place}</p>
            {detail && <p>{detail}</p>}
          </div>
        </li>
      ))}
    </ol>

    <h2 className="parcours-heading">Langues</h2>
    <dl className="languages">
      {languagesData.map(({ name, level }) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{level}</dd>
        </div>
      ))}
    </dl>

    <div className="project-actions">
      <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="btn">
        Voir mon CV<span className="sr-only"> (PDF, nouvel onglet)</span>
      </a>
      <Link to="/projets" className="btn btn-outline">Voir les projets</Link>
    </div>
  </div>
);
