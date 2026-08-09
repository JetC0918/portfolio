
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import './Sections.css';

export function ProjectsSection() {
    const displayProjects = projects.slice(0, 3);

    return (
        <section className="section projects-section" id="projects">
            <div className="section-header">
                <h2 className="section-title">My Projects</h2>
                <Link to="/projects" className="section-more">View All ↗</Link>
            </div>

            <div className="projects-grid home-grid">
                {displayProjects.map((project) => (
                    <ProjectCard key={project.title} project={project} context="home" />
                ))}

                {projects.length > displayProjects.length && (
                    <Link to="/projects" className="project-card project-more-card">
                        <div className="card-more-content">
                            <span>And More... ↗</span>
                        </div>
                    </Link>
                )}
            </div>
        </section>
    );
}
