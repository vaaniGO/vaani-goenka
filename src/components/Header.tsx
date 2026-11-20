import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const navLinkClass =
  'font-body text-sm text-muted-foreground hover:text-foreground transition-colors';

const internalLinks = [
  { to: '/', label: 'Home' },
  { to: '/research', label: 'Research' },
  { to: '/teaching', label: 'Teaching' },
  { to: '/blog', label: 'Blog' },
];

const externalLinks = [
  { href: 'https://github.com/vaanigo', label: 'GitHub' },
  { href: 'https://substack.com/@vaanigo2006', label: 'Substack' },
];

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="page-container h-16 flex items-center justify-between bg-background backdrop-blur-md">
        <Link
          to="/"
          className="font-display text-xl font-bold text-foreground hover:text-primary transition-colors"
        >
          Vaani Goenka
        </Link>

        <nav className="flex items-center gap-6">
          {internalLinks.map((link) => (
            <Link key={link.to} to={link.to} className={navLinkClass}>
              {link.label}
            </Link>
          ))}

          {externalLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={navLinkClass}
            >
              {link.label}
            </a>
          ))}

          <div className="ml-2 pl-2 border-l border-border/50">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
