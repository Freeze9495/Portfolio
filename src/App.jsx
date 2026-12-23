import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollManager } from './components/ScrollManager';
import { Home } from './pages/Home';
import { Projects } from './pages/Projects';
import { ProjectDetail } from './pages/ProjectDetail';
import { LegalNotice } from './pages/LegalNotice';
import { NotFound } from './pages/NotFound';
import './styles/global.css';

function App() {
  return (
    <Router>
      <a href="#contenu" className="skip-link">Aller au contenu</a>

      {/* Lightweight CSS background with dot grid + gradient */}
      <div className="scene-bg" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />

      <ScrollManager />
      <Navbar />
      <main id="contenu" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projets" element={<Projects />} />
          <Route path="/projet/:id" element={<ProjectDetail />} />
          <Route path="/mentions-legales" element={<LegalNotice />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
