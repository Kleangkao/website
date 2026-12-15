// Continuous 24-hour atmospheric sky interpolation engine with 2-color harmony per phase:
// 1. Morning (06:00–09:00): Finagotchi exact crisp sky-blue palette (#123d77 -> #2668b8 -> #91bee9 -> #d8e9f8)
// 2. Midday Thailand (10:00–15:30): Vibrant Sunlit Orange + Golden Yellow (#e5641a -> #f59b2a -> #fddc5c -> #fff3ba)
// 3. Night (19:30–04:30): Deep Midnight Navy + Luminous Cobalt Blue (#071430 -> #0b2858 -> #16448c -> #245eb0)

export interface SkyPalette {
  hour: number;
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
    skyTop: [18, 61, 119],      // #123d77
    skyMid: [38, 104, 184],     // #2668b8
    skyLow: [145, 190, 233],    // #91bee9
    skyHorizon: [216, 233, 248],// #d8e9f8
    auraColor: [145, 208, 255],
    auraOpacity: 0.55,
    cloudFill: [255, 255, 255],
    cloudShade: [189, 215, 240],// #bdd7f0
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
  // 11:30 — Thailand Midday: Vibrant Warm Orange + Golden Yellow (2-color pair!)
  {
    hour: 11.5,
    skyTop: [224, 96, 24],      // Rich Sunlit Orange
    skyMid: [244, 146, 38],     // Warm Amber Orange
    skyLow: [253, 208, 82],     // Bright Golden Yellow
    skyHorizon: [255, 242, 180],// Soft Sunlight Yellow
    auraColor: [255, 244, 168],
    auraOpacity: 0.62,
    cloudFill: [255, 252, 240],
    cloudShade: [242, 174, 96],
    dotColor: [122, 38, 6],     // Crisp dark burnt-orange dots -> super visible on orange/yellow!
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
  // 18:00 — Dusk Twilight (Navy + Warm Sunset Coral)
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

  // Use top/mid sky luminance so Hero headline is always high-contrast & crisp
  const lum = (0.299 * skyTop[0] + 0.587 * skyTop[1] + 0.114 * skyTop[2]) / 255;
  const isDarkText = lum > 0.62;

  let labelTh = 'กลางคืน · น้ำเงินเข้ม';
  let labelEn = 'Midnight Blue';
  if (hour >= 5 && hour < 9.2) {
    labelTh = 'เช้ามืด · ฟ้าสาง';
    labelEn = 'Morning Blue';
  } else if (hour >= 9.2 && hour < 17) {
    labelTh = 'กลางวัน · ส้มแดดจ้า';
    labelEn = 'Sunlit Amber';
  } else if (hour >= 17 && hour < 19.2) {
    labelTh = 'พลบค่ำ · ทไวไลท์';
    labelEn = 'Twilight';
  }

  return {
    hour,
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
  };
}
