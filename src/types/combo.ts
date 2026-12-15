import type { SfxType } from '../utils/sfx';

export type Category = 'subtitle' | 'insert';
export type EntranceId = 'popup' | 'popin' | 'slideUp' | 'slideDown' | 'slideLeft' | 'fadeIn';
export type FeelId = 'bounce' | 'smooth' | 'snap';
export type IdleId = 'none' | 'float' | 'slowScale' | 'wiggle';
export type InsertFrame = 'glass' | 'polaroid' | 'floating';
export type LangMode = 'th' | 'en';

export interface ComboMotionConfig {
  category: Category;
  entrance: EntranceId;
  withFade: boolean;
  feel: FeelId;
  idle: IdleId;
  sfx: SfxType;
}

export interface MotionAddon {
  id: EntranceId | FeelId | IdleId;
  group: 'entrance' | 'feel' | 'idle';
  categories: readonly Category[];
  nameTh: string;
  nameEn: string;
  keywords: string;
}

export const MOTION_ADDONS: readonly MotionAddon[] = [
  // Entrance
  { id: 'popup', group: 'entrance', categories: ['subtitle', 'insert'], nameTh: 'ป๊อปอัพ', nameEn: 'Pop-up', keywords: 'pop up popup scale เด้ง โผล่ ขยาย' },
  { id: 'popin', group: 'entrance', categories: ['subtitle'], nameTh: 'ป๊อปอิน', nameEn: 'Pop-in', keywords: 'pop in zoom เข้า กระชับ' },
  { id: 'slideUp', group: 'entrance', categories: ['subtitle', 'insert'], nameTh: 'สไลด์ขึ้น', nameEn: 'Slide Up', keywords: 'slide up bottom เลื่อนขึ้น ล่าง บน' },
  { id: 'slideDown', group: 'entrance', categories: ['subtitle'], nameTh: 'สไลด์ลง', nameEn: 'Slide Down', keywords: 'slide down top เลื่อนลง บน ล่าง' },
  { id: 'slideLeft', group: 'entrance', categories: ['insert'], nameTh: 'สไลด์ข้าง', nameEn: 'Slide Side', keywords: 'slide side left เลื่อนข้าง' },
  { id: 'fadeIn', group: 'entrance', categories: ['subtitle', 'insert'], nameTh: 'เฟดเข้า', nameEn: 'Fade In', keywords: 'fade in opacity เฟด ค่อยๆ' },

  // Feel
  { id: 'bounce', group: 'feel', categories: ['subtitle', 'insert'], nameTh: 'เด้งดึ๋ง', nameEn: 'Spring Bounce', keywords: 'bounce spring เด้ง น่ารัก' },
  { id: 'smooth', group: 'feel', categories: ['subtitle', 'insert'], nameTh: 'นุ่มนวล', nameEn: 'Smooth Ease', keywords: 'smooth ease out นุ่ม ลื่น' },
  { id: 'snap', group: 'feel', categories: ['subtitle', 'insert'], nameTh: 'ฉับไว', nameEn: 'Fast Snap', keywords: 'snap fast quick เร็ว ตัดต่อ' },

  // Idle
  { id: 'none', group: 'idle', categories: ['subtitle', 'insert'], nameTh: 'นิ่งหลังเข้า', nameEn: 'Static Hold', keywords: 'none static นิ่ง' },
  { id: 'float', group: 'idle', categories: ['subtitle', 'insert'], nameTh: 'ลอยเบา ๆ', nameEn: 'Gentle Float', keywords: 'float hover ลอย ขยับ' },
  { id: 'slowScale', group: 'idle', categories: ['insert'], nameTh: 'ซูมเข้าช้า ๆ', nameEn: 'Slow Scale-up', keywords: 'scale zoom ken burns ช้า ซูม' },
  { id: 'wiggle', group: 'idle', categories: ['subtitle', 'insert'], nameTh: 'ขยับเอียง', nameEn: 'Micro Wiggle', keywords: 'wiggle tilt เอียง ขยับ' },
];

export interface WheelPresetItem {
  id: string;
  badge: string;
  title: string;
  metric: string;
  theme: 'white' | 'dark' | 'accent';
  combo: ComboMotionConfig;
}

