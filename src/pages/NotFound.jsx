import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';

export const NotFound = () => {
  return (
    <div className="not-found">
      <PageMeta title="Page introuvable" description="Cette page n'existe pas ou a été déplacée." noindex />
      <h1>404</h1>
      <p>La page que vous recherchez n'existe pas ou a été déplacée.</p>
      <div className="not-found-actions">
        <Link to="/" className="btn">
          Retour à l'accueil
        </Link>
        <Link to="/projets" className="btn btn-outline">
          Voir les projets
        </Link>
      </div>
    </div>
  );
};
