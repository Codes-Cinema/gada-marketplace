import React, { useId } from 'react';

/** The real Google Play logo (four colours) and the Apple logo (black). */
export function PlayIcon({ size = 18 }) {
  // Four pieces meeting at one point, inside a rounded triangle, as in the
  // Google Play logo. useId keeps the mask id unique per icon on the page.
  const id = `gp-${useId().replace(/:/g, '')}`;
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden="true">
      <defs>
        <mask id={id}>
          <polygon points="92,62 92,450 432,256" fill="#fff" stroke="#fff" strokeWidth="56" strokeLinejoin="round" />
        </mask>
      </defs>
      <g mask={`url(#${id})`}>
        <polygon points="40,0 40,512 300,256" fill="#4285F4" />
        <polygon points="40,0 300,256 380,140 300,0" fill="#34A853" />
        <polygon points="40,512 300,256 380,372 300,512" fill="#EA4335" />
        <polygon points="300,256 380,140 512,256 380,372" fill="#FBBC04" />
      </g>
    </svg>
  );
}

export function AppleIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 170 170" fill="#000000" aria-hidden="true">
      <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.04-7.67-7.81-11.96-14.34-6.3-9.59-11.28-20.73-14.93-33.42-3.66-12.7-5.49-24.81-5.49-36.33 0-14.36 3.65-26.24 10.96-35.65 7.31-9.41 16.56-14.19 27.75-14.35 5.37 0 11.22 1.45 17.54 4.36 6.32 2.91 10.27 4.37 11.85 4.37 1.34 0 5.46-1.48 12.35-4.44 6.89-2.97 12.59-4.27 17.1-3.92 12.65.65 22.84 5.36 30.56 14.15-11.05 6.74-16.45 16.03-16.2 27.86.25 9.25 3.78 17.16 10.59 23.74 6.81 6.58 14.99 10.36 24.54 11.35-2.22 6.54-4.88 13.06-7.98 19.57zM119.22 31.84c0-7.39 2.68-14.36 8.04-20.91 5.36-6.55 12.01-10.53 19.95-11.93.44 1.3.66 2.5.66 3.6 0 7.39-2.73 14.44-8.19 21.14-5.46 6.7-12.27 10.63-20.46 11.78z" />
    </svg>
  );
}

/**
 * The two store icons as links. `app` is an entry from GADA_APPS; the label
 * is read out by screen readers and shown as a tooltip.
 */
export function StoreLinks({ app, size = 34, iconSize = 17, background = '#FFFFFF', border = '1px solid #E2E8F0', hoverBackground = '#F8FAFC', gap = '6px' }) {
  const box = {
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: '9px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    background,
    border,
    textDecoration: 'none',
    transition: 'background 0.15s ease',
    flexShrink: 0,
  };
  const items = [
    { href: app.android, label: `Get ${app.name} on Google Play`, Icon: PlayIcon },
    { href: app.ios, label: `Download ${app.name} on the App Store`, Icon: AppleIcon },
  ];
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap }}>
      {items.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          style={box}
          onMouseEnter={(e) => { e.currentTarget.style.background = hoverBackground; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = background; }}
        >
          <Icon size={iconSize} />
        </a>
      ))}
    </span>
  );
}
