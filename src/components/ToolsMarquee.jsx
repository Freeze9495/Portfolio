import { MediaElement } from './MediaElement';
import { toolsData } from '../data/tools';

export const ToolsMarquee = () => {
  return (
    <section className="tools-section">
      <h2 className="tools-section-title">Technologies & Outils</h2>

      <div className="tools-marquee-wrapper">
        <div className="tools-marquee-container">
          <div className="tools-marquee-group">
            {toolsData.map((tool, index) => (
              <div key={`logo-1-${index}`} className="tool-card">
                <MediaElement src={tool.icon} alt="" className="tool-icon" />
                <span className="tool-name">{tool.name}</span>
              </div>
            ))}
          </div>

          {/* Duplication for infinite scroll */}
          <div className="tools-marquee-group" aria-hidden="true">
            {toolsData.map((tool, index) => (
              <div key={`logo-2-${index}`} className="tool-card">
                <MediaElement src={tool.icon} alt="" className="tool-icon" />
                <span className="tool-name">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
