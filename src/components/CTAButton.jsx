import { trackButtonClick } from '../utils/metaPixel';

export default function CtaButton({
  label,
  href = 'https://wa.me/6285111331955?text=Halo%20pndeveloper%20saya%20tau%20no%20ini%20dari%20website%2C%20Saya%20ingin%20mengajukan%20konsultasi%20gratis%21',
  theme = 'light',
  fullWidth = false,
  className = '',
  onClick,
  pixelEvent = 'Contact',
  pixelLocation = 'cta_button',
  pixelExtra = {},
}) {
  const isDark = theme === 'dark';
  const isExternalWa = href?.includes('wa.me') || href?.startsWith('http');

  const handleClick = (e) => {
    trackButtonClick({
      location: pixelLocation,
      label,
      eventName: pixelEvent,
      extra: pixelExtra,
    });

    if (onClick) {
      onClick(e);
    }

    if (!isExternalWa || e.defaultPrevented) return;

    const target = e.currentTarget.getAttribute('target');
    if (target !== '_blank') {
      e.preventDefault();
      const url = href;
      window.setTimeout(() => {
        window.location.href = url;
      }, 150);
    }
  };

  return (
    <a
      href={href}
      target={isExternalWa ? '_blank' : undefined}
      rel={isExternalWa ? 'noopener noreferrer' : undefined}
      onClick={handleClick}
      className={`group inline-flex items-center justify-between gap-4 rounded-sm border pl-5 pr-1.5 py-1.5 text-sm font-medium transition-colors ${
        fullWidth ? 'w-full' : ''
      } ${
        isDark
          ? 'border-cream/35 text-cream hover:border-cream/70'
          : 'border-charcoal/35 text-charcoal hover:border-charcoal'
      } ${className}`}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
          isDark
            ? 'bg-primary text-text-primary'
            : 'bg-primary text-text-primary'
        }`}
      >
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className="h-4 w-4"
        >
          <path d="M5 15L15 5" />
          <path d="M7.5 5H15V12.5" />
        </svg>
      </span>
    </a>
  );
}