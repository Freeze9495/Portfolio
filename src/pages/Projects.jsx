import { useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { ScrollToTop } from '../components/ScrollToTop';
import { PageMeta } from '../components/PageMeta';
import { projectsData } from '../data/projects';

export const Projects = () => {
  const [filter, setFilter] = useState('Tous');

  const categories = ['Tous', ...new Set(projectsData.map(p => p.category))];

  const filteredProjects = filter === 'Tous'
    ? projectsData
    : projectsData.filter(p => p.category === filter);

  return (
    <div className="section page-top">
      <PageMeta
        title="Projets"
        description="Tous les projets de Raphaël Piechocki : développement web, jeux, visualisation de données, UX/UI et design graphique."
      />
      <p className="section-label">// portfolio</p>
      <h1 className="section-title">Tous mes projets</h1>
      <p className="section-subtitle">
        Explorez l'ensemble de mes réalisations en développement, UX/UI et design.
      </p>

      <div className="filters" role="group" aria-label="Filtrer les projets">
        {categories.map((cat) => (
          <button
            type="button"
            key={cat}
            onClick={() => setFilter(cat)}
            aria-pressed={filter === cat}
            className={`btn btn-small ${filter === cat ? '' : 'btn-outline'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <h2 className="sr-only">Liste des projets</h2>
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>

      <ScrollToTop />
    </div>
  );
};
