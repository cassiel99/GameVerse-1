import { useState } from 'react';
import { Link, useLocation } from 'wouter';

export function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/games', label: 'Games' },
    { href: '/reviews', label: 'Reviews' },
    { href: '/news', label: 'News' },
    { href: '/guides', label: 'Guides' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' }
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    // Scroll to top when navigating
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
  };

  return (
    <nav className="bg-steam-dark border-b border-gaming-border sticky top-0 z-30 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2" onClick={() => handleNavClick('/')}>
              <i className="fas fa-gamepad text-steam-blue text-2xl"></i>
              <span className="text-xl font-bold">DomenDomen</span>
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 text-sm font-medium transition duration-300 ${
                    location === item.href
                      ? 'text-steam-blue border-b-2 border-steam-blue'
                      : 'text-gray-300 hover:text-white'
                  }`}
                  onClick={() => handleNavClick(item.href)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-300 hover:text-white bg-gaming-surface p-2 rounded-lg border border-gaming-border"
          >
            <i className="fas fa-bars text-xl"></i>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-steam-medium border-t border-gaming-border shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block px-3 py-2 text-base font-medium rounded-lg transition duration-300 ${
                  location === item.href
                    ? 'text-steam-blue bg-gaming-surface'
                    : 'text-gray-300 hover:text-white hover:bg-gaming-surface'
                }`}
                onClick={() => handleNavClick(item.href)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
