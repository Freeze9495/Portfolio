import { MediaElement } from './MediaElement';
import { toolsData } from '../data/tools';

export const ToolsList = () => (
  <section className="section">
    <h2 className="section-title">Technologies et outils</h2>
    <ul className="tools-list">
      {toolsData.map(({ name, icon }) => (
        <li key={name}>
          <MediaElement src={icon} alt="" className="tool-icon" />
          {name}
        </li>
      ))}
    </ul>
  </section>
);
