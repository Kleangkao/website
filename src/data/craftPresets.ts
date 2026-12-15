import type { SfxType } from '../utils/sfx';
import type { ComboMotionConfig, InsertFrame } from '../types/combo';

export type InsertCount = 1 | 2 | 3 | 4;
export type InsertLayout = 'single' | 'split' | 'fan' | 'cascade' | 'bento' | 'scatter';

export interface CraftPreset {
  id: string;
  category: 'subtitle' | 'insert';
  imageCount?: InsertCount;
  insertLayout?: InsertLayout;
  insertFrame?: InsertFrame;
  staggerMs?: number;
  nameTh: string;
  sourceTag: string;
  useCaseTh: string;
  combo: ComboMotionConfig;
}

export const SUBTITLE_PRESETS: readonly CraftPreset[] = [
  {
    id: 'sub-tiktok-pop',
    category: 'subtitle',
    nameTh: 'TikTok Pop เด้งชัด',
    sourceTag: 'Remotion · PopHighlight',
    useCaseTh: 'คลิปสั้น Reels / TikTok ดึงสายตาทันที',
    combo: {
      category: 'subtitle',
      entrances: ['scaleUp', 'fadeIn'],
      timing: 'spring',
      idles: [],
      sfx: 'pop',
    },
  },
  {
    id: 'sub-kinetic-slam',
    category: 'subtitle',
    nameTh: 'Kinetic Slam กระแทกเน้นคำ',
    sourceTag: 'Remotion · KineticSlam',
    useCaseTh: 'เน้นคีย์เวิร์ดสำคัญให้ดูทรงพลัง',
    combo: {
      category: 'subtitle',
      entrances: ['scaleDown', 'fadeIn'],
      timing: 'snap',
      idles: [],
      sfx: 'pop',
    },
  },
  {
    id: 'sub-editorial-blur',
    category: 'subtitle',
    nameTh: 'Editorial เบลอชัดสไตล์สารคดี',
    sourceTag: 'HyperFrames · Cinematic',
    useCaseTh: 'คลิปเล่าเรื่อง พรีเซนต์ ดูแพงสบายตา',
    combo: {
      category: 'subtitle',
      entrances: ['blurIn', 'fadeIn'],
      timing: 'smooth',
      idles: [],
      sfx: 'click',
    },
  },
  {
    id: 'sub-story-float',
    category: 'subtitle',
    nameTh: 'สไลด์ขึ้น + ลอยนุ่ม',
    sourceTag: 'Long Video Craft',
    useCaseTh: 'ซับไตเติ้ล YouTube อ่านต่อเนื่องไม่แข็ง',
    combo: {
      category: 'subtitle',
      entrances: ['slideUp', 'fadeIn'],
      timing: 'smooth',
      idles: ['float'],
      sfx: 'whoosh',
    },
  },
  {
    id: 'sub-vlog-tilt',
    category: 'subtitle',
    nameTh: 'Vlog เด้งเอียงน่ารัก',
    sourceTag: 'Creator Vlog Style',
    useCaseTh: 'รีวิว/ไลฟ์สไตล์ ให้ซับดูขี้เล่นมีชีวิต',
    combo: {
      category: 'subtitle',
      entrances: ['scaleUp', 'rotateIn', 'fadeIn'],
      timing: 'spring',
      idles: ['tilt'],
      sfx: 'spark',
    },
  },
];

