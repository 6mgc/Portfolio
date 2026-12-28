import { useEffect, useState } from 'react';
import DotGrid from './react-bits/DotGrid/DotGrid';

/*
 * The homepage hero's dot grid: a quiet layout grid behind the headline that bends away from the
 * cursor and lights up in the accent orange, echoing the site's orange-dot cursor.
 * Follows the light/dark switch (Nav.astro sets <html data-mode>). Purely decorative.
 */

const COLORS = {
  light: { base: '#d4d4d4', active: '#f26b1d' },
  dark: { base: '#454545', active: '#f26b1d' },
} as const;

type Mode = keyof typeof COLORS;

const readMode = (): Mode => (document.documentElement.dataset.mode === 'dark' ? 'dark' : 'light');

export default function HeroGrid() {
  const [mode, setMode] = useState<Mode>('light');

  useEffect(() => {
    setMode(readMode());
    const observer = new MutationObserver(() => setMode(readMode()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] });
    return () => observer.disconnect();
  }, []);

  return (
    <DotGrid
      dotSize={3}
      gap={22}
      baseColor={COLORS[mode].base}
      activeColor={COLORS[mode].active}
      proximity={130}
      glow={0.4}
      fade={0.55}
    />
  );
}
