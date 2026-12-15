import type { SfxType } from '../utils/sfx';
import type { ComboMotionConfig, InsertFrame } from '../types/combo';
import type { SubtitleStyleMode } from '../components/SubtitleStage';

export type InsertCount = 1 | 2 | 3 | 4;
export type InsertLayout =
  | 'single'
  | 'tilt3d'
  | 'notif'
  | 'cutout'
  | 'vsSplit'
  | 'fan'
  | 'podium'
  | 'bento'
  | 'scatter';

export interface CraftPreset {
  id: string;
  category: 'subtitle' | 'insert';
  subtitleStyle?: SubtitleStyleMode;
  defaultAccentHex?: string;
  defaultTextHex?: string;
  imageCount?: InsertCount;
  insertLayout?: InsertLayout;
  insertFrame?: InsertFrame;
  staggerMs?: number;
  nameTh: string;
  sourceTag: string;
  useCaseTh: string;
  combo: ComboMotionConfig;
}

// 8 Mass-Market Viral Subtitle Presets (sourced from Remotion Captions Kit, CapCut, Hormozi, MrBeast, Ali Abdaal)
export const SUBTITLE_PRESETS: readonly CraftPreset[] = [
  {
    id: 'sub-hormozi',
    category: 'subtitle',
    subtitleStyle: 'popHighlight',
    defaultAccentHex: '#fde047',
    defaultTextHex: '#0b192c',
    nameTh: 'Hormozi เด้งเปลี่ยนสีทีละคำ',
    sourceTag: 'CapCut · Submagic #1',
    useCaseTh: 'ซับยอดฮิตอันดับ 1 คำที่พูดจะขยายและเปลี่ยนสีเด่นชัด',
    combo: { category: 'subtitle', entrances: ['scaleUp', 'fadeIn'], timing: 'spring', idles: [], sfx: 'pop' },
  },
  {
    id: 'sub-highlight-box',
    category: 'subtitle',
    subtitleStyle: 'highlightBox',
    defaultAccentHex: '#8dc9f6',
    defaultTextHex: '#0b2858',
    nameTh: 'Highlight Box กล่องวิ่งตามคำ',
    sourceTag: 'Remotion · HighlightBox',
    useCaseTh: 'กล่องสีกระโดดตามคำที่กำลังพูด อ่านง่ายมากบนพื้นหลังรก',
    combo: { category: 'subtitle', entrances: ['fadeIn'], timing: 'snap', idles: [], sfx: 'click' },
  },
  {
    id: 'sub-beast-bounce',
    category: 'subtitle',
    subtitleStyle: 'beastBounce',
    defaultAccentHex: '#fde047',
    defaultTextHex: '#0b192c',
    nameTh: 'MrBeast เด้งเอียงกระแทก',
    sourceTag: 'MrBeast · Viral Shorts',
    useCaseTh: 'ตัวหนาขอบดำเด้งเอียงสลับซ้ายขวา พลังงานสูง ดึงคนดูอยู่หมัด',
    combo: { category: 'subtitle', entrances: ['scaleUp', 'rotateIn'], timing: 'spring', idles: [], sfx: 'pop' },
  },
  {
    id: 'sub-one-word',
    category: 'subtitle',
    subtitleStyle: 'oneWord',
    defaultAccentHex: '#a3e635',
    defaultTextHex: '#0b192c',
    nameTh: 'OneWord คำเดียวใหญ่เต็มจอ',
    sourceTag: 'Hook Retention · TikTok',
    useCaseTh: 'โชว์ทีละคำใหญ่ ๆ ใช้เปิดคลิป 3 วินาทีแรก (Hook) ให้คนหยุดนิ้ว',
    combo: { category: 'subtitle', entrances: ['scaleUp'], timing: 'snap', idles: [], sfx: 'pop' },
  },
  {
    id: 'sub-pill-karaoke',
    category: 'subtitle',
    subtitleStyle: 'pillKaraoke',
    defaultAccentHex: '#ffffff',
    defaultTextHex: '#0b2858',
    nameTh: 'Ali Abdaal แถบคาราโอเกะ',
    sourceTag: 'Remotion · PillKaraoke',
    useCaseTh: 'แถบแคปซูลสะอาด คำจะเข้มชัดขึ้นตามจังหวะพูด เหมาะกับคลิปให้ความรู้',
    combo: { category: 'subtitle', entrances: ['slideUp', 'fadeIn'], timing: 'smooth', idles: [], sfx: 'click' },
  },
  {
    id: 'sub-editorial-line',
    category: 'subtitle',
    subtitleStyle: 'editorialUnderline',
    defaultAccentHex: '#8dc9f6',
    defaultTextHex: '#ffffff',
    nameTh: 'Iman Gadzhi เส้นใต้ขีดตามคำ',
    sourceTag: 'Editorial · Documentary',
    useCaseTh: 'ซับเรียบหรู มีเส้นใต้เลื่อนตามคำที่พูด สไตล์สารคดีและธุรกิจ',
    combo: { category: 'subtitle', entrances: ['blurIn', 'fadeIn'], timing: 'smooth', idles: [], sfx: 'whoosh' },
  },
  {
    id: 'sub-neon-glow',
    category: 'subtitle',
    subtitleStyle: 'neonGlow',
    defaultAccentHex: '#38bdf8',
    defaultTextHex: '#ffffff',
    nameTh: 'Neon Glow เรืองแสงตามเสียง',
    sourceTag: 'Remotion · NeonGlow',
    useCaseTh: 'คำที่พูดสว่างวาบเรืองแสง คำที่พูดแล้วคงแสงจาง ๆ สไตล์ Tech / AI',
    combo: { category: 'subtitle', entrances: ['fadeIn'], timing: 'smooth', idles: [], sfx: 'spark' },
  },
  {
    id: 'sub-clean-popin',
    category: 'subtitle',
    subtitleStyle: 'cleanPopIn',
    defaultAccentHex: '#ffffff',
    defaultTextHex: '#0b2858',
    nameTh: 'Clean Pop-In โผล่ขึ้นทีละคำ',
    sourceTag: 'YouTube Explainer',
    useCaseTh: 'คำค่อย ๆ ลอยชัดขึ้นทีละคำ สบายตาที่สุดสำหรับคลิปยาว YouTube',
    combo: { category: 'subtitle', entrances: ['slideUp', 'fadeIn'], timing: 'smooth', idles: [], sfx: 'none' },
  },
];

