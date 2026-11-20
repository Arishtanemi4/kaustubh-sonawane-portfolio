const ProjectCard = ({ project }) => (
  <article className="flex flex-col border border-term-gray/50 p-4 bg-term-bg/50">
    <h3 className="text-term-cyan">{project.name}</h3>
    <p className="text-xs text-term-green mb-2">{project.tag}</p>
    <p className="text-sm text-term-white flex-1">{project.description}</p>
    <ul className="mt-3 flex flex-wrap gap-2 text-xs text-term-gray">
      {project.stack.map((s) => (
        <li key={s} className="border border-term-gray/30 px-1.5 py-0.5">
          {s}
        </li>
      ))}
    </ul>
    <div className="mt-3 flex flex-wrap gap-4 text-sm">
      {project.links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-term-green hover:text-term-cyan transition-colors"
        >
          [{l.label} ↗]
        </a>
      ))}
    </div>
  </article>
);

export default ProjectCard;
