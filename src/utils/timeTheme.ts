// Continuous 24-hour atmospheric sky interpolation engine with 4-Color Adaptive CI:
// - Morning (06:00–09:00): Finagotchi Sky Blue + Ice Blue (#8DC9F6) & Deep Navy (#0B2858)
// - Midday (10:00–15:30): Sunlit Orange + Golden Yellow + High-Contrast Deep Navy (#0B2858) & Crisp Cream (#FFFDF5)
// - Night (19:30–04:30): Deep Midnight Navy + Luminous Ice Blue (#8DC9F6)

export interface AdaptiveAccent {
  ctaBg: string;
  ctaText: string;
  ctaBadgeBg: string;
  ctaBadgeText: string;
  dotAccent: string;
  cardAccentBg: string;
  cardAccentText: string;
}

export type AdaptiveCiMode = 'cool' | 'warm';
export type SkyPeriod = 'morning' | 'amber' | 'twilight' | 'midnight';

export interface AdaptiveSurface {
  /** Primary button (Hero Presets, section primary links) */
  priBg: string;
  priText: string;
  priBorder: string;
  priShadow: string;
  /** Secondary button (Hero Mixing Pot, secondary links) */
  secBg: string;
  secText: string;
  secBorder: string;
  /** Nav active underline & dot accent */
  navUnderline: string;
  /** Scrolled floating header glass */
  headerScrolledBg: string;
  headerScrolledBorder: string;
  /** Stage & Timeline rim / shadow / backlight */
  stageRim: string;
  stageShadow: string;
  stageBacklight: string;
  timelineBg: string;
  /** Panel CSS class (atmo-panel-*) */
  panelClass: string;
  /** Panel text ink & subtle ink */
  panelTitle: string;
  panelMuted: string;
  /** Stage chip / active badge inside panels */
  subCardBg: string;
  subCardBorder: string;
  chipActiveBg: string;
  chipActiveText: string;
  chipIdleBg: string;
  chipIdleText: string;
  /** Text drop shadow over sky */
  skyHeadingShadow: string;
  skyBodyShadow: string;
  /** Footer tint matching sky mood */
  footerBg: string;
  footerText: string;
}

export interface SkyPalette {
  hour: number;
  ciMode: AdaptiveCiMode;
  skyPeriod: SkyPeriod;
  labelTh: string;
  labelEn: string;
  skyTop: [number, number, number];
  skyMid: [number, number, number];
  skyLow: [number, number, number];
  skyHorizon: [number, number, number];
  auraColor: [number, number, number];
  auraOpacity: number;
  cloudFill: [number, number, number];
  cloudShade: [number, number, number];
  dotColor: [number, number, number];
  dotOpacity: number;
  sunOpacity: number;
  moonOpacity: number;
  starOpacity: number;
  isDarkText: boolean;
  accent: AdaptiveAccent;
  surface: AdaptiveSurface;
}

interface Keyframe {
  hour: number;
  skyTop: [number, number, number];
  skyMid: [number, number, number];
  skyLow: [number, number, number];
  skyHorizon: [number, number, number];
  auraColor: [number, number, number];
  auraOpacity: number;
  cloudFill: [number, number, number];
  cloudShade: [number, number, number];
  dotColor: [number, number, number];
  dotOpacity: number;
  sunOpacity: number;
  moonOpacity: number;
  starOpacity: number;
}

