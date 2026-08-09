import { Link } from 'react-router-dom';
import '../sections/Sections.css';

export function NotFoundPage() {
    return (
        <div className="page-content not-found-page">
            <section className="section" aria-labelledby="not-found-title">
                <div className="about-header">
                    <h1 id="not-found-title" className="page-title" data-route-heading tabIndex="-1">Page not found</h1>
                    <p className="page-subtitle">That route does not exist in this portfolio.</p>
                </div>
                <p className="intro-text">Try returning home, or use the navigation to explore the projects and about page.</p>
                <Link to="/" className="section-more">Return to homepage ↗</Link>
            </section>
        </div>
    );
}
