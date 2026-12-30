import { project } from '../data/site.js';

const NAV = [
  { href: '#/', label: 'Home', match: '/' },
  { href: '#/videos', label: 'Videos', match: '/videos' },
  { href: '#/interactive', label: 'Interactive', match: '/interactive' },
  { href: '#/junior', label: 'Junior', match: '/junior' },
  { href: '#/high-school', label: 'High School', match: '/high-school' },
  { href: '#/undergraduate', label: 'Undergraduate', match: '/undergraduate' },
  { href: '#/reflection', label: 'Reflection', match: '/reflection' },
];

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Layout({ route, children }) {
  return (
    <div className="app">
      <header className="site-header">
        <div className="container header-inner">
          <a href="#/" className="brand">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path d="M4 20V4M4 20h16" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                <path d="M4 20L16 9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M16 9l-.8 4M16 9l-4 .8" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              </svg>
            </span>
            {project.title}
          </a>
          <nav className="nav" aria-label="Main">
            {NAV.map((item) => (
              <a key={item.href} href={item.href}
                className={route === item.match ? 'active' : undefined}
                aria-current={route === item.match ? 'page' : undefined}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main className="container main">{children}</main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <span>{project.course}</span>
          <span className="mono-label">Community Engagement through Robotics Education</span>
        </div>
      </footer>
    </div>
  );
}