const KEYFRAMES: Keyframe[] = [
  // 00:00 — Deep Midnight Navy + Electric Cobalt Aura
  {
    hour: 0,
    skyTop: [7, 20, 48],
    skyMid: [11, 40, 88],
    skyLow: [20, 66, 134],
    skyHorizon: [34, 92, 168],
    auraColor: [74, 152, 245],
    auraOpacity: 0.42,
    cloudFill: [158, 198, 242],
    cloudShade: [46, 88, 148],
    dotColor: [188, 220, 255],
    dotOpacity: 0.14,
    sunOpacity: 0,
    moonOpacity: 1,
    starOpacity: 1,
  },
  // 04:30 — Pre-dawn Deep Blue
  {
    hour: 4.5,
    skyTop: [11, 40, 88],
    skyMid: [22, 68, 136],
    skyLow: [52, 114, 188],
    skyHorizon: [118, 172, 228],
    auraColor: [122, 188, 255],
    auraOpacity: 0.46,
    cloudFill: [206, 228, 250],
    cloudShade: [108, 152, 206],
    dotColor: [200, 226, 255],
    dotOpacity: 0.14,
    sunOpacity: 0,
    moonOpacity: 0.6,
    starOpacity: 0.65,
  },
  // 06:30 — Morning Blue (Exact Finagotchi Blue Palette)
  {
    hour: 6.5,
    skyTop: [18, 61, 119],
    skyMid: [38, 104, 184],
    skyLow: [145, 190, 233],
    skyHorizon: [216, 233, 248],
    auraColor: [145, 208, 255],
    auraOpacity: 0.55,
    cloudFill: [255, 255, 255],
    cloudShade: [189, 215, 240],
    dotColor: [255, 255, 255],
    dotOpacity: 0.15,
    sunOpacity: 0.5,
    moonOpacity: 0,
    starOpacity: 0.08,
  },
  // 08:30 — Morning to Sunlit Transition
  {
    hour: 8.5,
    skyTop: [46, 128, 206],
    skyMid: [112, 178, 232],
    skyLow: [224, 216, 194],
    skyHorizon: [254, 236, 190],
    auraColor: [255, 224, 130],
    auraOpacity: 0.52,
    cloudFill: [255, 253, 246],
    cloudShade: [222, 208, 186],
    dotColor: [255, 255, 255],
    dotOpacity: 0.16,
    sunOpacity: 0.85,
    moonOpacity: 0,
    starOpacity: 0,
  },
  // 11:30 — Thailand Midday: Sunlit Orange + Golden Yellow
  {
    hour: 11.5,
    skyTop: [224, 96, 24],
    skyMid: [244, 146, 38],
    skyLow: [253, 208, 82],
    skyHorizon: [255, 242, 180],
    auraColor: [255, 244, 168],
    auraOpacity: 0.62,
    cloudFill: [255, 252, 240],
    cloudShade: [242, 174, 96],
    dotColor: [122, 38, 6],
    dotOpacity: 0.14,
    sunOpacity: 1,
    moonOpacity: 0,
    starOpacity: 0,
  },
  // 15:00 — Afternoon Golden Orange & Yellow
  {
    hour: 15,
    skyTop: [212, 88, 28],
    skyMid: [238, 138, 46],
    skyLow: [252, 196, 92],
    skyHorizon: [255, 234, 174],
    auraColor: [255, 226, 138],
    auraOpacity: 0.56,
    cloudFill: [255, 248, 234],
    cloudShade: [234, 162, 96],
    dotColor: [114, 34, 8],
    dotOpacity: 0.14,
    sunOpacity: 0.95,
    moonOpacity: 0,
    starOpacity: 0,
  },
  // 18:00 — Dusk Twilight
  {
    hour: 18,
    skyTop: [22, 46, 98],
    skyMid: [76, 78, 138],
    skyLow: [198, 112, 88],
    skyHorizon: [244, 172, 110],
    auraColor: [255, 162, 108],
    auraOpacity: 0.45,
    cloudFill: [250, 214, 190],
    cloudShade: [132, 92, 126],
    dotColor: [235, 242, 255],
    dotOpacity: 0.13,
    sunOpacity: 0.25,
    moonOpacity: 0.35,
    starOpacity: 0.45,
  },
  // 20:00 — Deep Night Navy + Luminous Blue
  {
    hour: 20,
    skyTop: [7, 22, 52],
    skyMid: [11, 40, 88],
    skyLow: [22, 68, 136],
    skyHorizon: [36, 96, 172],
    auraColor: [78, 158, 248],
    auraOpacity: 0.45,
    cloudFill: [158, 198, 242],
    cloudShade: [46, 88, 148],
    dotColor: [188, 220, 255],
    dotOpacity: 0.14,
    sunOpacity: 0,
    moonOpacity: 0.95,
    starOpacity: 0.95,
  },
  // 24:00 — Wrap back
  {
    hour: 24,
    skyTop: [7, 20, 48],
    skyMid: [11, 40, 88],
    skyLow: [20, 66, 134],
    skyHorizon: [34, 92, 168],
    auraColor: [74, 152, 245],
    auraOpacity: 0.42,
    cloudFill: [158, 198, 242],
    cloudShade: [46, 88, 148],
    dotColor: [188, 220, 255],
    dotOpacity: 0.14,
    sunOpacity: 0,
    moonOpacity: 1,
    starOpacity: 1,
  },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRgb(
  c1: [number, number, number],
  c2: [number, number, number],
  t: number
): [number, number, number] {
  return [
    Math.round(lerp(c1[0], c2[0], t)),
    Math.round(lerp(c1[1], c2[1], t)),
    Math.round(lerp(c1[2], c2[2], t)),
  ];
}

export function rgbStr(c: [number, number, number], alpha = 1): string {
  return alpha === 1 ? `rgb(${c[0]}, ${c[1]}, ${c[2]})` : `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${alpha})`;
}

export function getLocalDecimalHour(date: Date = new Date()): number {
  return date.getHours() + date.getMinutes() / 60;
}

export function formatHourToClock(decimalHour: number): string {
  const normalized = ((decimalHour % 24) + 24) % 24;
  const h = Math.floor(normalized);
  const m = Math.round((normalized - h) * 60) % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function getSkyPaletteAtHour(rawHour: number): SkyPalette {
  const hour = ((rawHour % 24) + 24) % 24;
  let k1 = KEYFRAMES[0];
  let k2 = KEYFRAMES[KEYFRAMES.length - 1];

  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    if (hour >= KEYFRAMES[i].hour && hour <= KEYFRAMES[i + 1].hour) {
      k1 = KEYFRAMES[i];
      k2 = KEYFRAMES[i + 1];
      break;
    }
  }

  const span = Math.max(0.001, k2.hour - k1.hour);
  const t = (hour - k1.hour) / span;
  const s = t * t * (3 - 2 * t);

  const skyTop = lerpRgb(k1.skyTop, k2.skyTop, s);
  const skyMid = lerpRgb(k1.skyMid, k2.skyMid, s);
  const skyLow = lerpRgb(k1.skyLow, k2.skyLow, s);
  const skyHorizon = lerpRgb(k1.skyHorizon, k2.skyHorizon, s);

  const lum = (0.299 * skyTop[0] + 0.587 * skyTop[1] + 0.114 * skyTop[2]) / 255;
  const isDarkText = lum > 0.62;

  const isMiddayWarm = hour >= 9.2 && hour < 17;

  let skyPeriod: SkyPeriod = 'midnight';
  let labelTh = 'กลางคืน · น้ำเงินเข้ม';
  let labelEn = 'Midnight Blue';
  if (hour >= 5 && hour < 9.2) {
    skyPeriod = 'morning';
    labelTh = 'เช้ามืด · ฟ้าสาง';
    labelEn = 'Morning Blue';
  } else if (isMiddayWarm) {
    skyPeriod = 'amber';
    labelTh = 'กลางวัน · ส้มแดดจ้า';
    labelEn = 'Sunlit Amber';
  } else if (hour >= 17 && hour < 19.2) {
    skyPeriod = 'twilight';
    labelTh = 'พลบค่ำ · ทไวไลท์';
    labelEn = 'Twilight';
  }

  // 4-Period Adaptive CI:
  // - Morning (05:00–09:15): Airy Sky Blue (#8DC9F6) + Deep Navy (#0B2858)
  // - Sunlit Amber (09:15–17:00): Option B Warm Tonal Symmetry (#FFF3C4 Cream-Gold + #3D1805 Espresso + Warm Glass)
  // - Twilight (17:00–19:15): Soft Peach-Gold (#FFE4B5) + Dusk Plum Glass
  // - Midnight (19:15–05:00): Luminous Ice Blue (#8DC9F6) + Lunar Rim & Backlight
  const accent: AdaptiveAccent =
    skyPeriod === 'amber'
      ? {
          ctaBg: '#fff3c4',
          ctaText: '#3d1805',
          ctaBadgeBg: '#3d1805',
          ctaBadgeText: '#fff3c4',
          dotAccent: '#fff3c4',
          cardAccentBg: 'linear-gradient(135deg, #3d1805 0%, #6b2b0d 100%)',
          cardAccentText: '#fffdf5',
        }
      : skyPeriod === 'twilight'
        ? {
            ctaBg: '#ffe6bd',
            ctaText: '#261433',
            ctaBadgeBg: '#261433',
            ctaBadgeText: '#ffe6bd',
            dotAccent: '#ffd1a3',
            cardAccentBg: 'linear-gradient(135deg, #3a2d6e 0%, #7d4558 100%)',
            cardAccentText: '#fff8f0',
          }
        : {
            ctaBg: '#8dc9f6',
            ctaText: '#0b2858',
            ctaBadgeBg: '#0b2858',
            ctaBadgeText: '#8dc9f6',
            dotAccent: '#8dc9f6',
            cardAccentBg: 'linear-gradient(135deg, #2b8cff 0%, #1455b8 100%)',
            cardAccentText: '#ffffff',
          };

  const surface: AdaptiveSurface =
    skyPeriod === 'amber'
      ? {
          priBg: '#fff3c4',
          priText: '#3d1805',
          priBorder: 'rgba(255, 252, 236, 0.92)',
          priShadow: '0 14px 32px -10px rgba(105, 34, 4, 0.36)',
          secBg: 'rgba(74, 24, 5, 0.36)',
          secText: '#fffdf5',
          secBorder: 'rgba(255, 243, 196, 0.44)',
          navUnderline: '#fff3c4',
          headerScrolledBg: 'rgba(54, 19, 5, 0.88)',
          headerScrolledBorder: 'rgba(255, 243, 196, 0.24)',
          stageRim: 'rgba(255, 243, 196, 0.48)',
          stageShadow: 'rgba(110, 38, 8, 0.42)',
          stageBacklight: 'rgba(255, 226, 132, 0.14)',
          timelineBg: 'rgba(26, 16, 18, 0.82)',
          panelClass: 'atmo-panel-warm',
          panelTitle: '#3d1805',
          panelMuted: 'rgba(61, 24, 5, 0.62)',
          subCardBg: 'rgba(255, 253, 246, 0.86)',
          subCardBorder: 'rgba(61, 24, 5, 0.12)',
          chipActiveBg: '#3d1805',
          chipActiveText: '#fff3c4',
          chipIdleBg: 'rgba(61, 24, 5, 0.08)',
          chipIdleText: 'rgba(61, 24, 5, 0.82)',
          skyHeadingShadow: '0 2px 10px rgba(96, 30, 4, 0.42), 0 6px 28px rgba(96, 30, 4, 0.34)',
          skyBodyShadow: '0 1px 8px rgba(96, 30, 4, 0.38), 0 2px 18px rgba(96, 30, 4, 0.24)',
          footerBg: '#2b1205',
          footerText: '#f5dfc4',
        }
      : skyPeriod === 'twilight'
        ? {
            priBg: '#ffe6bd',
            priText: '#261433',
            priBorder: 'rgba(255, 236, 206, 0.72)',
            priShadow: '0 14px 32px -10px rgba(24, 12, 42, 0.46)',
            secBg: 'rgba(26, 18, 52, 0.48)',
            secText: '#fff8f0',
            secBorder: 'rgba(255, 212, 174, 0.38)',
            navUnderline: '#ffd1a3',
            headerScrolledBg: 'rgba(22, 24, 62, 0.90)',
            headerScrolledBorder: 'rgba(255, 206, 168, 0.24)',
            stageRim: 'rgba(255, 206, 168, 0.40)',
            stageShadow: 'rgba(18, 12, 38, 0.58)',
            stageBacklight: 'rgba(255, 168, 124, 0.22)',
            timelineBg: 'rgba(18, 20, 48, 0.84)',
            panelClass: 'atmo-panel-twilight',
            panelTitle: '#fff7ef',
            panelMuted: 'rgba(255, 224, 200, 0.72)',
            subCardBg: 'rgba(14, 16, 42, 0.72)',
            subCardBorder: 'rgba(255, 206, 168, 0.20)',
            chipActiveBg: '#ffe6bd',
            chipActiveText: '#261433',
            chipIdleBg: 'rgba(255, 255, 255, 0.08)',
            chipIdleText: 'rgba(255, 240, 228, 0.84)',
            skyHeadingShadow: '0 4px 26px rgba(14, 10, 34, 0.34)',
            skyBodyShadow: '0 1px 14px rgba(14, 10, 34, 0.26)',
            footerBg: '#161736',
            footerText: '#e6d6ea',
          }
        : skyPeriod === 'midnight'
          ? {
              priBg: '#8dc9f6',
              priText: '#0b2858',
              priBorder: 'rgba(206, 234, 255, 0.60)',
              priShadow: '0 14px 32px -10px rgba(2, 10, 30, 0.62)',
              secBg: 'rgba(10, 28, 64, 0.56)',
              secText: '#f6faff',
              secBorder: 'rgba(154, 212, 255, 0.36)',
              navUnderline: '#8dc9f6',
              headerScrolledBg: 'rgba(9, 27, 62, 0.92)',
              headerScrolledBorder: 'rgba(154, 212, 255, 0.28)',
              stageRim: 'rgba(154, 212, 255, 0.44)',
              stageShadow: 'rgba(2, 8, 24, 0.78)',
              stageBacklight: 'rgba(92, 174, 255, 0.28)',
              timelineBg: 'rgba(13, 31, 68, 0.84)',
              panelClass: 'atmo-panel-midnight',
              panelTitle: '#f6faff',
              panelMuted: 'rgba(186, 224, 255, 0.74)',
              subCardBg: 'rgba(7, 20, 46, 0.78)',
              subCardBorder: 'rgba(154, 212, 255, 0.24)',
              chipActiveBg: '#8dc9f6',
              chipActiveText: '#0b2858',
              chipIdleBg: 'rgba(255, 255, 255, 0.08)',
              chipIdleText: 'rgba(232, 244, 255, 0.84)',
              skyHeadingShadow: '0 4px 26px rgba(2, 10, 28, 0.40)',
              skyBodyShadow: '0 1px 14px rgba(2, 10, 28, 0.30)',
              footerBg: '#071634',
              footerText: '#c7dcf2',
            }
          : {
              // Morning Blue (05:00–09:15)
              priBg: '#8dc9f6',
              priText: '#0b2858',
              priBorder: 'rgba(206, 234, 255, 0.55)',
              priShadow: '0 14px 32px -10px rgba(6, 22, 58, 0.42)',
              secBg: 'rgba(9, 26, 58, 0.45)',
              secText: '#ffffff',
              secBorder: 'rgba(255, 255, 255, 0.30)',
              navUnderline: '#8dc9f6',
              headerScrolledBg: 'rgba(11, 40, 88, 0.90)',
              headerScrolledBorder: 'rgba(157, 203, 255, 0.22)',
              stageRim: 'rgba(164, 214, 255, 0.36)',
              stageShadow: 'rgba(5, 18, 48, 0.46)',
              stageBacklight: 'rgba(141, 201, 246, 0.14)',
              timelineBg: 'rgba(8, 20, 44, 0.80)',
              panelClass: 'atmo-panel-cool',
              panelTitle: '#f6faff',
              panelMuted: 'rgba(186, 224, 255, 0.76)',
              subCardBg: 'rgba(7, 23, 52, 0.72)',
              subCardBorder: 'rgba(141, 201, 246, 0.22)',
              chipActiveBg: '#8dc9f6',
              chipActiveText: '#0b2858',
              chipIdleBg: 'rgba(255, 255, 255, 0.08)',
              chipIdleText: 'rgba(255, 255, 255, 0.82)',
              skyHeadingShadow: '0 4px 26px rgba(4, 16, 40, 0.26)',
              skyBodyShadow: '0 1px 14px rgba(4, 16, 40, 0.20)',
              footerBg: '#0b2858',
              footerText: '#c7dcf2',
            };

  return {
    hour,
    ciMode: isMiddayWarm ? 'warm' : 'cool',
    skyPeriod,
    labelTh,
    labelEn,
    skyTop,
    skyMid,
    skyLow,
    skyHorizon,
    auraColor: lerpRgb(k1.auraColor, k2.auraColor, s),
    auraOpacity: lerp(k1.auraOpacity, k2.auraOpacity, s),
    cloudFill: lerpRgb(k1.cloudFill, k2.cloudFill, s),
    cloudShade: lerpRgb(k1.cloudShade, k2.cloudShade, s),
    dotColor: lerpRgb(k1.dotColor, k2.dotColor, s),
    dotOpacity: lerp(k1.dotOpacity, k2.dotOpacity, s),
    sunOpacity: lerp(k1.sunOpacity, k2.sunOpacity, s),
    moonOpacity: lerp(k1.moonOpacity, k2.moonOpacity, s),
    starOpacity: lerp(k1.starOpacity, k2.starOpacity, s),
    isDarkText,
    accent,
    surface,
  };
}
