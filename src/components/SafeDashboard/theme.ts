/**
 * Theme-aware glass morphism style utilities.
 * Matches the site's dark/light design language.
 * Uses individual border properties (not shorthand + specific) to avoid React style conflicts.
 */

export function glassStyle(isDark: boolean): React.CSSProperties {
  // Near-opaque on purpose: at lower opacity the cards washed out to a "white
  // cover" wherever they sat over bright areas of the plasma background (the
  // backdrop-blur samples that brightness through). A subtle blur edge remains.
  return isDark
    ? {
      background: 'rgba(15,15,17,0.96)',
      backdropFilter: 'blur(18px)',
      WebkitBackdropFilter: 'blur(18px)',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'rgba(255,255,255,0.08)',
      borderRadius: '16px',
    }
    : {
      background: 'rgba(255,255,255,0.92)',
      backdropFilter: 'blur(18px)',
      WebkitBackdropFilter: 'blur(18px)',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'rgba(0,0,0,0.08)',
      borderRadius: '16px',
    };
}

export function textPrimary(isDark: boolean) {
  return isDark ? '#ffffff' : '#0a0a0a';
}

export function textSecondary(isDark: boolean) {
  return isDark ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.5)';
}

export function textMuted(isDark: boolean) {
  return isDark ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.3)';
}

export function surfaceHover(isDark: boolean) {
  return isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)';
}

export function surfaceItem(isDark: boolean) {
  return isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)';
}

export function borderSubtle(isDark: boolean) {
  return isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
}

/** Topbar: only bottom border */
export function glassTopbar(isDark: boolean): React.CSSProperties {
  return {
    background: isDark ? 'rgba(10,10,10,0.45)' : 'rgba(255,255,255,0.45)',
    backdropFilter: 'blur(18px)',
    WebkitBackdropFilter: 'blur(18px)',
    borderBottom: `1px solid ${borderSubtle(isDark)}`,
  };
}

/** Sidebar: only right border */
export function glassSidebar(isDark: boolean): React.CSSProperties {
  return {
    background: isDark ? 'rgba(10,10,10,0.45)' : 'rgba(255,255,255,0.45)',
    backdropFilter: 'blur(18px)',
    WebkitBackdropFilter: 'blur(18px)',
    borderRight: `1px solid ${borderSubtle(isDark)}`,
  };
}

// ─── Colour helpers (used by the theme customizer / primary-colour wiring) ────

/** Parse a #rgb or #rrggbb hex string into [r, g, b] (0–255). */
function parseHex(hex: string): [number, number, number] {
  let h = hex.replace('#', '').trim();
  if (h.length === 3) h = h.split('').map(c => c + c).join('');
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function toHex(c: number) {
  return Math.max(0, Math.min(255, Math.round(c))).toString(16).padStart(2, '0');
}

/** Convert a hex colour to an `rgba(...)` string at the given alpha. */
export function hexToRgba(hex: string, alpha: number): string {
  const [r, g, b] = parseHex(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/** Convert a hex colour to a bare `r, g, b` channel string for `rgba(var(--x), a)`. */
export function hexToRgbChannels(hex: string): string {
  const [r, g, b] = parseHex(hex);
  return `${r}, ${g}, ${b}`;
}

/** Get a contrasting foreground color (black or white) based on the background hex color's luminance. */
export function getContrastYIQ(hex: string): string {
  const [r, g, b] = parseHex(hex);
  const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
  return (yiq >= 128) ? '#000000' : '#ffffff';
}

/** Mix a hex colour toward white by `amount` (0–1) — used for hover shades. */
export function lighten(hex: string, amount: number): string {
  const [r, g, b] = parseHex(hex);
  const mix = (c: number) => c + (255 - c) * amount;
  return `#${toHex(mix(r))}${toHex(mix(g))}${toHex(mix(b))}`;
}

/** Mix a hex colour toward black by `amount` (0–1) — used for hover shades in light mode. */
export function darken(hex: string, amount: number): string {
  const [r, g, b] = parseHex(hex);
  const mix = (c: number) => c * (1 - amount);
  return `#${toHex(mix(r))}${toHex(mix(g))}${toHex(mix(b))}`;
}

/** Dropdown panel: all borders, stronger blur */
export function glassDropdown(isDark: boolean): React.CSSProperties {
  return {
    background: isDark ? 'rgba(10,10,10,0.88)' : 'rgba(255,255,255,0.92)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: `1px solid ${borderSubtle(isDark)}`,
    borderRadius: '16px',
    boxShadow: isDark
      ? '0 20px 60px rgba(0,0,0,0.55)'
      : '0 20px 60px rgba(0,0,0,0.12)',
  };
}
