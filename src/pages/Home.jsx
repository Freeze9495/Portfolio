import { Link } from 'react-router-dom';
import { HeroTitle } from '../components/HeroTitle';
import { ProjectCard } from '../components/ProjectCard';
import { ToolsMarquee } from '../components/ToolsMarquee';
import { ScrollToTop } from '../components/ScrollToTop';
import { useRevealAnimation } from '../hooks/useRevealAnimation';
import { MediaElement } from '../components/MediaElement';
import { PageMeta } from '../components/PageMeta';
import { projectsData } from '../data/projects';
import { AUTHOR, CONTACT_EMAIL, CV_URL, GITHUB_URL, LINKEDIN_URL, SITE_URL } from '../config/site';
import { useState, useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';

// Un humain met plus de 3 s à remplir le formulaire ; un script, non.
const MIN_FILL_MS = 3000;

const PERSON_JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: AUTHOR,
  url: SITE_URL,
  sameAs: [LINKEDIN_URL, GITHUB_URL]
});

export const Home = () => {
  const featuredProjects = projectsData.filter(p => p.featured);

  const [formData, setFormData] = useState({
    from_name: '',
    user_email: '',
    message: ''
  });

  const [status, setStatus] = useState('');
  const formShownAt = useRef(0);

  useEffect(() => {
    formShownAt.current = Date.now();
  }, []);

  // Scroll reveal refs
  const aboutRef = useRevealAnimation();
  const projectsRef = useRevealAnimation();
  const contactRef = useRevealAnimation();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Bot probable (champ piège rempli ou envoi trop rapide) : on affiche un succès sans rien envoyer.
    const honeypotFilled = e.currentTarget.elements.website.value !== '';
    if (honeypotFilled || Date.now() - formShownAt.current < MIN_FILL_MS) {
      setStatus('success');
      setFormData({ from_name: '', user_email: '', message: '' });
      setTimeout(() => setStatus(''), 5000);
      return;
    }

    setStatus('sending');

    emailjs.send(
      'service_36kjm1s',
      'template_so0fmm4',
      formData,
      {
        publicKey: 'AnPrrZz3e2_TR703Z',
        blockHeadless: true, // refuse les navigateurs pilotés (navigator.webdriver)
        limitRate: { id: 'contact', throttle: 60000 } // 1 envoi par minute et par navigateur
      }
    )
      .then(() => {
        setStatus('success');
        setFormData({ from_name: '', user_email: '', message: '' });
        setTimeout(() => setStatus(''), 5000);
      })
      .catch((err) => {
        setStatus(err?.status === 429 ? 'ratelimited' : 'error');
      });
  };

  return (
    <div>
      <PageMeta description="Portfolio de Raphaël Piechocki, étudiant développeur en BUT MMI, en alternance chez KLONA. Du web vers le jeu vidéo et la XR : jeux, data-viz, React, PHP et UX/UI." />
      <script type="application/ld+json">{PERSON_JSON_LD}</script>

      {/* ── HERO ── */}
      <section id="accueil" className="hero">
        <HeroTitle text="Raphaël Piechocki" />
        <p className="hero-subtitle">Développeur en formation : web, jeu vidéo, XR</p>
        <div className="hero-cta">
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            Voir mon CV
          </a>
          <Link to="/#contact" className="btn btn-outline">
            Me contacter
          </Link>
        </div>

      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="about-section" ref={aboutRef}>
        <p className="section-label">// à propos</p>
        <h2 className="section-title">Qui suis-je ?</h2>

        <div className="about-content">
          <div className="about-left">
            <div className="about-photo">
              <MediaElement src="raph.png" alt="Raphaël Piechocki devant un écran de code" />
            </div>

            <div className="alternance-badge">
              <div className="alternance-indicator" />
              <div className="alternance-text">
                <strong>En alternance chez KLONA</strong>
                <p>BUT MMI • 3e année</p>
              </div>
            </div>
          </div>

          <div className="about-text">
            <p className="about-paragraph">
              Je suis <strong>Raphaël Piechocki</strong>, étudiant en 3e année de BUT Métiers du Multimédia et de l'Internet à Bobigny, en alternance chez <strong>KLONA</strong> comme développeur Unity, sur le SDK KLONA World Publisher et sa documentation.
            </p>
            <p className="about-paragraph">
              Je viens du web : sites, interfaces et visualisation de données, de la maquette Figma au code. Je me dirige aujourd'hui vers le <strong>développement</strong>, la <strong>XR</strong> et le <strong>jeu vidéo</strong>. En 2023, pour m'entraîner à Unreal Engine 5, j'ai réalisé seul, en une semaine, un prototype de jeu en réalité virtuelle sur Meta Quest 2, avec un gameplay en Blueprints et du hand-tracking.
            </p>
            <p className="about-paragraph">
              J'accorde beaucoup d'importance à la <strong>qualité du code</strong> et à une <strong>expérience fluide</strong> pour l'utilisateur. Après le BUT, je souhaite poursuivre en master.
            </p>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section className="section" ref={projectsRef}>
        <p className="section-label">// travaux</p>
        <h2 className="section-title">Projets phares</h2>
        <p className="section-subtitle">
          Jeux, visualisation de données et sites web.
        </p>
        <div className="projects-grid">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
        <div className="section-action">
          <Link to="/projets" className="btn btn-outline">
            Voir tous les projets →
          </Link>
        </div>
      </section>

      {/* ── TOOLS ── */}
      <ToolsMarquee />

      {/* ── CONTACT ── */}
      <section id="contact" className="contact-section" ref={contactRef}>
        <p className="section-label">// contact</p>
        <h2 className="section-title">Travaillons ensemble</h2>
        <p className="section-subtitle">
          Une question, un projet ou une opportunité ? N'hésitez pas à me contacter.
        </p>

        <div className="contact-layout">
          <div className="contact-info">
            <a href={`mailto:${CONTACT_EMAIL}`} className="contact-info-item">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              <span>{CONTACT_EMAIL}</span>
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="contact-info-item">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              <span>LinkedIn</span>
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="contact-info-item">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              <span>GitHub</span>
            </a>

            <div className="alternance-badge">
              <div className="alternance-indicator" />
              <div className="alternance-text">
                <strong>En alternance chez KLONA</strong>
                <p>BUT MMI • 3e année</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="from_name" className="sr-only">Votre nom</label>
            <input
              id="from_name"
              type="text"
              name="from_name"
              placeholder="Votre nom"
              autoComplete="name"
              value={formData.from_name}
              onChange={handleChange}
              maxLength={100}
              required
            />
            <label htmlFor="user_email" className="sr-only">Votre email</label>
            <input
              id="user_email"
              type="email"
              name="user_email"
              placeholder="Votre email"
              autoComplete="email"
              value={formData.user_email}
              onChange={handleChange}
              maxLength={254}
              required
            />
            <label htmlFor="message" className="sr-only">Votre message</label>
            <textarea
              id="message"
              name="message"
              placeholder="Votre message"
              value={formData.message}
              onChange={handleChange}
              maxLength={5000}
              required
            />
            {/* Champ piège invisible : seuls les robots le remplissent */}
            <div className="hp-field" aria-hidden="true">
              <label>
                Ne pas remplir
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <button type="submit" className="btn" disabled={status === 'sending'}>
              {status === 'sending' ? 'Envoi en cours...' : 'Envoyer le message'}
            </button>

            {/* Zone toujours présente : sinon les lecteurs d'écran n'annoncent pas le premier message */}
            <div role="status">
              {status === 'success' && (
                <p className="success-message">✓ Message envoyé avec succès !</p>
              )}
              {status === 'error' && (
                <p className="error-message">
                  L'envoi a échoué. Réessayez ou écrivez-moi à{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                </p>
              )}
              {status === 'ratelimited' && (
                <p className="error-message">
                  Message déjà envoyé. Merci de patienter une minute avant un nouvel envoi.
                </p>
              )}
            </div>
          </form>
        </div>
      </section>

      <ScrollToTop />
    </div>
  );
};
