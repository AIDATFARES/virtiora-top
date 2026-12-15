'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** V mark with a play triangle (same drawing as public/brand/virtiora-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="16" fill="#f4a58f" />
      <path d="M14 17h10.5L32 38.5 39.5 17H50L36.5 50h-9z" fill="#1e1226" />
      <path d="M29 20.5l9 5.4-9 5.4z" fill="#c8bdf5" />
    </svg>
  );
}

/** Virtiora IPTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="Virtiora IPTV — home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Virtiora</span>
        <span className="mi-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
