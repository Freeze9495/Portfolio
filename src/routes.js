import { projectsData } from './data/projects.js';

// Pages générées en HTML au build et listées dans le sitemap.
export const PATHS = ['/', '/projets', '/parcours', ...projectsData.map(({ id }) => `/projet/${id}`), '/mentions-legales'];
