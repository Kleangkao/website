export interface FontOption {
  id: string;
  label: string;
  googleFamily: string;
  cssFamily: string;
}

export const GOOGLE_FONTS: FontOption[] = [
  {
    id: 'noto',
    label: 'Noto Sans Thai',
    googleFamily: 'Noto+Sans+Thai:wght@500;700',
    cssFamily: '"Noto Sans Thai", sans-serif',
  },
  {
    id: 'kanit',
    label: 'Kanit (ทันสมัย)',
    googleFamily: 'Kanit:wght@500;700',
    cssFamily: '"Kanit", sans-serif',
  },
  {
    id: 'prompt',
    label: 'Prompt (คลีน)',
    googleFamily: 'Prompt:wght@500;700',
    cssFamily: '"Prompt", sans-serif',
  },
  {
    id: 'mitr',
    label: 'Mitr (น่ารัก)',
    googleFamily: 'Mitr:wght@500;600',
    cssFamily: '"Mitr", sans-serif',
  },
  {
    id: 'ibm',
    label: 'IBM Plex Thai',
    googleFamily: 'IBM+Plex+Sans+Thai:wght@500;700',
    cssFamily: '"IBM Plex Sans Thai", sans-serif',
  },
  {
    id: 'mono',
    label: 'JetBrains Mono',
    googleFamily: 'JetBrains+Mono:wght@500;700',
    cssFamily: '"JetBrains Mono", monospace',
  },
];

const loadedFonts = new Set<string>(['Noto+Sans+Thai:wght@500;700', 'JetBrains+Mono:wght@500;700']);

export function loadGoogleFont(googleFamily: string) {
  if (typeof document === 'undefined' || !googleFamily.trim()) return;
  const clean = googleFamily.trim().replace(/\s+/g, '+');
  if (loadedFonts.has(clean)) return;
  loadedFonts.add(clean);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${clean}&display=swap`;
  document.head.appendChild(link);
}

export function hexToRgbString(hex: string): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return 'rgb(141, 201, 246)';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgb(${r}, ${g}, ${b})`;
}
