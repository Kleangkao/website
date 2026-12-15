// Continuous 24-hour atmospheric sky interpolation engine tailored to Thailand's light:
// - Early Morning (05:30–08:30): Cool crisp morning blue
// - Midday Sun (10:00–15:30): Bright sunlit warm orange / amber-gold
// - Night (19:00–04:30): Deep midnight navy blue

export interface SkyPalette {
  hour: number;
  labelTh: string;
  labelEn: string;
  skyTop: [number, number, number];
  skyMid: [number, number, number];
  skyLow: [number, number, number];
  skyHorizon: [number, number, number];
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
  cloudFill: [number, number, number];
  cloudShade: [number, number, number];
  dotColor: [number, number, number];
  dotOpacity: number;
  sunOpacity: number;
  moonOpacity: number;
  starOpacity: number;
}

const KEYFRAMES: Keyframe[] = [
  // 00:00 — Deep Midnight Navy
  {
    hour: 0,
    skyTop: [7, 20, 48],
    skyMid: [11, 36, 82],
    skyLow: [18, 56, 114],
    skyHorizon: [26, 74, 140],
    cloudFill: [145, 185, 232],
    cloudShade: [45, 82, 138],
    dotColor: [176, 209, 242],
    dotOpacity: 0.085,
    sunOpacity: 0,
    moonOpacity: 1,
    starOpacity: 1,
  },
  // 04:30 — Pre-dawn Deep Blue
  {
    hour: 4.5,
    skyTop: [12, 34, 78],
    skyMid: [22, 62, 122],
    skyLow: [46, 98, 162],
    skyHorizon: [88, 144, 204],
    cloudFill: [182, 214, 245],
    cloudShade: [96, 138, 192],
    dotColor: [176, 209, 242],
    dotOpacity: 0.085,
    sunOpacity: 0,
    moonOpacity: 0.65,
    starOpacity: 0.7,
  },
  // 06:30 — Early Morning Cool Blue (เช้ามืด/เช้าสีฟ้าสดใส)
  {
    hour: 6.5,
    skyTop: [56, 122, 204],
    skyMid: [112, 174, 234],
    skyLow: [172, 214, 248],
    skyHorizon: [218, 236, 252],
    cloudFill: [255, 255, 255],
    cloudShade: [189, 215, 240],
    dotColor: [11, 40, 88],
    dotOpacity: 0.065,
    sunOpacity: 0.55,
    moonOpacity: 0,
    starOpacity: 0.1,
  },
  // 08:30 — Transition into Warm Sunlight
  {
    hour: 8.5,
    skyTop: [108, 168, 224],
    skyMid: [182, 214, 238],
    skyLow: [244, 224, 192],
    skyHorizon: [254, 234, 198],
    cloudFill: [255, 252, 245],
    cloudShade: [236, 208, 178],
    dotColor: [120, 62, 18],
    dotOpacity: 0.06,
    sunOpacity: 0.88,
    moonOpacity: 0,
    starOpacity: 0,
  },
  // 11:30 — Thailand Midday Blazing Warm Orange Sun (10:00–14:00 แดดจ้าโทนส้ม)
  {
    hour: 11.5,
    skyTop: [228, 118, 38],
    skyMid: [246, 158, 72],
    skyLow: [254, 202, 128],
    skyHorizon: [255, 236, 196],
    cloudFill: [255, 248, 236],
    cloudShade: [244, 184, 122],
    dotColor: [124, 48, 10],
    dotOpacity: 0.075,
    sunOpacity: 1,
    moonOpacity: 0,
    starOpacity: 0,
  },
  // 15:00 — Warm Afternoon Golden Orange
  {
    hour: 15,
    skyTop: [216, 108, 42],
    skyMid: [240, 148, 78],
    skyLow: [252, 194, 134],
    skyHorizon: [255, 228, 186],
    cloudFill: [255, 244, 230],
    cloudShade: [238, 172, 118],
    dotColor: [120, 46, 12],
    dotOpacity: 0.075,
    sunOpacity: 0.95,
    moonOpacity: 0,
    starOpacity: 0,
  },
  // 18:00 — Dusk Transition
  {
    hour: 18,
    skyTop: [38, 62, 116],
    skyMid: [96, 86, 138],
    skyLow: [204, 122, 92],
    skyHorizon: [242, 168, 116],
    cloudFill: [248, 210, 184],
    cloudShade: [148, 102, 126],
    dotColor: [210, 224, 248],
    dotOpacity: 0.08,
    sunOpacity: 0.3,
    moonOpacity: 0.35,
    starOpacity: 0.45,
  },
  // 20:00 — Deep Night Navy
  {
    hour: 20,
    skyTop: [8, 24, 56],
    skyMid: [12, 42, 92],
    skyLow: [20, 62, 124],
    skyHorizon: [28, 80, 148],
    cloudFill: [145, 185, 232],
    cloudShade: [45, 82, 138],
    dotColor: [176, 209, 242],
    dotOpacity: 0.085,
    sunOpacity: 0,
    moonOpacity: 0.95,
    starOpacity: 0.95,
  },
  // 24:00 — Wrap back to 00:00
  {
    hour: 24,
    skyTop: [7, 20, 48],
    skyMid: [11, 36, 82],
    skyLow: [18, 56, 114],
    skyHorizon: [26, 74, 140],
    cloudFill: [145, 185, 232],
    cloudShade: [45, 82, 138],
    dotColor: [176, 209, 242],
    dotOpacity: 0.085,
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
  // Smoothstep for silky transitions
  const s = t * t * (3 - 2 * t);

  const skyTop = lerpRgb(k1.skyTop, k2.skyTop, s);
  const skyMid = lerpRgb(k1.skyMid, k2.skyMid, s);
  const skyLow = lerpRgb(k1.skyLow, k2.skyLow, s);
  const skyHorizon = lerpRgb(k1.skyHorizon, k2.skyHorizon, s);

  // Determine luminance of mid-sky for crisp text contrast
  const lum = (0.299 * skyMid[0] + 0.587 * skyMid[1] + 0.114 * skyMid[2]) / 255;
  const isDarkText = lum > 0.56;

  let labelTh = 'กลางคืน';
  let labelEn = 'Midnight';
  if (hour >= 5 && hour < 9.2) {
    labelTh = 'เช้ามืด · ฟ้าสาง';
    labelEn = 'Morning Blue';
  } else if (hour >= 9.2 && hour < 17) {
    labelTh = 'กลางวัน · แดดจ้า';
    labelEn = 'Midday Sun';
  } else if (hour >= 17 && hour < 19.2) {
    labelTh = 'พลบค่ำ';
    labelEn = 'Dusk';
  }

  return {
    hour,
    labelTh,
    labelEn,
    skyTop,
    skyMid,
    skyLow,
    skyHorizon,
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