// Mass-Market Viral Multi-Image Insert Presets (1, 2, 3, and 4 Images)
export const INSERT_PRESETS: readonly CraftPreset[] = [
  // 1 Image
  {
    id: 'ins-1-tilt3d',
    category: 'insert',
    imageCount: 1,
    insertLayout: 'tilt3d',
    insertFrame: 'glass',
    staggerMs: 0,
    nameTh: '1 ภาพ: การ์ด 3D เอียงหมุนเข้า',
    sourceTag: 'Ali Abdaal · Tech Edit',
    useCaseTh: 'การ์ดหมุนมิติ 3D เข้าจอแล้วลอยเบา ๆ โคตรฮิตในคลิป AI / รีวิวแอป',
    combo: { category: 'insert', entrances: ['scaleUp', 'fadeIn'], timing: 'spring', idles: ['float'], sfx: 'whoosh' },
  },
  {
    id: 'ins-1-notif',
    category: 'insert',
    imageCount: 1,
    insertLayout: 'notif',
    insertFrame: 'glass',
    staggerMs: 0,
    nameTh: '1 ภาพ: แจ้งเตือน iOS เด้งลง',
    sourceTag: 'Viral Reels / TikTok',
    useCaseTh: 'เด้งลงจากด้านบนเหมือนแจ้งเตือนมือถือ ดึงความสนใจได้ดีมาก',
    combo: { category: 'insert', entrances: ['slideDown', 'fadeIn'], timing: 'spring', idles: [], sfx: 'pop' },
  },
  {
    id: 'ins-1-cutout',
    category: 'insert',
    imageCount: 1,
    insertLayout: 'cutout',
    insertFrame: 'polaroid',
    staggerMs: 0,
    nameTh: '1 ภาพ: Paper Cutout กระแทกแปะ',
    sourceTag: 'Vox · Iman Gadzhi',
    useCaseTh: 'ภาพตัดแปะขอบขาวกระแทกลงเฟรม + โยกเอียงนิด ๆ สไตล์สารคดีสมัยใหม่',
    combo: { category: 'insert', entrances: ['scaleDown', 'rotateIn', 'fadeIn'], timing: 'snap', idles: ['tilt'], sfx: 'click' },
  },
  // 2 Images
  {
    id: 'ins-2-vs',
    category: 'insert',
    imageCount: 2,
    insertLayout: 'vsSplit',
    insertFrame: 'glass',
    staggerMs: 100,
    nameTh: '2 ภาพ: เทียบ Before / After (VS)',
    sourceTag: 'Viral Comparison Edit',
    useCaseTh: '2 ภาพพุ่งชนกันพร้อมป้าย VS ตรงกลาง (16:9 ซ้าย-ขวา / 9:16 บน-ล่าง)',
    combo: { category: 'insert', entrances: ['slideLeft', 'fadeIn'], timing: 'spring', idles: ['float'], sfx: 'whoosh' },
  },
  {
    id: 'ins-2-fan',
    category: 'insert',
    imageCount: 2,
    insertLayout: 'fan',
    insertFrame: 'polaroid',
    staggerMs: 120,
    nameTh: '2 ภาพ: กางไพ่เอียงคู่',
    sourceTag: 'Editorial Pair',
    useCaseTh: 'กางภาพ 2 ใบซ้อนเอียงซ้าย-ขวาแบบมีมิติ ไม่แข็งทื่อ',
    combo: { category: 'insert', entrances: ['scaleUp', 'rotateIn', 'fadeIn'], timing: 'spring', idles: ['tilt'], sfx: 'pop' },
  },
  // 3 Images
  {
    id: 'ins-3-podium',
    category: 'insert',
    imageCount: 3,
    insertLayout: 'podium',
    insertFrame: 'glass',
    staggerMs: 130,
    nameTh: '3 ภาพ: 01 · 02 · 03 ไล่สเต็ป',
    sourceTag: 'Listicle / How-to #1',
    useCaseTh: 'เด้งทีละใบพร้อมเลขลำดับ 01 / 02 / 03 ใช้บ่อยสุดในคลิปสรุป 3 ข้อ',
    combo: { category: 'insert', entrances: ['slideUp', 'fadeIn'], timing: 'spring', idles: ['float'], sfx: 'pop' },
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
    useCaseTh: 'โชว์ 3 ตัวอย่างพร้อมขับใบตรงกลางให้ใหญ่เด่นกว่าใบข้าง',
    combo: { category: 'insert', entrances: ['scaleUp', 'fadeIn', 'rotateIn'], timing: 'spring', idles: ['float'], sfx: 'spark' },
  },
  // 4 Images
  {
    id: 'ins-4-bento',
    category: 'insert',
    imageCount: 4,
    insertLayout: 'bento',
    insertFrame: 'glass',
    staggerMs: 90,
    nameTh: '4 ภาพ: Bento 2×2 เปิดทีละช่อง',
    sourceTag: 'Apple Keynote · Bento',
    useCaseTh: 'จัดตาราง 4 ช่องเรียงเป๊ะ เด้งเปิดทีละช่องห่างกัน 90ms ดูโปรทันที',
    combo: { category: 'insert', entrances: ['scaleUp', 'fadeIn'], timing: 'spring', idles: [], sfx: 'click' },
  },
  {
    id: 'ins-4-scatter',
    category: 'insert',
    imageCount: 4,
    insertLayout: 'scatter',
    insertFrame: 'polaroid',
    staggerMs: 130,
    nameTh: '4 ภาพ: CapCut Photo Dump โปรยซ้อน',
    sourceTag: 'CapCut · Polaroid Stack',
    useCaseTh: 'โปรยภาพ 4 ใบตกลงมาซ้อนกันเอียงธรรมชาติ สไตล์ Vlog / Recap',
    combo: { category: 'insert', entrances: ['scaleDown', 'rotateIn', 'fadeIn'], timing: 'spring', idles: ['tilt'], sfx: 'pop' },
  },
];

export const SFX_META: readonly { id: SfxType; labelTh: string; labelEn: string; myInstantsQuery: string }[] = [
  { id: 'none', labelTh: 'ไม่มีเสียง', labelEn: 'Mute', myInstantsQuery: '' },
  { id: 'pop', labelTh: 'ป๊อป', labelEn: 'Pop', myInstantsQuery: 'pop' },
  { id: 'whoosh', labelTh: 'วูบ', labelEn: 'Whoosh', myInstantsQuery: 'whoosh' },
  { id: 'click', labelTh: 'คลิก', labelEn: 'Click', myInstantsQuery: 'mouse+click' },
  { id: 'spark', labelTh: 'วิ้ง', labelEn: 'Spark', myInstantsQuery: 'sparkle' },
];
