import type { SfxType } from '../utils/sfx';
import type { ComboMotionConfig, InsertFrame } from '../types/combo';

export type SubtitleStyleMode =
  | 'popHighlight'
  | 'highlightBox'
  | 'beastBounce'
  | 'oneWord'
  | 'pillKaraoke'
  | 'editorialUnderline'
  | 'neonGlow'
  | 'cleanPopIn'
  | 'typewriter'
  | 'markerSweep'
  | 'splitReveal'
  | 'waveBounce'
  | 'glitchFlash'
  | 'blurFocus'
  | 'weightShift'
  | 'badgeTag';

export type InsertCount = 1 | 2 | 3 | 4;
export type InsertLayout =
  | 'single'
  | 'tilt3d'
  | 'notif'
  | 'cutout'
  | 'spotlight'
  | 'vsSplit'
  | 'fan'
  | 'crossSwap'
  | 'podium'
  | 'filmstrip'
  | 'bento'
  | 'scatter'
  | 'moodboard';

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
  /** Exact technical effect terms users can tell their AI agent or editor */
  agentTerms: readonly string[];
  combo: ComboMotionConfig;
}

// 16 Mass-Market Viral Subtitle Presets (Remotion, HyperFrames, CapCut, Hormozi, MrBeast, Ali Abdaal, Vox)
export const SUBTITLE_PRESETS: readonly CraftPreset[] = [
  {
    id: 'sub-hormozi',
    category: 'subtitle',
    subtitleStyle: 'popHighlight',
    defaultAccentHex: '#fde047',
    defaultTextHex: '#0b192c',
    nameTh: 'Hormozi เด้งเปลี่ยนสีทีละคำ',
    sourceTag: 'CapCut · Submagic #1',
    useCaseTh: 'คลิปสั้นไวรัล คำที่พูดจะขยายและเปลี่ยนสีเด่นชัด',
    agentTerms: ['Word-by-Word Pop', 'Active Color Highlight', 'Heavy Black Stroke', 'Spring Scale 1.18x'],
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
    useCaseTh: 'กล่องสีกระโดดตามคำที่กำลังพูด อ่านง่ายบนพื้นหลังรก',
    agentTerms: ['Sliding Highlight Box', 'Shared LayoutId Transition', 'Spring Snap', 'Per-Word Timing'],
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
    useCaseTh: 'ตัวหนาขอบดำเด้งเอียงสลับซ้ายขวา พลังงานสูง',
    agentTerms: ['Alternating Tilt ±4°', 'Overshoot Spring Bounce', 'Heavy Stroke Outline', 'Scale 1.24x'],
    combo: { category: 'subtitle', entrances: ['scaleUp', 'rotateIn'], timing: 'spring', idles: [], sfx: 'pop' },
  },
  {
    id: 'sub-one-word',
    category: 'subtitle',
    subtitleStyle: 'oneWord',
    defaultAccentHex: '#a3e635',
    defaultTextHex: '#0b192c',
    nameTh: 'OneWord คำเดียวใหญ่เต็มจอ',
    sourceTag: 'Hook 3 วิ · TikTok',
    useCaseTh: 'โชว์ทีละคำใหญ่ ๆ เปิดคลิป 3 วินาทีแรกให้คนหยุดนิ้ว',
    agentTerms: ['Single-Word Rapid Cut', 'Center Scale Slam', 'High-Retention Hook', 'Pop SFX'],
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
    useCaseTh: 'แคปซูลสะอาด คำจะเข้มชัดขึ้นตามจังหวะพูด',
    agentTerms: ['Rounded Pill Container', 'Progressive Word Opacity', 'Karaoke Sweep', 'Ease-Out'],
    combo: { category: 'subtitle', entrances: ['slideUp', 'fadeIn'], timing: 'smooth', idles: [], sfx: 'click' },
  },
  {
    id: 'sub-marker-sweep',
    category: 'subtitle',
    subtitleStyle: 'markerSweep',
    defaultAccentHex: '#fde047',
    defaultTextHex: '#0b192c',
    nameTh: 'ปากกาไฮไลต์ขีดทับคำสำคัญ',
    sourceTag: 'Ali Abdaal · Vox',
    useCaseTh: 'แถบปากกาเน้นข้อความขีดปาดจากซ้ายไปขวาหลังคำสำคัญ',
    agentTerms: ['Highlighter Marker Sweep', 'ScaleX Left-to-Right Wipe', 'Slight -1° Tilt', 'Click SFX'],
    combo: { category: 'subtitle', entrances: ['fadeIn'], timing: 'smooth', idles: [], sfx: 'click' },
  },
  {
    id: 'sub-editorial-line',
    category: 'subtitle',
    subtitleStyle: 'editorialUnderline',
    defaultAccentHex: '#8dc9f6',
    defaultTextHex: '#ffffff',
    nameTh: 'Iman Gadzhi เส้นใต้ขีดตามคำ',
    sourceTag: 'Editorial · Documentary',
    useCaseTh: 'ซับเรียบหรู มีเส้นใต้เลื่อนตามคำที่พูด สไตล์สารคดี',
    agentTerms: ['Animated Active Underline', 'Blur-to-Sharp Entrance', 'Editorial Minimal', 'Whoosh SFX'],
    combo: { category: 'subtitle', entrances: ['blurIn', 'fadeIn'], timing: 'smooth', idles: [], sfx: 'whoosh' },
  },
  {
    id: 'sub-typewriter',
    category: 'subtitle',
    subtitleStyle: 'typewriter',
    defaultAccentHex: '#8dc9f6',
    defaultTextHex: '#ffffff',
    nameTh: 'Typewriter พิมพ์ดีด + เคอร์เซอร์',
    sourceTag: 'Tech · Coding · Story',
    useCaseTh: 'ตัวอักษรพิมพ์ทีละตัวพร้อมเคอร์เซอร์กะพริบ สไตล์สายเทค',
    agentTerms: ['Character Typewriter Reveal', 'Blinking Caret Cursor', 'Monospace Terminal Pill', 'Click SFX'],
    combo: { category: 'subtitle', entrances: ['fadeIn'], timing: 'normal', idles: [], sfx: 'click' },
  },
  {
    id: 'sub-masked-wipe',
    category: 'subtitle',
    subtitleStyle: 'splitReveal',
    defaultAccentHex: '#ffffff',
    defaultTextHex: '#0b2858',
    nameTh: 'Apple Keynote ปาดขึ้นจากเส้นซ่อน',
    sourceTag: 'Keynote · Agency Craft',
    useCaseTh: 'ข้อความเลื่อนโผล่ขึ้นมาจากกรอบ Overflow-Hidden ดูแพงมาก',
    agentTerms: ['Overflow-Hidden Mask Wipe', 'TranslateY 115%→0%', 'Cubic-Bezier Ease-Out', 'Clean Title'],
    combo: { category: 'subtitle', entrances: ['slideUp', 'fadeIn'], timing: 'smooth', idles: [], sfx: 'whoosh' },
  },
  {
    id: 'sub-neon-glow',
    category: 'subtitle',
    subtitleStyle: 'neonGlow',
    defaultAccentHex: '#38bdf8',
    defaultTextHex: '#ffffff',
    nameTh: 'Neon Glow เรืองแสงตามเสียง',
    sourceTag: 'Remotion · NeonGlow',
    useCaseTh: 'คำที่พูดสว่างวาบเรืองแสง คำก่อนหน้าคงแสงจาง ๆ',
    agentTerms: ['Active Text-Shadow Ignition', 'Spoken Afterglow', 'Scale 1.12x', 'Spark SFX'],
    combo: { category: 'subtitle', entrances: ['fadeIn'], timing: 'smooth', idles: [], sfx: 'spark' },
  },
  {
    id: 'sub-wave-bounce',
    category: 'subtitle',
    subtitleStyle: 'waveBounce',
    defaultAccentHex: '#f472b6',
    defaultTextHex: '#ffffff',
    nameTh: 'Wave Bounce เด้งคลื่นน่ารัก',
    sourceTag: 'Vlog · Lifestyle',
    useCaseTh: 'ตัวอักษรกระโดดเป็นคลื่นต่อเนื่อง สไตล์ Vlog น่ารักสดใส',
    agentTerms: ['Staggered Wave Hop', 'TranslateY Sine Loop', '120ms Word Stagger', 'Pop SFX'],
    combo: { category: 'subtitle', entrances: ['scaleUp'], timing: 'spring', idles: [], sfx: 'pop' },
  },
  {
    id: 'sub-glitch-flash',
    category: 'subtitle',
    subtitleStyle: 'glitchFlash',
    defaultAccentHex: '#38bdf8',
    defaultTextHex: '#ffffff',
    nameTh: 'Cyber Glitch กระพริบแยกสี RGB',
    sourceTag: 'Gaming · Tech Hook',
    useCaseTh: 'แยกสีแดง-ฟ้าพร้อมเอียงกระตุกสั้น ๆ เหมาะกับคลิปเกม/AI',
    agentTerms: ['RGB Chromatic Split', 'SkewX Micro Jitter', 'Snap Flash', 'Spark SFX'],
    combo: { category: 'subtitle', entrances: ['scaleDown'], timing: 'snap', idles: [], sfx: 'spark' },
  },
  {
    id: 'sub-blur-focus',
    category: 'subtitle',
    subtitleStyle: 'blurFocus',
    defaultAccentHex: '#ffffff',
    defaultTextHex: '#0b2858',
    nameTh: 'Rack Focus เบลอชัดทีละคำ',
    sourceTag: 'Cinema · Documentary',
    useCaseTh: 'โฟกัสชัดเฉพาะคำที่กำลังพูด คำอื่นเบลอเหมือนเลนส์กล้อง',
    agentTerms: ['Per-Word Rack Focus', 'Gaussian Blur 3px→0px', 'Opacity Contrast', 'Smooth Timing'],
    combo: { category: 'subtitle', entrances: ['blurIn', 'fadeIn'], timing: 'smooth', idles: [], sfx: 'none' },
  },
  {
    id: 'sub-weight-shift',
    category: 'subtitle',
    subtitleStyle: 'weightShift',
    defaultAccentHex: '#8dc9f6',
    defaultTextHex: '#ffffff',
    nameTh: 'Weight Shift หนา-บางมินิมอล',
    sourceTag: 'Remotion · WeightShift',
    useCaseTh: 'คำที่พูดเปลี่ยนเป็นตัวหนาเด่น คำอื่นบางลง เรียบเท่',
    agentTerms: ['Font-Weight Shift (400→900)', 'Minimal Opacity Dim', 'Scale 1.1x', 'Click SFX'],
    combo: { category: 'subtitle', entrances: ['fadeIn'], timing: 'smooth', idles: [], sfx: 'click' },
  },
  {
    id: 'sub-lower-third',
    category: 'subtitle',
    subtitleStyle: 'badgeTag',
    defaultAccentHex: '#8dc9f6',
    defaultTextHex: '#ffffff',
    nameTh: 'Lower-Third แถบข่าว / พอดแคสต์',
    sourceTag: 'Podcast · Interview',
    useCaseTh: 'แถบเส้นสีด้านซ้ายปาดขึ้นแล้วข้อความสไลด์ออก สไตล์สัมภาษณ์',
    agentTerms: ['Lower-Third Accent Bar Wipe', 'ScaleY + Slide-Right Stagger', 'Glass Backdrop', 'Whoosh SFX'],
    combo: { category: 'subtitle', entrances: ['slideLeft', 'fadeIn'], timing: 'smooth', idles: [], sfx: 'whoosh' },
  },
  {
    id: 'sub-clean-popin',
    category: 'subtitle',
    subtitleStyle: 'cleanPopIn',
    defaultAccentHex: '#ffffff',
    defaultTextHex: '#0b2858',
    nameTh: 'Clean Pop-In โผล่ขึ้นทีละคำ',
    sourceTag: 'YouTube Explainer',
    useCaseTh: 'คำค่อย ๆ ลอยชัดขึ้นทีละคำ อ่านสบายตาที่สุดสำหรับคลิปยาว',
    agentTerms: ['Per-Word Upward Fade', 'TranslateY 12px→0', 'Soft Drop Shadow', 'Clean Subtitle'],
    combo: { category: 'subtitle', entrances: ['slideUp', 'fadeIn'], timing: 'smooth', idles: [], sfx: 'none' },
  },
];

