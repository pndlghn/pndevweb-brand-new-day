import { useEffect, useState } from 'react';
import CtaButton from './CTAButton';


const navLinks = [
  { label: 'Karya', href: '#karya' },
  { label: 'Proses', href: '#proses' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Harga', href: '#harga' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [navTheme, setNavTheme] = useState('light');

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll('[data-navbar-theme]')
    );
    if (!sections.length) return;

    const updateTheme = () => {
      const headerHeight = 64;
      const current = sections.find((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= headerHeight + 12 && rect.bottom > headerHeight + 12;
      });

      if (current) {
        setNavTheme(current.getAttribute('data-navbar-theme') || 'light');
      }
    };

    updateTheme();
    window.addEventListener('scroll', updateTheme, { passive: true });
    window.addEventListener('resize', updateTheme);

    return () => {
      window.removeEventListener('scroll', updateTheme);
      window.removeEventListener('resize', updateTheme);
    };
  }, []);

  const isDark = navTheme === 'dark';

  return (
    <header
      className={`sticky top-0 z-50 w-full backdrop-blur-md mt-4 transition-colors duration-300 ${
        isDark
          ? 'bg-charcoal/90 text-text-on-dark border-cream/10'
          : 'bg-cream/95 text-charcoal border-charcoal/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-3">
        {/* Logo */}
        <a
          href="#"
          className="inline-flex items-center gap-2 shrink-0 min-w-0"
        >
          <img src="/logo-pndeveloper.svg" alt="pndeveloper" className="h-22 w-auto object-contain" />
          <span
            className={`text-sm font-bold tracking-[0.2em] uppercase whitespace-nowrap transition-colors duration-300 ${
              isDark ? 'text-text-on-dark' : 'text-text-primary'
            }`}
          >
          </span>
        </a>

        {/* Menu Desktop */}
        <nav className="hidden md:flex items-center gap-2 lg:gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors duration-200 whitespace-nowrap ${
                isDark
                  ? 'text-cream/85 hover:bg-cream hover:text-charcoal'
                  : 'text-charcoal/80 hover:bg-charcoal hover:text-cream'
              }`}
            >
              {link.label}
            </a>
          ))}

          <div className="ml-2">
            <CtaButton
              label="Konsultasi Gratis"
              href="https://wa.me/6285111331955?text=Halo%20pndeveloper%20saya%20tau%20no%20ini%20dari%20website%2C%20Saya%20ingin%20mengajukan%20konsultasi%20gratis%21"
              theme={navTheme}
            />
          </div>
        </nav>

        {/* Tombol Hamburger Mobile */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-menu"
          aria-label={isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className={`flex md:hidden items-center justify-center w-10 h-10 shrink-0 rounded-md border transition-colors duration-200 ${
            isDark
              ? 'border-cream/25 text-cream hover:bg-cream hover:text-charcoal hover:border-cream'
              : 'border-charcoal/20 text-charcoal hover:bg-charcoal hover:text-cream hover:border-charcoal'
          }`}
        >
          {isOpen ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-5 h-5"
              aria-hidden="true"
            >
              <path d="M6 6L18 18" />
              <path d="M18 6L6 18" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-5 h-5"
              aria-hidden="true"
            >
              <path d="M4 7H20" />
              <path d="M4 12H20" />
              <path d="M4 17H20" />
            </svg>
          )}
        </button>
      </div>

      {/* Menu Dropdown Mobile dengan Animasi Slide ke Bawah */}
      <div
        id="mobile-nav-menu"
        className={`md:hidden grid transition-[grid-template-rows] duration-300 ease-out ${
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <nav
            className={`border-t px-4 sm:px-6 py-4 flex flex-col gap-1.5 transition-all duration-300 ease-out ${
              isDark
                ? 'border-cream/10 bg-charcoal'
                : 'border-charcoal/10 bg-cream'
            } ${
              isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors duration-200 ${
                  isDark
                    ? 'text-cream hover:bg-cream hover:text-charcoal'
                    : 'text-charcoal hover:bg-charcoal hover:text-cream'
                }`}
              >
                {link.label}
              </a>
            ))}

            <CtaButton
              label="Konsultasi Gratis"
              href="#kontak"
              fullWidth
              theme={navTheme}
              onClick={() => setIsOpen(false)}
              className="mt-2"
            />
          </nav>
        </div>
      </div>
    </header>
  );
}