import type { EntranceId, TimingId, IdleId } from '../types/combo';

export type AtomicGroup =
  | 'entrance'
  | 'text'
  | 'timing'
  | 'idle'
  | 'transition'
  | 'callout'
  | 'camera'
  | 'overlay';

export interface AtomicMotionItem {
  id: string;
  group: AtomicGroup;
  nameTh: string;
  nameEn: string;
  descTh: string;
  agentTerm: string;
  anatomy: string;
  /** Optional mapping into ComboMotionConfig when dropped into the Mixing Pot */
  mapsToEntrance?: EntranceId;
  mapsToTiming?: TimingId;
  mapsToIdle?: IdleId;
}

export const ATOMIC_GROUP_META: readonly { id: 'all' | AtomicGroup; labelTh: string }[] = [
  { id: 'all', labelTh: 'ทั้งหมด (40)' },
  { id: 'entrance', labelTh: 'เปิดตัว (6)' },
  { id: 'text', labelTh: 'ตัวอักษร (6)' },
  { id: 'timing', labelTh: 'จังหวะ (4)' },
  { id: 'idle', labelTh: 'ขยับต่อ (4)' },
  { id: 'transition', labelTh: 'ทรานซิชัน (6)' },
  { id: 'callout', labelTh: 'ตัวเลข & Callout (5)' },
  { id: 'camera', labelTh: 'จังหวะกล้อง (5)' },
  { id: 'overlay', labelTh: 'เอฟเฟกต์เสริม (4)' },
];

