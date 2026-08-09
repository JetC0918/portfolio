import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { projects } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import '../sections/Sections.css';
import './ProjectsPage.css';

export function ProjectsPage() {
    const [activeFilter, setActiveFilter] = useState('All');

    // Filter projects based on active filter
    const filteredProjects = activeFilter === 'All'
        ? projects
        : projects.filter(project => project.tags.includes(activeFilter));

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
                    <button
                        className={`filter-btn ${activeFilter === 'All' ? 'active' : ''}`}
                        onClick={() => setActiveFilter('All')}
                        aria-pressed={activeFilter === 'All'}
                        type="button"
                    >
                        All
                    </button>
                    <button
                        className={`filter-btn ${activeFilter === 'Tool' ? 'active' : ''}`}
                        onClick={() => setActiveFilter('Tool')}
                        aria-pressed={activeFilter === 'Tool'}
                        type="button"
                    >
                        Tool
                    </button>
                    <button
                        className={`filter-btn ${activeFilter === 'Game' ? 'active' : ''}`}
                        onClick={() => setActiveFilter('Game')}
                        aria-pressed={activeFilter === 'Game'}
                        type="button"
                    >
                        Game
                    </button>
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