export const WHEEL_PRESETS: readonly WheelPresetItem[] = [
  {
    id: 'c1',
    badge: 'SUBTITLE',
    title: 'ป๊อปอัพ + เด้งดึ๋ง',
    metric: '0.65s',
    theme: 'white',
    combo: { category: 'subtitle', entrance: 'popup', withFade: true, feel: 'bounce', idle: 'none', sfx: 'pop' },
  },
  {
    id: 'c2',
    badge: 'INSERT',
    title: 'สไลด์ขึ้น + ลอยเบา ๆ',
    metric: '60 FPS',
    theme: 'dark',
    combo: { category: 'insert', entrance: 'slideUp', withFade: true, feel: 'bounce', idle: 'float', sfx: 'whoosh' },
  },
  {
    id: 'c3',
    badge: 'SFX SYNC',
    title: 'เฟดเข้า + เสียงคลิก',
    metric: '4 SFX',
    theme: 'accent',
    combo: { category: 'subtitle', entrance: 'fadeIn', withFade: true, feel: 'smooth', idle: 'none', sfx: 'click' },
  },
  {
    id: 'c4',
    badge: 'INSERT',
    title: 'ซูมเข้าช้า ๆ',
    metric: '1.07x',
    theme: 'white',
    combo: { category: 'insert', entrance: 'fadeIn', withFade: true, feel: 'smooth', idle: 'slowScale', sfx: 'click' },
  },
  {
    id: 'c5',
    badge: 'SUBTITLE',
    title: 'ป๊อปอิน + ฉับไว',
    metric: '0.25s',
    theme: 'dark',
    combo: { category: 'subtitle', entrance: 'popin', withFade: true, feel: 'snap', idle: 'none', sfx: 'pop' },
  },
  {
    id: 'c6',
    badge: 'COMBO',
    title: 'สไลด์ข้าง + วิ้ง',
    metric: '3-in-1',
    theme: 'accent',
    combo: { category: 'insert', entrance: 'slideLeft', withFade: true, feel: 'snap', idle: 'wiggle', sfx: 'spark' },
  },
  {
    id: 'c7',
    badge: 'SUBTITLE',
    title: 'สไลด์ขึ้น + ขยับเอียง',
    metric: 'LOOP 3',
    theme: 'white',
    combo: { category: 'subtitle', entrance: 'slideUp', withFade: true, feel: 'bounce', idle: 'wiggle', sfx: 'pop' },
  },
  {
    id: 'c8',
    badge: 'INSERT',
    title: 'ป๊อปอัพ + ลอยเบา ๆ',
    metric: 'SPRING',
    theme: 'dark',
    combo: { category: 'insert', entrance: 'popup', withFade: true, feel: 'bounce', idle: 'float', sfx: 'pop' },
  },
  {
    id: 'c9',
    badge: 'SUBTITLE',
    title: 'สไลด์ลง + นุ่มนวล',
    metric: 'EASE',
    theme: 'white',
    combo: { category: 'subtitle', entrance: 'slideDown', withFade: true, feel: 'smooth', idle: 'float', sfx: 'whoosh' },
  },
  {
    id: 'c10',
    badge: 'SFX SYNC',
    title: 'สไลด์ขึ้น + เสียงวูบ',
    metric: 'SYNC',
    theme: 'accent',
    combo: { category: 'insert', entrance: 'slideUp', withFade: true, feel: 'snap', idle: 'none', sfx: 'whoosh' },
  },
];

// Runtime type guards (zero unsafe `as` casts on external URL params)
const ENTRANCE_SET = new Set<string>(['popup', 'popin', 'slideUp', 'slideDown', 'slideLeft', 'fadeIn']);
const FEEL_SET = new Set<string>(['bounce', 'smooth', 'snap']);
const IDLE_SET = new Set<string>(['none', 'float', 'slowScale', 'wiggle']);
const SFX_SET = new Set<string>(['none', 'pop', 'click', 'whoosh', 'spark']);
const FRAME_SET = new Set<string>(['glass', 'polaroid', 'floating']);

export function isCategory(v: string | null): v is Category {
  return v === 'subtitle' || v === 'insert';
}
export function isEntranceId(v: string | null): v is EntranceId {
  return v !== null && ENTRANCE_SET.has(v);
}
export function isFeelId(v: string | null): v is FeelId {
  return v !== null && FEEL_SET.has(v);
}
export function isIdleId(v: string | null): v is IdleId {
  return v !== null && IDLE_SET.has(v);
}
export function isSfxType(v: string | null): v is SfxType {
  return v !== null && SFX_SET.has(v);
}
export function isInsertFrame(v: string | null): v is InsertFrame {
  return v !== null && FRAME_SET.has(v);
}