export const ATOMIC_MOTIONS: readonly AtomicMotionItem[] = [
  // === 1. ENTRANCE (6) ===
  {
    id: 'am-fade',
    group: 'entrance',
    nameTh: 'เฟดเข้า',
    nameEn: 'Fade In',
    descTh: 'ค่อย ๆ ชัดขึ้นจากโปร่งใส (Opacity ล้วน)',
    agentTerm: 'Opacity Fade In (0→1)',
    anatomy: 'Opacity 0 → 1 · Linear',
    mapsToEntrance: 'fadeIn',
  },
  {
    id: 'am-slide-up',
    group: 'entrance',
    nameTh: 'สไลด์ขึ้นจากกรอบ',
    nameEn: 'Masked Slide Up',
    descTh: 'เลื่อนขึ้นพ้นขอบกรอบโดยไม่เฟด',
    agentTerm: 'Masked TranslateY Slide Up',
    anatomy: 'Y +100% → 0 · Clip Mask',
    mapsToEntrance: 'slideUp',
  },
  {
    id: 'am-slide-side',
    group: 'entrance',
    nameTh: 'สไลด์ข้างจากกรอบ',
    nameEn: 'Masked Slide In',
    descTh: 'พุ่งเลื่อนเข้าจากขอบซ้ายโดยไม่เฟด',
    agentTerm: 'Masked TranslateX Slide In',
    anatomy: 'X -100% → 0 · Clip Mask',
    mapsToEntrance: 'slideLeft',
  },
  {
    id: 'am-scale-up',
    group: 'entrance',
    nameTh: 'ขยายป๊อปเข้า',
    nameEn: 'Scale Pop',
    descTh: 'ขยายจากเล็กมาขนาดจริง (Scale ล้วน)',
    agentTerm: 'Scale Pop-In (0.4→1.06→1)',
    anatomy: 'Scale 0.4 → 1.06 → 1',
    mapsToEntrance: 'scaleUp',
  },
  {
    id: 'am-rotate',
    group: 'entrance',
    nameTh: 'หมุนพลิกเข้า',
    nameEn: 'Rotate In',
    descTh: 'หมุนเอียงกลับเข้าองศาตรง (Rotate ล้วน)',
    agentTerm: 'Rotate Entrance (-20°→0°)',
    anatomy: 'Rotate -20° → 0°',
    mapsToEntrance: 'rotateIn',
  },
  {
    id: 'am-blur',
    group: 'entrance',
    nameTh: 'เบลอโฟกัสชัด',
    nameEn: 'Rack Focus',
    descTh: 'จากเบลอค่อย ๆ คมชัดเหมือนหมุนเลนส์',
    agentTerm: 'Gaussian Blur Rack Focus (8px→0)',
    anatomy: 'Blur 8px → 0px',
    mapsToEntrance: 'blurIn',
  },

  // === 2. KINETIC TEXT (6) ===
  {
    id: 'am-txt-word',
    group: 'text',
    nameTh: 'คำเด้งทีละคำ',
    nameEn: 'Word-by-Word Pop',
    descTh: 'เน้นคำที่กำลังพูดทีละคำ สไตล์คลิปสั้นไวรัล',
    agentTerm: 'Word-by-Word Active Scale Pop',
    anatomy: 'Stagger 0.35s · Active Scale',
  },
  {
    id: 'am-txt-marker',
    group: 'text',
    nameTh: 'ไฮไลต์ปากกาปาด',
    nameEn: 'Marker Sweep',
    descTh: 'แถบสีไฮไลต์ปาดหลังคำสำคัญจากซ้ายไปขวา',
    agentTerm: 'Highlighter Marker Sweep (ScaleX 0→1)',
    anatomy: 'ScaleX 0 → 1 · Origin Left',
  },
  {
    id: 'am-txt-type',
    group: 'text',
    nameTh: 'พิมพ์ดีด + เคอร์เซอร์',
    nameEn: 'Typewriter Reveal',
    descTh: 'ข้อความค่อย ๆ พิมพ์ทีละตัวพร้อมขีดกะพริบ',
    agentTerm: 'Typewriter Character Reveal + Blinking Caret',
    anatomy: 'Char Step · Blink Cursor',
  },
  {
    id: 'am-txt-mask',
    group: 'text',
    nameTh: 'เปิดม่านตัวอักษร',
    nameEn: 'Line Mask Reveal',
    descTh: 'ข้อความโผล่ขึ้นจากเส้นตัดแนวนอน สไตล์ Editorial',
    agentTerm: 'Overflow-Hidden Line Mask Reveal',
    anatomy: 'Clip Line · Y +110% → 0',
  },
  {
    id: 'am-txt-underline',
    group: 'text',
    nameTh: 'ขีดเส้นใต้ไหลออก',
    nameEn: 'Editorial Underline',
    descTh: 'เส้นใต้สีเด่นวิ่งขีดเน้นใต้คำสำคัญ',
    agentTerm: 'Animated Stroke Underline (ScaleX)',
    anatomy: 'Stroke ScaleX 0 → 1',
  },
  {
    id: 'am-txt-scramble',
    group: 'text',
    nameTh: 'ถอดรหัสตัวอักษร',
    nameEn: 'Text Scramble Decode',
    descTh: 'สุ่มตัวอักษรแล้วล็อกเป็นคำจริง สาย Tech / AI',
    agentTerm: 'Cyberpunk Text Scramble Decode',
    anatomy: 'Glyph Cycle → Lock',
  },

  // === 3. TIMING CURVES (4) ===
  {
    id: 'am-spring',
    group: 'timing',
    nameTh: 'เด้งสปริง',
    nameEn: 'Spring Overshoot',
    descTh: 'เลยจุดหมายนิดหน่อยแล้วดีดกลับ มีน้ำหนัก',
    agentTerm: 'Spring Physics (stiffness 300, damping 14)',
    anatomy: 'Overshoot + Settle',
    mapsToTiming: 'spring',
  },
  {
    id: 'am-smooth',
    group: 'timing',
    nameTh: 'นุ่มนวลหรูหรา',
    nameEn: 'Expo Ease-Out',
    descTh: 'ออกตัวไวแล้วค่อย ๆ ชะลอหยุดนิ่งแบบ Apple',
    agentTerm: 'Cubic-Bezier Expo Ease-Out (0.16, 1, 0.3, 1)',
    anatomy: 'Fast Start → Soft Brake',
    mapsToTiming: 'smooth',
  },
  {
    id: 'am-snap',
    group: 'timing',
    nameTh: 'ฉับไวตัดคม',
    nameEn: 'Fast Snap',
    descTh: 'จบในเสี้ยววินาที กระชับไม่ยืดเยื้อ',
    agentTerm: 'Fast Snap Timing (180ms–240ms)',
    anatomy: '180ms · High Velocity',
    mapsToTiming: 'snap',
  },
  {
    id: 'am-anticipate',
    group: 'timing',
    nameTh: 'ถอยตั้งหลักก่อนพุ่ง',
    nameEn: 'Anticipation Pull',
    descTh: 'ถอยหลังนิดนึงก่อนดีดพุ่งไปข้างหน้า แบบ Pixar',
    agentTerm: 'Anticipation Back-In Easing (0.68, -0.55, 0.27, 1.55)',
    anatomy: 'Pull Back → Launch',
  },

  // === 4. IDLE / AMBIENT (4) ===
  {
    id: 'am-float',
    group: 'idle',
    nameTh: 'ลอยขึ้นลง',
    nameEn: 'Gentle Float',
    descTh: 'ลอยตัวขึ้นลงเบา ๆ ต่อเนื่องไม่หยุดนิ่ง',
    agentTerm: 'Continuous Float Loop (±8px Sine)',
    anatomy: 'Y ±8px · EaseInOut Loop',
    mapsToIdle: 'float',
  },
  {
    id: 'am-slow-zoom',
    group: 'idle',
    nameTh: 'ซูมช้าภาพยนตร์',
    nameEn: 'Ken Burns Zoom',
    descTh: 'ค่อย ๆ ขยายภาพนิ่งช้า ๆ ให้ภาพมีชีวิต',
    agentTerm: 'Ken Burns Slow Scale (1.0→1.12x)',
    anatomy: 'Scale 1 → 1.12x · Slow',
    mapsToIdle: 'slowZoom',
  },
  {
    id: 'am-tilt',
    group: 'idle',
    nameTh: 'โยกเอียงเบา ๆ',
    nameEn: 'Micro Wiggle',
    descTh: 'โยกเอียงซ้ายขวาเล็กน้อย สไตล์สติกเกอร์',
    agentTerm: 'Micro Wiggle Loop (±4°)',
    anatomy: 'Rotate ±4° · Loop',
    mapsToIdle: 'tilt',
  },
  {
    id: 'am-pulse-glow',
    group: 'idle',
    nameTh: 'ชีพจรเรืองแสง',
    nameEn: 'Ambient Glow Pulse',
    descTh: 'ขอบแสงหายใจเข้าออกเบา ๆ ดึงสายตา',
    agentTerm: 'Box-Shadow Ambient Glow Pulse',
    anatomy: 'Glow Radius 8px ↔ 26px',
  },

  // === 5. SCENE TRANSITIONS (6) ===
  {
    id: 'am-tr-whip',
    group: 'transition',
    nameTh: 'Whip Pan สะบัดเบลอ',
    nameEn: 'Whip Pan Blur',
    descTh: 'สะบัดฉาก A ออกแล้วดึงฉาก B เข้าพร้อมเบลอ',
    agentTerm: 'Whip Pan Transition + Directional Motion Blur',
    anatomy: 'Scene A→B · X Pan + Blur',
  },
  {
    id: 'am-tr-zoom',
    group: 'transition',
    nameTh: 'Cross Zoom พุ่งทะลุ',
    nameEn: 'Cross Zoom Punch',
    descTh: 'ซูมพุ่งเข้าฉากแรกจนเต็มจอแล้วตัดเข้าฉากสอง',
    agentTerm: 'Cross Zoom Through Transition',
    anatomy: 'A Scale 2.6× → B Scale 1×',
  },
  {
    id: 'am-tr-wipe',
    group: 'transition',
    nameTh: 'Mask Wipe ปาดเปิด',
    nameEn: 'Clip-Path Wipe',
    descTh: 'ปาดม่านเปิดฉากใหม่ทับฉากเก่าจากซ้ายไปขวา',
    agentTerm: 'Linear Clip-Path Wipe Reveal',
    anatomy: 'Inset(0 100%→0% 0 0)',
  },
  {
    id: 'am-tr-glitch',
    group: 'transition',
    nameTh: 'Glitch Cut แยกสี',
    nameEn: 'RGB Glitch Cut',
    descTh: 'ตัดเปลี่ยนฉากแบบแยกสีแดง-ฟ้ากระตุกสั้น',
    agentTerm: 'RGB Chromatic Aberration Glitch Cut',
    anatomy: 'Skew + RGB Split Offset',
  },
  {
    id: 'am-tr-iris',
    group: 'transition',
    nameTh: 'วงกลมเปิดฉาก',
    nameEn: 'Circular Iris Reveal',
    descTh: 'เปิดฉากใหม่ขยายออกเป็นวงกลมจากกลางจอ',
    agentTerm: 'Circular Clip-Path Iris Reveal (0%→120%)',
    anatomy: 'Circle(0% → 120%)',
  },
  {
    id: 'am-tr-split',
    group: 'transition',
    nameTh: 'เปิดม่านแยกซ้ายขวา',
    nameEn: 'Split Curtain Cut',
    descTh: 'ฉากเก่าแยกออกซ้าย-ขวาเผยฉากใหม่ตรงกลาง',
    agentTerm: 'Split-Screen Curtain Reveal',
    anatomy: 'Left -100% · Right +100%',
  },

  // === 6. DATA & CALLOUTS (5) ===
  {
    id: 'am-co-counter',
    group: 'callout',
    nameTh: 'ตัวเลขวิ่ง 0→100K',
    nameEn: 'Stat Counter',
    descTh: 'ตัวเลขนับวิ่งขึ้นจริงแบบ Ease-Out โชว์สถิติ',
    agentTerm: 'Animated Ease-Out Number Counter',
    anatomy: '0 → 100,000 · Cubic Out',
  },
  {
    id: 'am-co-arrow',
    group: 'callout',
    nameTh: 'ลูกศรชี้จุดโฟกัส',
    nameEn: 'Pointer Callout',
    descTh: 'ป้ายลูกศรเด้งชี้พร้อมวงแหวนกระพริบเน้นจุด',
    agentTerm: 'Animated Callout Pointer + Target Ring',
    anatomy: 'Bounce X + Pulse Ring',
  },
  {
    id: 'am-co-title',
    group: 'callout',
    nameTh: 'Hook Title กลางจอ',
    nameEn: 'Chapter Title Card',
    descTh: 'การ์ดหัวข้อเปิดตอนพร้อมเส้นแบ่งวิ่งขยายออก',
    agentTerm: 'Chapter Title Card + Center Divider ScaleX',
    anatomy: 'Divider ScaleX 0 → 1',
  },
  {
    id: 'am-co-cta',
    group: 'callout',
    nameTh: 'ปุ่ม CTA แสงวิ้ง',
    nameEn: 'Shimmer CTA Pill',
    descTh: 'ปุ่มกดติดตามพร้อมลำแสง Shimmer วิ่งพาด',
    agentTerm: 'CTA Pill + Diagonal Shimmer Sweep',
    anatomy: 'Light Sweep -130% → 220%',
  },
  {
    id: 'am-co-bar',
    group: 'callout',
    nameTh: 'กราฟแท่งวิ่งขึ้น',
    nameEn: 'Bar Chart Grow',
    descTh: 'แท่งเปรียบเทียบข้อมูลวิ่งสูงขึ้นเรียงลำดับ',
    agentTerm: 'Staggered Bar Chart ScaleY Reveal',
    anatomy: '3 Bars · Stagger ScaleY',
  },

  // === 7. CAMERA MOTION (5) ===
  {
    id: 'am-cam-punch',
    group: 'camera',
    nameTh: 'Punch-In ซูมเน้นคำ',
    nameEn: 'Jump-Cut Punch-In',
    descTh: 'ตัดซูมเข้า 1.2x ทันทีจังหวะคำสำคัญ (สูตร Ali Abdaal)',
    agentTerm: 'Hard Jump-Cut Punch-In (1.0x→1.2x)',
    anatomy: '0ms Cut · Scale 1→1.22×',
  },
  {
    id: 'am-cam-dolly',
    group: 'camera',
    nameTh: 'Dolly Push ซูมคืบหน้า',
    nameEn: 'Slow Dolly Push-In',
    descTh: 'กล้องค่อย ๆ ดันเข้าหาตัวแบบช้า ๆ สร้างอารมณ์',
    agentTerm: 'Linear Slow Dolly Push-In (1.0→1.2x)',
    anatomy: 'Linear Scale 1 → 1.22×',
  },
  {
    id: 'am-cam-shake',
    group: 'camera',
    nameTh: 'Handheld สั่นธรรมชาติ',
    nameEn: 'Subtle Handheld',
    descTh: 'กล้องขยับเล็กน้อยเหมือนถือถ่ายจริง ไม่นิ่งแข็ง',
    agentTerm: 'Organic Handheld Camera Drift',
    anatomy: 'Micro X/Y ±2px · Rotate ±1°',
  },
  {
    id: 'am-cam-crash',
    group: 'camera',
    nameTh: 'Crash Zoom กระแทกเข้า',
    nameEn: 'Crash Zoom Impact',
    descTh: 'ซูมกระแทกเข้าเร็วมากพร้อมแรงสั่น ใช้จังหวะพีค',
    agentTerm: 'Fast Crash Zoom + Impact Shake',
    anatomy: '180ms Scale 1.4× + Shake',
  },
  {
    id: 'am-cam-tilt3d',
    group: 'camera',
    nameTh: 'เอียงมุมกล้อง 3D',
    nameEn: '3D Perspective Pan',
    descTh: 'บิดมุมมองหน้าจอเป็น 3 มิติ โชว์แอปหรือหน้าเว็บ',
    agentTerm: '3D Perspective RotateY Pan (800px)',
    anatomy: 'RotateY ±18° · Perspective',
  },

  // === 8. OVERLAYS & ACCENTS (4) ===
  {
    id: 'am-ov-spotlight',
    group: 'overlay',
    nameTh: 'ไฟสปอตไลต์หรี่พื้น',
    nameEn: 'Spotlight Dim Focus',
    descTh: 'หรี่ฉากหลังมืดลงแล้วสาดไฟวงกลมเน้นวัตถุเดียว',
    agentTerm: 'Radial Spotlight Mask + Backdrop Dim',
    anatomy: 'Dim 70% + Radial Beam',
  },
  {
    id: 'am-ov-progress',
    group: 'overlay',
    nameTh: 'แถบเวลาวิ่งด้านบน',
    nameEn: 'Retention Progress Bar',
    descTh: 'เส้นความคืบหน้าวิ่งตามเวลาคลิป ช่วยดึงคนดูจบ',
    agentTerm: 'Top Video Retention Progress Bar',
    anatomy: 'Width 0% → 100% · Linear',
  },
  {
    id: 'am-ov-notify',
    group: 'overlay',
    nameTh: 'แจ้งเตือนเด้งมุมจอ',
    nameEn: 'iOS Toast Drop-In',
    descTh: 'การ์ดแจ้งเตือนเด้งลงจากขอบบนแบบมือถือจริง',
    agentTerm: 'iOS Notification Banner Spring Drop',
    anatomy: 'Y -100% → 0 · Spring',
  },
  {
    id: 'am-ov-flash',
    group: 'overlay',
    nameTh: 'แฟลชสว่างตัดจังหวะ',
    nameEn: 'Camera Flash Impact',
    descTh: 'แสงแฟลชขาววาบเสี้ยววิ ใช้เน้นจังหวะเปลี่ยนภาพ',
    agentTerm: 'White Exposure Flash Impact (120ms)',
    anatomy: 'Flash Opacity 0→0.9→0',
  },
];
