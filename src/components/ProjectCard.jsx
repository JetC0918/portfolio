import { Globe } from 'lucide-react';

/**
 * Shared project presentation. Home cards keep the current tab open while
 * the full projects page makes the external destination explicit.
 */
export function ProjectCard({ project, context = 'home' }) {
    const isProjectsPage = context === 'projects-page';
    const linkProps = isProjectsPage
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : {};
    const tags = project.displayTags || project.tags || [];

    return (
        <a href={project.link} className="project-card" {...linkProps}>
            <img src={project.image} alt="" className="card-image" />
            <div className="card-content">
                <h3 className="card-title">{project.title}</h3>
                <p className="card-description">{project.description}</p>
                <div className="card-tags">
                    {tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
                </div>
                <div className="card-footer">
                    <span className="website-badge">
                        <Globe size={14} aria-hidden="true" />
                        <span>Website</span>
                    </span>
                </div>
            </div>
        </a>
    );
}
