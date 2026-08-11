import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { projectFilters, projects } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import '../sections/Sections.css';
import './ProjectsPage.css';

export function ProjectsPage() {
    const [activeFilter, setActiveFilter] = useState('All');

    const filteredProjects = activeFilter === 'All'
        ? projects
        : projects.filter((project) => project.tags.includes(activeFilter));

    return (
        <div className="page-content projects-page">
            <div className="breadcrumb">
                <Link to="/" className="breadcrumb-link" aria-label="Home">
                    <Home size={16} />
                </Link>
                <span className="breadcrumb-separator">›</span>
                <span className="breadcrumb-current">My Projects</span>
            </div>

            <section className="section">
                <div className="about-header">
                    <h1 className="page-title" data-route-heading tabIndex="-1">My Projects</h1>
                    <p className="page-subtitle">Make projects, have fun.</p>
                </div>

                <div className="filter-row">
                    {projectFilters.map((filter) => (
                        <button
                            key={filter}
                            className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                            onClick={() => setActiveFilter(filter)}
                            aria-pressed={activeFilter === filter}
                            type="button"
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                <div className="projects-grid">
                    {filteredProjects.length === 0 ? (
                        <p className="projects-empty" role="status">No projects match this filter.</p>
                    ) : filteredProjects.map((project) => (
                        <ProjectCard key={project.title} project={project} context="projects-page" />
                    ))}
                </div>
            </section>
        </div>
    );
}