// 16 Mass-Market Viral Multi-Image Insert Presets (1, 2, 3, and 4 Images)
export const INSERT_PRESETS: readonly CraftPreset[] = [
  // 1 Image (5 presets)
  {
    id: 'ins-1-tilt3d',
    category: 'insert',
    imageCount: 1,
    insertLayout: 'tilt3d',
    insertFrame: 'glass',
    staggerMs: 0,
    nameTh: '1 ภาพ: การ์ด 3D เอียงหมุนเข้า',
    sourceTag: 'Ali Abdaal · Tech Edit',
    useCaseTh: 'การ์ดหมุนมิติ 3D เข้าจอแล้วลอยเบา ๆ ฮิตมากในคลิปรีวิวแอป/AI',
    agentTerms: ['3D Perspective RotateY (-38°→-10°)', 'Spring Entrance', 'Gentle Float Loop', 'Whoosh SFX'],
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
    agentTerms: ['iOS Banner Slide-Down', 'Spring Overshoot', 'Notification Card UI', 'Pop SFX'],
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
    useCaseTh: 'ภาพตัดแปะขอบขาวกระแทกลงเฟรม + โยกเอียงนิด ๆ สไตล์สารคดี',
    agentTerms: ['Scale-Down Slam (1.28x→1x)', 'White Cutout Border', 'Micro Wiggle Loop', 'Click SFX'],
    combo: { category: 'insert', entrances: ['scaleDown', 'rotateIn', 'fadeIn'], timing: 'snap', idles: ['tilt'], sfx: 'click' },
  },
  {
    id: 'ins-1-kenburns',
    category: 'insert',
    imageCount: 1,
    insertLayout: 'single',
    insertFrame: 'floating',
    staggerMs: 0,
    nameTh: '1 ภาพ: Ken Burns ซูมช้าภาพยนตร์',
    sourceTag: 'Documentary · Cinema',
    useCaseTh: 'ภาพนิ่งค่อย ๆ คมชัดและซูมเข้าช้า ๆ ไม่ดูนิ่งแข็ง',
    agentTerms: ['Ken Burns Slow Zoom (1x→1.07x)', 'Blur-Clear Reveal', 'Ease-Out Fade', 'Clean Borderless'],
    combo: { category: 'insert', entrances: ['fadeIn', 'blurIn'], timing: 'smooth', idles: ['slowZoom'], sfx: 'none' },
  },
  {
    id: 'ins-1-spotlight',
    category: 'insert',
    imageCount: 1,
    insertLayout: 'spotlight',
    insertFrame: 'glass',
    staggerMs: 0,
    nameTh: '1 ภาพ: Zoom Spotlight เรืองแสง',
    sourceTag: 'Product Highlight',
    useCaseTh: 'ซูมเด้งขึ้นกลางจอพร้อมรัศมีแสงโฟกัสและเต้นจังหวะเบา ๆ',
    agentTerms: ['Spotlight Halo Glow', 'Scale-Up Spring', 'Soft Pulse Loop', 'Spark SFX'],
    combo: { category: 'insert', entrances: ['scaleUp', 'fadeIn'], timing: 'spring', idles: ['pulse'], sfx: 'spark' },
  },

  // 2 Images (4 presets)
  {
    id: 'ins-2-vs',
    category: 'insert',
    imageCount: 2,
    insertLayout: 'vsSplit',
    insertFrame: 'glass',
    staggerMs: 100,
    nameTh: '2 ภาพ: เทียบ Before / After (VS)',
    sourceTag: 'Viral Comparison Edit',
    useCaseTh: '2 ภาพพุ่งชนกันพร้อมป้าย VS (16:9 ซ้าย-ขวา / 9:16 บน-ล่าง)',
    agentTerms: ['Opposing Split Slide-In', 'Center VS Badge Spring', '100ms Stagger', 'Whoosh SFX'],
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
    useCaseTh: 'กางภาพ 2 ใบซ้อนเอียงซ้าย-ขวา ±6° แบบมีมิติ',
    agentTerms: ['2-Card Fan Spread (±6°)', 'Polaroid Frame', '120ms Stagger', 'Pop SFX'],
    combo: { category: 'insert', entrances: ['scaleUp', 'rotateIn', 'fadeIn'], timing: 'spring', idles: ['tilt'], sfx: 'pop' },
  },
  {
    id: 'ins-2-cross',
    category: 'insert',
    imageCount: 2,
    insertLayout: 'crossSwap',
    insertFrame: 'glass',
    staggerMs: 140,
    nameTh: '2 ภาพ: ซ้อนหน้า-หลังมีมิติลึก',
    sourceTag: 'Depth Layered B-Roll',
    useCaseTh: 'ใบหลังโผล่ก่อนแล้วใบหน้าซ้อนทับเยื้องมุม ดูมี Depth 3D',
    agentTerms: ['Layered Z-Depth Offset', 'Sequential 140ms Stagger', 'Blur-to-Sharp', 'Click SFX'],
    combo: { category: 'insert', entrances: ['slideUp', 'blurIn', 'fadeIn'], timing: 'smooth', idles: ['float'], sfx: 'click' },
  },
  {
    id: 'ins-2-clean',
    category: 'insert',
    imageCount: 2,
    insertLayout: 'single',
    insertFrame: 'floating',
    staggerMs: 90,
    nameTh: '2 ภาพ: คู่เรียบคลีนพร้อมกัน',
    sourceTag: 'Minimal Explainer',
    useCaseTh: 'วางคู่กันสะอาดตา ไม่มีกรอบรก เหมาะกับพรีเซนต์งาน',
    agentTerms: ['Clean Dual Sync', '90ms Subtle Stagger', 'Smooth Ease-Out', 'Borderless Floating'],
    combo: { category: 'insert', entrances: ['slideUp', 'fadeIn'], timing: 'smooth', idles: [], sfx: 'none' },
  },

  // 3 Images (4 presets)
  {
    id: 'ins-3-podium',
    category: 'insert',
    imageCount: 3,
    insertLayout: 'podium',
    insertFrame: 'glass',
    staggerMs: 130,
    nameTh: '3 ภาพ: 01 · 02 · 03 ไล่สเต็ป',
    sourceTag: 'Listicle / How-to #1',
    useCaseTh: 'เด้งทีละใบพร้อมเลขลำดับ 01 / 02 / 03 ฮิตสุดในคลิปสรุป 3 ข้อ',
    agentTerms: ['Numbered Step Badges (01-03)', '130ms Cascade Stagger', 'Slide-Up Spring', 'Pop SFX'],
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
    agentTerms: ['3-Card Deck Fan (±10°)', 'Elevated Center Hero (1.06x)', '100ms Stagger', 'Spark SFX'],
    combo: { category: 'insert', entrances: ['scaleUp', 'fadeIn', 'rotateIn'], timing: 'spring', idles: ['float'], sfx: 'spark' },
  },
  {
    id: 'ins-3-filmstrip',
    category: 'insert',
    imageCount: 3,
    insertLayout: 'filmstrip',
    insertFrame: 'floating',
    staggerMs: 110,
    nameTh: '3 ภาพ: ฟิล์มสตริปสไลด์ต่อเนื่อง',
    sourceTag: 'Cinematic Reel Strip',
    useCaseTh: '3 ภาพเลื่อนไหลเข้าแถวต่อเนื่องแบบแผ่นฟิล์ม',
    agentTerms: ['Filmstrip Side Slide-In', '110ms Sequential Delay', 'Fast Snap Curve', 'Whoosh SFX'],
    combo: { category: 'insert', entrances: ['slideLeft', 'fadeIn'], timing: 'snap', idles: [], sfx: 'whoosh' },
  },
  {
    id: 'ins-3-zoomtrio',
    category: 'insert',
    imageCount: 3,
    insertLayout: 'podium',
    insertFrame: 'polaroid',
    staggerMs: 140,
    nameTh: '3 ภาพ: Polaroid ไล่ซูมทีละใบ',
    sourceTag: 'Storytelling Recap',
    useCaseTh: '3 ภาพกรอบ Polaroid กระแทกเข้าทีละใบพร้อมซูมเบา ๆ',
    agentTerms: ['Polaroid Scale-Down Drop', '140ms Beat Stagger', 'Slow Zoom Loop', 'Click SFX'],
    combo: { category: 'insert', entrances: ['scaleDown', 'fadeIn'], timing: 'spring', idles: ['slowZoom'], sfx: 'click' },
  },

  // 4 Images (3 presets)
  {
    id: 'ins-4-bento',
    category: 'insert',
    imageCount: 4,
    insertLayout: 'bento',
    insertFrame: 'glass',
    staggerMs: 90,
    nameTh: '4 ภาพ: Bento 2×2 เปิดทีละช่อง',
    sourceTag: 'Apple Keynote · Bento',
    useCaseTh: 'จัดตาราง 4 ช่องเรียงเป๊ะ เด้งเปิดทีละช่องห่างกัน 90ms',
    agentTerms: ['2x2 Bento Grid', '90ms Diagonal Stagger', 'Scale-Up Spring', 'Click SFX'],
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
    agentTerms: ['Polaroid Scatter Drop', 'Random Tilt (-8° to +7°)', '130ms Stagger', 'Pop SFX'],
    combo: { category: 'insert', entrances: ['scaleDown', 'rotateIn', 'fadeIn'], timing: 'spring', idles: ['tilt'], sfx: 'pop' },
  },
  {
    id: 'ins-4-moodboard',
    category: 'insert',
    imageCount: 4,
    insertLayout: 'moodboard',
    insertFrame: 'floating',
    staggerMs: 100,
    nameTh: '4 ภาพ: Moodboard ใบหลัก + 3 ใบรอง',
    sourceTag: 'Design / Creative Showcase',
    useCaseTh: 'จัดภาพแบบใบใหญ่ 1 + ใบรอง 3 เหมาะกับโชว์ผลงาน/แรงบันดาลใจ',
    agentTerms: ['Asymmetric Hero + 3 Grid', '100ms Reveal Stagger', 'Smooth Ease-Out', 'Float Loop'],
    combo: { category: 'insert', entrances: ['slideUp', 'fadeIn'], timing: 'smooth', idles: ['float'], sfx: 'whoosh' },
  },
];

export const SFX_META: readonly { id: SfxType; labelTh: string; labelEn: string; myInstantsQuery: string }[] = [
  { id: 'none', labelTh: 'ไม่มีเสียง', labelEn: 'Mute', myInstantsQuery: '' },
  { id: 'pop', labelTh: 'ป๊อป', labelEn: 'Pop', myInstantsQuery: 'pop' },
  { id: 'whoosh', labelTh: 'วูบ', labelEn: 'Whoosh', myInstantsQuery: 'whoosh' },
  { id: 'click', labelTh: 'คลิก', labelEn: 'Click', myInstantsQuery: 'mouse+click' },
  { id: 'spark', labelTh: 'วิ้ง', labelEn: 'Spark', myInstantsQuery: 'sparkle' },
];
