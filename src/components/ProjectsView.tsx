import { type Project, siteContent } from '../data/siteContent';

type ProjectsViewProps = {
  panelRef: (node: HTMLElement | null) => void;
};

export function ProjectsView({ panelRef }: ProjectsViewProps) {
  return (
    <section ref={panelRef} className="view-panel projects-panel" data-view="projects" aria-label="Projects">
      <div className="view-stage">
        <div className="projects-inner">
          <div className="projects-header">
            <p className="section-kicker">Selected work</p>
            <h1>Projects</h1>
          </div>

          <div className="project-grid">
            {siteContent.projects.map((project) => (
              <ProjectCard project={project} key={project.title} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-media">
        <img className={project.hasWordmark ? 'symbol-only' : undefined} src={project.assetPath} alt="" />
      </div>
      <div className="project-body">
        <h2>{project.title}</h2>
        <span className="project-stack">{project.stack}</span>
        <p>{project.description}</p>
        <div className="project-links">
          {project.links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              aria-label={`${label} for ${project.title}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
