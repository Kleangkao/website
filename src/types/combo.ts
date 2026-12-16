import type { SfxType } from '../utils/sfx';

export type PageTab = 'home' | 'gallery' | 'studio' | 'roadmap' | 'docs';
export type Category = 'subtitle' | 'insert';
export type EntranceId =
  | 'fadeIn'
  | 'slideUp'
  | 'slideDown'
  | 'slideLeft'
  | 'scaleUp'
  | 'scaleDown'
  | 'rotateIn'
  | 'blurIn';
export type TimingId = 'normal' | 'smooth' | 'spring' | 'snap';
export type IdleId = 'float' | 'slowZoom' | 'tilt' | 'pulse';
export type InsertFrame = 'glass' | 'polaroid' | 'floating';
export type LangMode = 'th' | 'en';

export interface ComboMotionConfig {
  category: Category;
  entrances: EntranceId[]; // Multi-select: 0, 1, 2, or more simultaneously
  timing: TimingId;        // Optional feel, defaults to 'normal'
  idles: IdleId[];         // Multi-select: 0, 1, 2, or more simultaneously
  sfx: SfxType;
}

export interface EntranceDef {
  id: EntranceId;
  nameTh: string;
  nameEn: string;
  descTh: string;
  descEn: string;
  keywords: string;
}

export interface TimingDef {
  id: TimingId;
  nameTh: string;
  nameEn: string;
  descTh: string;
  descEn: string;
}

export interface IdleDef {
  id: IdleId;
  nameTh: string;
  nameEn: string;
  descTh: string;
  descEn: string;
  keywords: string;
}

export const ENTRANCE_EFFECTS: readonly EntranceDef[] = [
  { id: 'fadeIn', nameTh: 'เฟดเข้า', nameEn: 'Fade In', descTh: 'ค่อย ๆ ชัดขึ้นจากโปร่งใส', descEn: 'Gradually reveals from transparent to solid', keywords: 'fade opacity เฟด ชัด' },
  { id: 'slideUp', nameTh: 'สไลด์ขึ้น', nameEn: 'Slide Up', descTh: 'เลื่อนขึ้นมาจากด้านล่าง', descEn: 'Slides smoothly upward from below', keywords: 'slide up ล่าง ขึ้น' },
  { id: 'slideDown', nameTh: 'สไลด์ลง', nameEn: 'Slide Down', descTh: 'เลื่อนลงมาจากด้านบน', descEn: 'Drops smoothly downward from above', keywords: 'slide down บน ลง' },
  { id: 'slideLeft', nameTh: 'สไลด์ข้าง', nameEn: 'Slide Side', descTh: 'เลื่อนเข้ามาจากด้านข้าง', descEn: 'Glides horizontally from the side', keywords: 'slide side left ข้าง' },
  { id: 'scaleUp', nameTh: 'ขยายเข้า', nameEn: 'Scale Up', descTh: 'ขยายจากเล็กมาขนาดจริง', descEn: 'Scales up from small to full size', keywords: 'scale up pop ขยาย เล็ก ใหญ่' },
  { id: 'scaleDown', nameTh: 'ย่อเข้า', nameEn: 'Scale Down', descTh: 'ย่อจากใหญ่ลงมาพอดีกรอบ', descEn: 'Settles down from oversized to frame', keywords: 'scale down ย่อ กระชับ' },
  { id: 'rotateIn', nameTh: 'หมุนเข้า', nameEn: 'Rotate In', descTh: 'เอียงหมุนกลับเข้าองศาตรง', descEn: 'Rotates from a tilted angle to level', keywords: 'rotate spin หมุน เอียง' },
  { id: 'blurIn', nameTh: 'เบลอชัด', nameEn: 'Blur Clear', descTh: 'จากภาพเบลอค่อย ๆ คมชัด', descEn: 'Sharpens progressively from soft blur', keywords: 'blur focus เบลอ ชัด' },
];

export const TIMING_CURVES: readonly TimingDef[] = [
  { id: 'normal', nameTh: 'ปกติ', nameEn: 'Linear', descTh: 'ความเร็วคงที่ ไม่ใส่ความเด้ง', descEn: 'Constant velocity with zero overshoot' },
  { id: 'smooth', nameTh: 'นุ่มนวล', nameEn: 'Ease-Out', descTh: 'เข้าเร็วแล้วค่อย ๆ ชะลอหยุดนิ่ง', descEn: 'Fast entry that decelerates smoothly' },
  { id: 'spring', nameTh: 'เด้งสปริง', nameEn: 'Spring', descTh: 'เลยจุดหมายนิดหน่อยแล้วเด้งกลับ', descEn: 'Playful physics overshoot and settle' },
  { id: 'snap', nameTh: 'ฉับไว', nameEn: 'Fast Snap', descTh: 'จบไวกระชับ เหมาะกับคลิปสั้น', descEn: 'Ultra-crisp curve built for short-form clips' },
];

export const IDLE_EFFECTS: readonly IdleDef[] = [
  { id: 'float', nameTh: 'ลอยขึ้นลง', nameEn: 'Float', descTh: 'ลอยขึ้นลงเบา ๆ ต่อเนื่อง', descEn: 'Gentle continuous vertical hover', keywords: 'float hover ลอย' },
  { id: 'slowZoom', nameTh: 'ซูมช้า ๆ', nameEn: 'Slow Zoom', descTh: 'ค่อย ๆ ขยายเข้าแบบภาพยนตร์', descEn: 'Subtle cinematic Ken Burns push-in', keywords: 'zoom scale ken burns ซูม ช้า' },
  { id: 'tilt', nameTh: 'เอียงเบา ๆ', nameEn: 'Gentle Tilt', descTh: 'โยกเอียงซ้ายขวาเล็กน้อย', descEn: 'Soft left-right pendulum sway', keywords: 'tilt wiggle เอียง โยก' },
  { id: 'pulse', nameTh: 'เต้นจังหวะ', nameEn: 'Soft Pulse', descTh: 'ขยายหดเบา ๆ เป็นจังหวะ', descEn: 'Rhythmic subtle scale heartbeat', keywords: 'pulse beat เต้น จังหวะ' },
];

