/**
 * Clean monochrome/accent-ready SVG icons for Luigi's Skills.
 */
export function TechIcon({ id }) {
  switch (id) {
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10 10v5.5a2 2 0 0 1-2 2H7" strokeLinecap="round" />
          <path d="M16.5 11.2c-.5-.6-1.2-.8-1.9-.6-.8.2-1.3.9-1.1 1.7.2.7.9 1 1.7 1.3.9.3 1.5.7 1.5 1.7 0 1-.8 1.7-1.9 1.7-.9 0-1.6-.4-2-.9" strokeLinecap="round" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
          <path d="M6 12h9v4a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4v-4Z" />
          <path d="M15 13h2a2 2 0 0 1 0 4h-2" />
          <path d="M9 5c-.8 1.1.8 2 0 3.2M12.5 4.5c-.8 1.2.8 2.2 0 3.5" />
          <path d="M5 21h12" />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="9.5" ry="5.5" />
          <path d="M7.2 14.5v-5h1.9a1.4 1.4 0 0 1 0 2.8H7.2" />
          <path d="M11.6 9.5v5m0-2.6h2.2v2.6" />
          <path d="M15.6 14.5v-5h1.9a1.4 1.4 0 0 1 0 2.8h-1.9" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5" aria-hidden="true">
          <circle cx="12" cy="12" r="2" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'three':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5" aria-hidden="true">
          <polygon points="12,3 21,8 21,16 12,21 3,16 3,8" />
          <path d="M12 12 L21 8 M12 12 L3 8 M12 12 V21" />
        </svg>
      );
    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
          <path d="M13 3 L5 14 H12 L11 21 L19 10 H12 Z" />
        </svg>
      );
    case 'flutter':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
          <path d="M14 4 L5 13 L8 16 L20 4 Z" />
          <path d="M10 18 L14 22 L20 22 L13 15 Z" />
        </svg>
      );
    case 'roblox':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5" aria-hidden="true">
          <rect x="5" y="5" width="14" height="14" rx="2" transform="rotate(14 12 12)" />
          <rect x="10" y="10" width="4" height="4" transform="rotate(14 12 12)" />
        </svg>
      );
    case 'sqlite':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6 v6 c0 1.7 3.1 3 7 3 s7-1.3 7-3 V6" />
          <path d="M5 12 v6 c0 1.7 3.1 3 7 3 s7-1.3 7-3 v-6" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="w-5 h-5" aria-hidden="true">
          <path d="M4.5 11.5c1.5-2.8 4-3.5 6.5-1.5 1.8 1.5 3.3 1.5 5-.5" />
          <path d="M7.5 16c1.5-2.8 4-3.5 6.5-1.5 1.8 1.5 3.3 1.5 5-.5" />
        </svg>
      );
  }
}
