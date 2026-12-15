import type { EntranceId, TimingId, IdleId } from '../types/combo';

export type AtomicGroup = 'entrance' | 'timing' | 'idle' | 'transition' | 'callout' | 'camera';

export interface AtomicMotionItem {
  id: string;
  group: AtomicGroup;
  nameTh: string;
  nameEn: string;
  descTh: string;
  agentTerm: string;
  /** Optional mapping into ComboMotionConfig when dropped into the Mixing Pot */
  mapsToEntrance?: EntranceId;
  mapsToTiming?: TimingId;
  mapsToIdle?: IdleId;
}

export const ATOMIC_GROUP_META: readonly { id: 'all' | AtomicGroup; labelTh: string }[] = [
  { id: 'all', labelTh: 'ทั้งหมด (24)' },
  { id: 'entrance', labelTh: 'เปิดตัว' },
  { id: 'timing', labelTh: 'จังหวะ' },
  { id: 'idle', labelTh: 'ขยับต่อ' },
  { id: 'transition', labelTh: 'ทรานซิชัน' },
  { id: 'callout', labelTh: 'ตัวเลข & Callout' },
  { id: 'camera', labelTh: 'จังหวะกล้อง' },
];

export const ATOMIC_MOTIONS: readonly AtomicMotionItem[] = [
  // Entrance (6)
  { id: 'am-fade', group: 'entrance', nameTh: 'เฟดเข้า', nameEn: 'Fade In', descTh: 'ค่อย ๆ ชัดขึ้นจากโปร่งใส', agentTerm: 'Opacity Fade In (0→1)', mapsToEntrance: 'fadeIn' },
  { id: 'am-slide-up', group: 'entrance', nameTh: 'สไลด์ขึ้น', nameEn: 'Slide Up', descTh: 'เลื่อนขึ้นจากด้านล่าง', agentTerm: 'TranslateY Slide Up', mapsToEntrance: 'slideUp' },
  { id: 'am-slide-side', group: 'entrance', nameTh: 'สไลด์ข้าง', nameEn: 'Slide Side', descTh: 'เลื่อนพุ่งเข้ามาจากด้านข้าง', agentTerm: 'TranslateX Slide In', mapsToEntrance: 'slideLeft' },
  { id: 'am-scale-up', group: 'entrance', nameTh: 'ขยายเข้า', nameEn: 'Scale Up', descTh: 'ขยายจากเล็กมาขนาดจริง', agentTerm: 'Scale Pop-Up (0.55→1)', mapsToEntrance: 'scaleUp' },
  { id: 'am-rotate', group: 'entrance', nameTh: 'หมุนเข้า', nameEn: 'Rotate In', descTh: 'เอียงหมุนกลับเข้าองศาตรง', agentTerm: 'Rotate Entrance (-10°→0°)', mapsToEntrance: 'rotateIn' },
  { id: 'am-blur', group: 'entrance', nameTh: 'เบลอชัด', nameEn: 'Blur Clear', descTh: 'จากเบลอค่อย ๆ โฟกัสคมชัด', agentTerm: 'Gaussian Blur-to-Sharp', mapsToEntrance: 'blurIn' },

  // Timing (3)
  { id: 'am-spring', group: 'timing', nameTh: 'เด้งสปริง', nameEn: 'Spring Overshoot', descTh: 'เลยจุดหมายนิดหน่อยแล้วเด้งกลับ', agentTerm: 'Spring Physics (stiffness 300, damping 14)', mapsToTiming: 'spring' },
  { id: 'am-smooth', group: 'timing', nameTh: 'นุ่มนวล', nameEn: 'Smooth Ease-Out', descTh: 'เข้าเร็วแล้วค่อย ๆ ชะลอหยุดนิ่ง', agentTerm: 'Cubic-Bezier Ease-Out (0.16, 1, 0.3, 1)', mapsToTiming: 'smooth' },
  { id: 'am-snap', group: 'timing', nameTh: 'ฉับไว', nameEn: 'Fast Snap', descTh: 'จบไวกระชับ สไตล์คลิปสั้น', agentTerm: 'Fast Snap Timing (240ms)', mapsToTiming: 'snap' },

  // Idle (3)
  { id: 'am-float', group: 'idle', nameTh: 'ลอยขึ้นลง', nameEn: 'Gentle Float', descTh: 'ลอยตัวขึ้นลงเบา ๆ ต่อเนื่อง', agentTerm: 'Continuous Float Loop (±8px)', mapsToIdle: 'float' },
  { id: 'am-slow-zoom', group: 'idle', nameTh: 'ซูมช้า ๆ', nameEn: 'Ken Burns Zoom', descTh: 'ค่อย ๆ ขยายช้า ๆ แบบภาพยนตร์', agentTerm: 'Ken Burns Slow Scale (1→1.08x)', mapsToIdle: 'slowZoom' },
  { id: 'am-tilt', group: 'idle', nameTh: 'เอียงเบา ๆ', nameEn: 'Micro Tilt', descTh: 'โยกเอียงซ้ายขวาเล็กน้อย', agentTerm: 'Micro Wiggle Loop (±2°)', mapsToIdle: 'tilt' },

  // Scene Transitions (4)
  { id: 'am-tr-whip', group: 'transition', nameTh: 'Whip Pan สะบัดเบลอ', nameEn: 'Whip Pan Blur', descTh: 'สะบัดเปลี่ยนฉากไวพร้อมโมชันเบลอ', agentTerm: 'Whip Pan Transition + Motion Blur' },
  { id: 'am-tr-zoom', group: 'transition', nameTh: 'Cross Zoom พุ่งทะลุ', nameEn: 'Cross Zoom Punch', descTh: 'ซูมพุ่งเข้าฉากแรกแล้วตัดเข้าฉากสอง', agentTerm: 'Cross Zoom Cut Transition' },
  { id: 'am-tr-wipe', group: 'transition', nameTh: 'Mask Wipe ปาดเปิด', nameEn: 'Clip-Path Wipe', descTh: 'ปาดม่านเปิดฉากใหม่จากซ้ายไปขวา', agentTerm: 'Clip-Path Wipe Reveal' },
  { id: 'am-tr-glitch', group: 'transition', nameTh: 'Glitch Cut แยกสี', nameEn: 'RGB Glitch Cut', descTh: 'ตัดเปลี่ยนฉากแบบแยกสี RGB กระตุกสั้น', agentTerm: 'RGB Chromatic Glitch Transition' },

  // Data & Callouts (4)
  { id: 'am-co-counter', group: 'callout', nameTh: 'ตัวเลขวิ่ง 0→100K', nameEn: 'Stat Counter', descTh: 'ตัวเลขนับวิ่งขึ้นอย่างลื่นไหล โชว์ยอดวิว/สถิติ', agentTerm: 'Animated Number Counter (Ease-Out)' },
  { id: 'am-co-arrow', group: 'callout', nameTh: 'ลูกศรชี้จุดโฟกัส', nameEn: 'Pointer Callout', descTh: 'ป้ายลูกศรเด้งชี้เน้นจุดสำคัญบนจอ', agentTerm: 'Animated Callout Pointer + Pulse' },
  { id: 'am-co-title', group: 'callout', nameTh: 'Hook Title กลางจอ', nameEn: 'Chapter Title Card', descTh: 'การ์ดหัวข้อเปิดตอนพร้อมเส้นแบ่งวิ่งออก', agentTerm: 'Chapter Title + Expanding Divider' },
  { id: 'am-co-cta', group: 'callout', nameTh: 'ปุ่ม Subscribe / CTA', nameEn: 'Floating CTA Pill', descTh: 'ปุ่มกดติดตามเด้งขึ้นพร้อมแสงวิ้ง', agentTerm: 'Spring CTA Pill + Shimmer Sweep' },

  // Camera Motion (4)
  { id: 'am-cam-punch', group: 'camera', nameTh: 'Punch-In ซูมเน้นจังหวะ', nameEn: 'Punch-In Zoom', descTh: 'ตัดซูมเข้า 1.15x ทันทีเพื่อเน้นคำพูด (สูตร Ali Abdaal)', agentTerm: 'Jump-Cut Punch-In (1.0x→1.16x)' },
  { id: 'am-cam-dolly', group: 'camera', nameTh: 'Dolly Push ซูมคืบหน้า', nameEn: 'Slow Dolly Push-In', descTh: 'กล้องค่อย ๆ ดันเข้าหาตัวแบบช้า ๆ สร้างอารมณ์', agentTerm: 'Linear Slow Dolly Push-In' },
  { id: 'am-cam-shake', group: 'camera', nameTh: 'Handheld สั่นธรรมชาติ', nameEn: 'Subtle Handheld', descTh: 'ขยับกล้องเล็กน้อยเหมือนถือถ่ายจริง ไม่นิ่งแข็ง', agentTerm: 'Micro Handheld Camera Drift' },
  { id: 'am-cam-crash', group: 'camera', nameTh: 'Crash Zoom กระแทกเข้า', nameEn: 'Crash Zoom Impact', descTh: 'ซูมกระแทกเข้าเร็วมากพร้อมสั่นสั้น ๆ ใช้จังหวะพีค', agentTerm: 'Fast Crash Zoom + Impact Shake' },
];
