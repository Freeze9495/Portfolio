import { useSearchParams } from 'react-router-dom';
import { ProjectCard } from '../components/ProjectCard';
import { ScrollToTop } from '../components/ScrollToTop';
import { PageMeta } from '../components/PageMeta';
import { projectsData } from '../data/projects';
import { useHydrated } from '../hooks/useHydrated';

const ALL = 'Tous';
const SKILLS = [ALL, ...new Set(projectsData.flatMap((p) => p.skills))];
const toSlug = (skill) => skill.toLowerCase().normalize('NFD').replace(/[^a-z]+/g, '');

export const Projects = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const hydrated = useHydrated();

  // Le filtre vit dans l'URL (/projets?filtre=jeu) : le lien peut être partagé tel quel.
  const param = hydrated ? searchParams.get('filtre') : null;
  const filter = SKILLS.find((skill) => toSlug(skill) === param) ?? ALL;
  const filteredProjects = filter === ALL ? projectsData : projectsData.filter((p) => p.skills.includes(filter));

  const selectFilter = (skill) => {
    setSearchParams(skill === ALL ? {} : { filtre: toSlug(skill) }, { replace: true, preventScrollReset: true });
  };

  return (
    <div className="section page-top">
      <PageMeta
        title="Projets"
        description="Tous les projets de Raphaël Piechocki : développement web, jeux, visualisation de données, UX/UI et design graphique."
      />
      <p className="section-label">// portfolio</p>
      <h1 className="section-title">Tous mes projets</h1>
      <p className="section-subtitle">
        Développement, UX/UI, communication et design graphique.
      </p>

      <div className="filters" role="group" aria-label="Filtrer les projets par compétence">
        {SKILLS.map((skill) => (
          <button
            type="button"
            key={skill}
            onClick={() => selectFilter(skill)}
            aria-pressed={filter === skill}
            className={`btn btn-small ${filter === skill ? '' : 'btn-outline'}`}
          >
            {skill}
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
