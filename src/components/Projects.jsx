import { useState } from 'react';
import ProjectDialog from './ProjectDialog.jsx';
import { displayName } from '../techNames.js';
import data from '../data/projects.json';

// Edited in Pantheon (Projects module). File order is display order.
const TILES = data.projects
  .filter(p => p.status === 'published')
  .map(p => ({
    ...p,
    desc: p.summary,
    repoUrl: p.repo_url,
    hostedUrl: p.live_url,
    stack: p.stack || (p.technologies ?? []).map(displayName).join(', '),
    languages: p.languages ?? [],
    technologies: p.technologies ?? [],
  }));

// Tile surfaces cycle so the row doesn't read as identical cards.
const SURFACES = ['tile--ember', '', 'tile--warm', '', 'tile--invert', ''];

export default function Projects() {
  const [open, setOpen] = useState(null); // project shown in the dialog

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container section__inner">
        <h2 id="projects-heading" className="h2">Other projects</h2>

        <div className="tiles">
          {TILES.map((t, i) => (
            <button
              key={t.id}
              type="button"
              className={`tile tile--button ${SURFACES[i % SURFACES.length]}`}
              onClick={() => setOpen(t)}
              aria-haspopup="dialog"
            >
              <span className="tile__title">{t.title}</span>
              <span style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span className="tile__desc">{t.desc}</span>
                <span className="tile__stack">{t.stack}</span>
                <span className="tile__more">{t.hostedUrl ? 'Details and live site' : 'Details'}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
