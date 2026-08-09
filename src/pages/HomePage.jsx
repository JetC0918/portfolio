import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HeroSection } from '../sections/HeroSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import '../sections/Sections.css';

export function HomePage() {
    return (
        <div className="page-content home-page">
            <div className="breadcrumb">
                <Link to="/" className="breadcrumb-link" aria-label="Home">
                    <Home size={16} />
                </Link>
                <span className="breadcrumb-separator">›</span>
                <span className="breadcrumb-current">Overview</span>
            </div>

            <h1 className="page-title home-page-title" data-route-heading tabIndex="-1">Jet — Independent AI Builder</h1>

            <HeroSection />
            <ProjectsSection />
        </div>
    );
}