export const INSERT_PRESETS: readonly CraftPreset[] = [
  // 1 Image
  {
    id: 'ins-1-float',
    category: 'insert',
    imageCount: 1,
    insertLayout: 'single',
    insertFrame: 'glass',
    staggerMs: 0,
    nameTh: '1 ภาพ: สไลด์ขึ้น + ลอยเบา ๆ',
    sourceTag: 'YouTube Explainer',
    useCaseTh: 'แทรกภาพประกอบ 1 ใบให้ไม่ดูนิ่งแข็ง',
    combo: {
      category: 'insert',
      entrances: ['slideUp', 'fadeIn', 'scaleUp'],
      timing: 'spring',
      idles: ['float'],
      sfx: 'whoosh',
    },
  },
  {
    id: 'ins-1-kenburns',
    category: 'insert',
    imageCount: 1,
    insertLayout: 'single',
    insertFrame: 'floating',
    staggerMs: 0,
    nameTh: '1 ภาพ: ซูมช้าแบบภาพยนตร์',
    sourceTag: 'HyperFrames · Ken Burns',
    useCaseTh: 'ภาพนิ่ง 1 ใบ ค่อย ๆ เบลอชัดและซูมเข้า',
    combo: {
      category: 'insert',
      entrances: ['fadeIn', 'blurIn'],
      timing: 'smooth',
      idles: ['slowZoom'],
      sfx: 'click',
    },
  },
  // 2 Images
  {
    id: 'ins-2-split',
    category: 'insert',
    imageCount: 2,
    insertLayout: 'split',
    insertFrame: 'glass',
    staggerMs: 110,
    nameTh: '2 ภาพ: สไลด์ซ้าย-ขวาชนกัน',
    sourceTag: 'Before / After Craft',
    useCaseTh: 'เทียบภาพ 2 ใบพร้อมกัน เช่น ก่อน-หลัง',
    combo: {
      category: 'insert',
      entrances: ['slideLeft', 'fadeIn'],
      timing: 'spring',
      idles: ['float'],
      sfx: 'whoosh',
    },
  },
  {
    id: 'ins-2-fan',
    category: 'insert',
    imageCount: 2,
    insertLayout: 'fan',
    insertFrame: 'polaroid',
    staggerMs: 120,
    nameTh: '2 ภาพ: กางไพ่เอียงซ้าย-ขวา',
    sourceTag: 'Editorial Pair',
    useCaseTh: 'โชว์ 2 มุมมองแบบมีมิติซ้อนกัน',
    combo: {
      category: 'insert',
      entrances: ['scaleUp', 'rotateIn', 'fadeIn'],
      timing: 'spring',
      idles: ['tilt'],
      sfx: 'pop',
    },
  },
  // 3 Images
  {
    id: 'ins-3-cascade',
    category: 'insert',
    imageCount: 3,
    insertLayout: 'cascade',
    insertFrame: 'glass',
    staggerMs: 120,
    nameTh: '3 ภาพ: ไล่เด้งทีละใบ 1→2→3',
    sourceTag: 'HyperFrames · Stagger',
    useCaseTh: 'เล่าเรื่อง 3 ขั้นตอน จังหวะห่างใบละ 120ms',
    combo: {
      category: 'insert',
      entrances: ['slideUp', 'fadeIn'],
      timing: 'spring',
      idles: ['float'],
      sfx: 'pop',
    },
  },
  {
    id: 'ins-3-fan',
    category: 'insert',
    imageCount: 3,
    insertLayout: 'fan',
    insertFrame: 'polaroid',
    staggerMs: 100,
    nameTh: '3 ภาพ: กางพัด 3 ใบ (ใบกลางเด่น)',
    sourceTag: 'Deck Fan Trio',
    useCaseTh: 'โชว์คอลเลกชัน 3 ชิ้นพร้อมจุดโฟกัสตรงกลาง',
    combo: {
      category: 'insert',
      entrances: ['scaleUp', 'fadeIn', 'rotateIn'],
      timing: 'spring',
      idles: ['float'],
      sfx: 'spark',
    },
  },
  // 4 Images
  {
    id: 'ins-4-bento',
    category: 'insert',
    imageCount: 4,
    insertLayout: 'bento',
    insertFrame: 'glass',
    staggerMs: 90,
    nameTh: '4 ภาพ: ตาราง 2×2 เด้งทีละช่อง',
    sourceTag: 'Bento Grid Stagger',
    useCaseTh: 'สรุป 4 จุดเด่นหรือ 4 ตัวอย่างพร้อมกัน',
    combo: {
      category: 'insert',
      entrances: ['scaleUp', 'fadeIn'],
      timing: 'spring',
      idles: [],
      sfx: 'click',
    },
  },
  {
    id: 'ins-4-scatter',
    category: 'insert',
    imageCount: 4,
    insertLayout: 'scatter',
    insertFrame: 'polaroid',
    staggerMs: 130,
    nameTh: '4 ภาพ: โปรย Polaroid วางซ้อน',
    sourceTag: 'CapCut · Scrapbook Craft',
    useCaseTh: 'โปรยภาพความทรงจำ 4 ใบตกลงมาซ้อนเอียงธรรมชาติ',
    combo: {
      category: 'insert',
      entrances: ['scaleDown', 'rotateIn', 'fadeIn'],
      timing: 'spring',
      idles: ['tilt'],
      sfx: 'pop',
    },
  },
];

export const SFX_META: readonly { id: SfxType; labelTh: string; labelEn: string; myInstantsQuery: string }[] = [
  { id: 'none', labelTh: 'ไม่มีเสียง', labelEn: 'Mute', myInstantsQuery: '' },
  { id: 'pop', labelTh: 'ป๊อป', labelEn: 'Pop', myInstantsQuery: 'pop' },
  { id: 'whoosh', labelTh: 'วูบ', labelEn: 'Whoosh', myInstantsQuery: 'whoosh' },
  { id: 'click', labelTh: 'คลิก', labelEn: 'Click', myInstantsQuery: 'mouse+click' },
  { id: 'spark', labelTh: 'วิ้ง', labelEn: 'Spark', myInstantsQuery: 'sparkle' },
];