export const EMPTY_COMBO: ComboMotionConfig = {
  category: 'subtitle',
  entrances: [],
  timing: 'normal',
  idles: [],
  sfx: 'none',
};

export interface WheelPresetItem {
  id: string;
  presetId: string;
  badge: string;
  title: string;
  metric: string;
  theme: 'white' | 'dark' | 'accent';
  combo: ComboMotionConfig;
}

export const WHEEL_PRESETS: readonly WheelPresetItem[] = [
  {
    id: 'c1',
    presetId: 'mp-01',
    badge: 'SUBTITLE',
    title: 'Hormozi Word Pop',
    metric: '120ms',
    theme: 'white',
    combo: { category: 'subtitle', entrances: ['scaleUp', 'fadeIn'], timing: 'spring', idles: [], sfx: 'pop' },
  },
  {
    id: 'c2',
    presetId: 'mp-25',
    badge: 'INSERT',
    title: 'iOS Glass Card Float',
    metric: '60 FPS',
    theme: 'dark',
    combo: { category: 'insert', entrances: ['slideUp', 'fadeIn', 'scaleUp'], timing: 'spring', idles: ['float'], sfx: 'whoosh' },
  },
  {
    id: 'c3',
    presetId: 'mp-13',
    badge: 'SUBTITLE',
    title: 'Blur Focus Reveal',
    metric: 'CLEAN',
    theme: 'accent',
    combo: { category: 'subtitle', entrances: ['blurIn', 'fadeIn'], timing: 'smooth', idles: [], sfx: 'click' },
  },
  {
    id: 'c4',
    presetId: 'mp-28',
    badge: 'INSERT',
    title: 'Ken Burns Slow Push',
    metric: '1.07x',
    theme: 'white',
    combo: { category: 'insert', entrances: ['fadeIn'], timing: 'smooth', idles: ['slowZoom'], sfx: 'click' },
  },
  {
    id: 'c5',
    presetId: 'mp-04',
    badge: 'SUBTITLE',
    title: 'Snap Scale Drop',
    metric: '0.24s',
    theme: 'dark',
    combo: { category: 'subtitle', entrances: ['scaleDown', 'fadeIn'], timing: 'snap', idles: [], sfx: 'pop' },
  },
  {
    id: 'c6',
    presetId: 'mp-47',
    badge: 'INSERT',
    title: 'Whip Pan + Tilt',
    metric: 'WHIP',
    theme: 'accent',
    combo: { category: 'insert', entrances: ['slideLeft', 'rotateIn'], timing: 'snap', idles: ['tilt'], sfx: 'spark' },
  },
  {
    id: 'c7',
    presetId: 'mp-09',
    badge: 'SUBTITLE',
    title: 'Slide Up + Sway',
    metric: 'LOOP',
    theme: 'white',
    combo: { category: 'subtitle', entrances: ['slideUp', 'fadeIn'], timing: 'spring', idles: ['tilt'], sfx: 'pop' },
  },
  {
    id: 'c8',
    presetId: 'mp-33',
    badge: 'INSERT',
    title: 'Float + Slow Zoom',
    metric: 'MULTI',
    theme: 'dark',
    combo: { category: 'insert', entrances: ['scaleUp', 'fadeIn'], timing: 'spring', idles: ['float', 'slowZoom'], sfx: 'pop' },
  },
  {
    id: 'c9',
    presetId: 'mp-18',
    badge: 'SUBTITLE',
    title: 'Slide Down Ease',
    metric: 'EASE',
    theme: 'white',
    combo: { category: 'subtitle', entrances: ['slideDown', 'fadeIn'], timing: 'smooth', idles: [], sfx: 'whoosh' },
  },
  {
    id: 'c10',
    presetId: 'mp-59',
    badge: 'EDITORIAL',
    title: 'Vox Paper Cutout',
    metric: '12 FPS',
    theme: 'accent',
    combo: { category: 'insert', entrances: ['slideUp', 'blurIn', 'fadeIn'], timing: 'smooth', idles: ['float'], sfx: 'whoosh' },
  },
];

// Runtime type guards
const ENTRANCE_SET = new Set<string>(ENTRANCE_EFFECTS.map((e) => e.id));
const TIMING_SET = new Set<string>(TIMING_CURVES.map((t) => t.id));
const IDLE_SET = new Set<string>(IDLE_EFFECTS.map((i) => i.id));
const SFX_SET = new Set<string>(['none', 'pop', 'click', 'whoosh', 'spark']);
const FRAME_SET = new Set<string>(['glass', 'polaroid', 'floating']);

export function isCategory(v: string | null): v is Category {
  return v === 'subtitle' || v === 'insert';
}
export function isEntranceId(v: string): v is EntranceId {
  return ENTRANCE_SET.has(v);
}
export function isTimingId(v: string | null): v is TimingId {
  return v !== null && TIMING_SET.has(v);
}
export function isIdleId(v: string): v is IdleId {
  return IDLE_SET.has(v);
}
export function isSfxType(v: string | null): v is SfxType {
  return v !== null && SFX_SET.has(v);
}
export function isInsertFrame(v: string | null): v is InsertFrame {
  return v !== null && FRAME_SET.has(v);
}
