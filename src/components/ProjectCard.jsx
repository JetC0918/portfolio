import { Github, Globe } from 'lucide-react';

/**
 * Shared project presentation. Website links preserve their existing page
 * behavior, while repository links always open safely in a new tab.
 */
export function ProjectCard({ project, context = 'home' }) {
    const isProjectsPage = context === 'projects-page';
    const websiteLinkProps = isProjectsPage
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : {};
    const tags = project.displayTags || project.tags || [];

    return (
        <article className="project-card">
            <img src={project.image} alt="" className="card-image" />
            <div className="card-content">
                <h3 className="card-title">{project.title}</h3>
                <p className="card-description">{project.description}</p>
                <div className="card-tags">
                    {tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
                </div>
                <div className="card-footer">
                    <a
                        href={project.link}
                        className="project-action website-badge"
                        aria-label={`Visit ${project.title} website`}
                        {...websiteLinkProps}
                    >
                        <Globe size={14} aria-hidden="true" />
                        <span>Website</span>
                    </a>
                    <a
                        href={project.github}
                        className="project-action github-badge"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} source code on GitHub`}
                    >
                        <Github size={14} aria-hidden="true" />
                        <span>GitHub</span>
                    </a>
                </div>
            </div>
        </article>
    );
}
