
import { Github, Linkedin, Mail, Moon, Sun, User, Rocket, House } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

export function Sidebar({ theme, toggleTheme }) {
    return (
        <aside className="sidebar">
            <div className="profile-section">
                <img src={`${import.meta.env.BASE_URL}avatar.webp`} alt="Nyee Wen Jet" className="avatar" />
                <p className="name" aria-label="Nyee Wen Jet">Nyee Wen Jet</p>
                <p className="role">Independent AI Builder</p>
                <div className="quote">
                    <span className="quote-line"></span>
                    <p>Connecting code, creativity, and people.</p>
                </div>
            </div>

            <nav className="nav-links">
                <ul className="nav-list">
                    <li>
                        <NavLink
                            to="/"
                            end
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        >
                            <House size={20} />
                            <span>Homepage</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/about"
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        >
                            <User size={20} />
                            <span>About Me</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/projects"
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        >
                            <Rocket size={20} />
                            <span>Projects</span>
                        </NavLink>
                    </li>
                </ul>
            </nav>

            <div className="social-links">
                <a href="https://github.com/JetC0918" target="_blank" title="GitHub" aria-label="GitHub" rel="noopener noreferrer" className="social-icon">
                    <Github size={20} />
                </a>
                <a href="https://www.linkedin.com/in/wen-jet-nyee/" target="_blank" title="LinkedIn" aria-label="LinkedIn" rel="noopener noreferrer" className="social-icon">
                    <Linkedin size={20} />
                </a>
                <a
                    href="mailto:nyeewenjet@gmail.com"
                    title="Email nyeewenjet@gmail.com"
                    aria-label="Email nyeewenjet@gmail.com"
                    className="social-icon"
                >
                    <Mail size={20} />
                </a>
            </div>

            <button
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                type="button"
            >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <div className="built-with">
                <div className="built-badge">
                    Built with ❤️ React
                </div>
            </div>
        </aside>
    );
}
