import type { EntranceId, TimingId, IdleId } from '../types/combo';

export type AtomicGroup =
  | 'position'
  | 'scale'
  | 'rotation'
  | 'filter'
  | 'mask'
  | 'timing'
  | 'text'
  | 'loop'
  | 'data'
  | 'camera';

export interface AtomicMotionItem {
  id: string;
  group: AtomicGroup;
  nameTh: string;
  nameEn: string;
  descTh: string;
  agentTerm: string;
  anatomy: string;
  mapsToEntrance?: EntranceId;
  mapsToTiming?: TimingId;
  mapsToIdle?: IdleId;
}

export const ATOMIC_GROUP_META: readonly { id: 'all' | AtomicGroup; labelTh: string; nameEn: string }[] = [
  { id: 'all', labelTh: 'ทั้งหมด (81)', nameEn: 'All (81)' },
  { id: 'position', labelTh: 'ตำแหน่ง & เลื่อน (6)', nameEn: 'Position & Slide (6)' },
  { id: 'scale', labelTh: 'ขนาด & ซูม (6)', nameEn: 'Scale & Zoom (6)' },
  { id: 'rotation', labelTh: 'หมุน & 3D (7)', nameEn: 'Rotation & 3D (7)' },
  { id: 'filter', labelTh: 'โปร่งใส & ฟิลเตอร์ (8)', nameEn: 'Opacity & Filter (8)' },
  { id: 'mask', labelTh: 'ปาดม่าน & Mask (7)', nameEn: 'Mask & Wipe (7)' },
  { id: 'timing', labelTh: 'จังหวะ & เฟรมเรต (9)', nameEn: 'Timing & FPS (9)' },
  { id: 'text', labelTh: 'ตัวอักษร (10)', nameEn: 'Kinetic Text (10)' },
  { id: 'loop', labelTh: 'ขยับวน & ดึงสายตา (9)', nameEn: 'Loops & Attention (9)' },
  { id: 'data', labelTh: 'เส้น SVG & ตัวเลข (9)', nameEn: 'SVG & Data (9)' },
  { id: 'camera', labelTh: 'กล้อง & แสง (10)', nameEn: 'Camera & Light (10)' },
];

/** 81 pstack-audited, zero-slop pure atomic motion primitives */
export const ATOMIC_MOTIONS: readonly AtomicMotionItem[] = [
  // === 1. POSITION & SLIDE (6) ===
  { id: 'am-slide-up', group: 'position', nameTh: 'สไลด์เลื่อนเข้า', nameEn: 'Slide In (Translate)', descTh: 'เลื่อนตำแหน่งเข้าเป้าตามแกน X/Y (ไม่เฟด)', agentTerm: 'Translate Slide In (X/Y Param)', anatomy: 'Translate Y/X → 0', mapsToEntrance: 'slideUp' },
  { id: 'am-slide-mask', group: 'position', nameTh: 'สไลด์โผล่จากขอบ Mask', nameEn: 'Masked Slide', descTh: 'เลื่อนพ้นขอบกรอบ Overflow-Hidden แบบคมกริบ', agentTerm: 'Overflow-Hidden Masked Slide', anatomy: 'Clip Box · Translate → 0', mapsToEntrance: 'slideLeft' },
  { id: 'am-pos-diag', group: 'position', nameTh: 'พุ่งเข้าแนวทแยง', nameEn: 'Diagonal Enter', descTh: 'เลื่อนเข้าพร้อมกันทั้งแกน X และ Y ในมุม 45°', agentTerm: 'Diagonal Vector Entrance (X+Y)', anatomy: 'X -80px · Y +60px → 0' },
  { id: 'am-pos-arc', group: 'position', nameTh: 'เคลื่อนที่วิถีโค้ง', nameEn: 'Arc Curved Path', descTh: 'เคลื่อนที่โค้งเป็นเส้น Bezier แทนเส้นตรงแข็ง ๆ', agentTerm: 'Curved MotionPath Arc', anatomy: 'Quadratic Bezier Path' },
  { id: 'am-pos-stagger', group: 'position', nameTh: 'เรียงคิวเข้าทีละชิ้น', nameEn: 'Stagger List Slide', descTh: 'วัตถุหลายชิ้นเลื่อนเข้าไล่หลังกันทีละ 90ms', agentTerm: 'Staggered Entrance (90ms Delay)', anatomy: '3+ Items · Delay 90ms' },
  { id: 'am-pos-parallax', group: 'position', nameTh: 'เลื่อนต่างระดับความลึก', nameEn: 'Parallax Depth Offset', descTh: 'ชั้นหน้าขยับเร็วกว่าชั้นหลังสร้างมิติตื้นลึก', agentTerm: 'Multi-Layer Parallax Depth', anatomy: 'FG 1.4× · BG 0.4×' },

  // === 2. SCALE & ZOOM (6) ===
  { id: 'am-scale-up', group: 'scale', nameTh: 'ขยายป๊อปเข้า', nameEn: 'Scale Pop', descTh: 'ขยายจากเล็กมาขนาดจริง (Scale ล้วน ไม่เฟด)', agentTerm: 'Scale Pop-In (0.4→1.06→1)', anatomy: 'Scale 0.4 → 1.06 → 1', mapsToEntrance: 'scaleUp' },
  { id: 'am-scale-down', group: 'scale', nameTh: 'กระแทกลงจากใหญ่', nameEn: 'Scale Down Settle', descTh: 'เริ่มจากขนาดใหญ่ 1.6x แล้วหดกระแทกลงตำแหน่งจริง', agentTerm: 'Scale Down Slam (1.6→1)', anatomy: 'Scale 1.6 → 1.0' },
  { id: 'am-scale-squash', group: 'scale', nameTh: 'ยืดหยุ่นแบบการ์ตูน', nameEn: 'Squash & Stretch', descTh: 'บีบแบนแล้วยืดตัวออกรักษาปริมาตรแบบแอนิเมชัน', agentTerm: 'Squash & Stretch (ScaleX/ScaleY)', anatomy: 'ScaleX 1.25 · ScaleY 0.75' },
  { id: 'am-slow-zoom', group: 'scale', nameTh: 'ซูมช้าภาพยนตร์', nameEn: 'Ken Burns Slow Scale', descTh: 'ค่อย ๆ ขยายภาพนิ่งช้า ๆ ให้ภาพมีชีวิต', agentTerm: 'Ken Burns Slow Scale (1.0→1.16x)', anatomy: 'Scale 1 → 1.16× · Slow', mapsToIdle: 'slowZoom' },
  { id: 'am-scale-pulse', group: 'scale', nameTh: 'ขยายตามจังหวะชีพจร', nameEn: 'Pulse Beat', descTh: 'ขยายหดเป็นจังหวะสม่ำเสมอเน้นปุ่มหรือจุดเด่น', agentTerm: 'Rhythmic Scale Pulse (1→1.12→1)', anatomy: 'Scale 1 ↔ 1.12 Loop' },
  { id: 'am-scale-axis', group: 'scale', nameTh: 'ยืดออกแกนเดียว', nameEn: 'Axis ScaleX / ScaleY', descTh: 'ยืดเส้นหรือแท่งจากจุดยึดขอบเดียว (Origin)', agentTerm: 'Single-Axis Scale (Origin Edge)', anatomy: 'ScaleX/Y 0 → 1' },

  // === 3. ROTATION & 3D (7) ===
  { id: 'am-rotate', group: 'rotation', nameTh: 'หมุนเอียงเข้าตรง', nameEn: 'Rotate In', descTh: 'หมุนจากมุมเอียงกลับเข้า 0° (Rotate ล้วน)', agentTerm: 'Rotate Entrance (-20°→0°)', anatomy: 'Rotate -20° → 0°', mapsToEntrance: 'rotateIn' },
  { id: 'am-rot-flip3d', group: 'rotation', nameTh: 'พลิกการ์ด 3 มิติ', nameEn: '3D Flip Card', descTh: 'พลิกวัตถุกลับด้าน 180° บนแกน X หรือ Y', agentTerm: '3D Card Flip (RotateY 180°)', anatomy: 'Perspective · RotateY 180°' },
  { id: 'am-rot-tilt3d', group: 'rotation', nameTh: 'เอียงมุมมอง 3 มิติ', nameEn: 'Perspective 3D Tilt', descTh: 'บิดระนาบภาพเอียง 3 มิติโชว์หน้าจอหรือการ์ด', agentTerm: 'Perspective Tilt (RotateY ±20°)', anatomy: 'Perspective 500px · ±20°' },
  { id: 'am-rot-cube', group: 'rotation', nameTh: 'หมุนลูกบาศก์ 90°', nameEn: '3D Cube Turn', descTh: 'หมุนเปลี่ยนด้าน 90° เหมือนกล่องลูกบาศก์ 3D', agentTerm: '3D Cube 90° Face Rotation', anatomy: 'Origin Edge · RotateY 90°' },
  { id: 'am-rot-swing', group: 'rotation', nameTh: 'แกว่งลูกตุ้ม', nameEn: 'Swing Pendulum', descTh: 'แขวนจากขอบบนแล้วแกว่งไปมาจนหยุดนิ่ง', agentTerm: 'Top-Origin Pendulum Swing', anatomy: 'Origin Top · ±14° Decay' },
  { id: 'am-rot-hinge', group: 'rotation', nameTh: 'หลุดบานพับร่วง', nameEn: 'Hinge Drop', descTh: 'หมุนห้อยจากมุมซ้ายบนแล้วร่วงลงแบบบานพับหลุด', agentTerm: 'Corner Hinge Drop Exit', anatomy: 'Origin Top-Left · 75° Drop' },
  { id: 'am-rot-roll', group: 'rotation', nameTh: 'กลิ้งหมุนเข้าเฟรม', nameEn: 'Roll In', descTh: 'กลิ้งหมุน 360° พร้อมเลื่อนเข้าจุดหยุด', agentTerm: 'Roll-In (TranslateX + Rotate 360°)', anatomy: 'X -100px · Rotate -180°→0' },

  // === 4. OPACITY, BLUR & FILTER (8) ===
  { id: 'am-fade', group: 'filter', nameTh: 'เฟดโปร่งใส', nameEn: 'Opacity Fade', descTh: 'เปลี่ยนความโปร่งใสจาก 0 เป็น 1 (Opacity ล้วน)', agentTerm: 'Opacity Fade (0→1)', anatomy: 'Opacity 0 → 1', mapsToEntrance: 'fadeIn' },
  { id: 'am-blur', group: 'filter', nameTh: 'เบลอโฟกัสชัด', nameEn: 'Gaussian Rack Focus', descTh: 'ดึงจากเบลอ 8px เข้าโฟกัสคมชัด 0px เหมือนเลนส์กล้อง', agentTerm: 'Gaussian Blur Rack Focus (8px→0)', anatomy: 'Blur 8px → 0px', mapsToEntrance: 'blurIn' },
  { id: 'am-flt-mblur', group: 'filter', nameTh: 'โมชันเบลอทิศทาง', nameEn: 'Directional Motion Blur', descTh: 'ใส่ความเบลอช่วงเคลื่อนที่เร็วให้ภาพดูมีสปีด', agentTerm: 'Directional Motion Blur Streak', anatomy: 'Speed Blur 6px → 0px' },
  { id: 'am-flt-contrast', group: 'filter', nameTh: 'เร่งคอนทราสต์กระแทก', nameEn: 'Contrast Pop', descTh: 'ดีดคอนทราสต์และความสว่างขึ้นสั้น ๆ เน้นจังหวะสำคัญ', agentTerm: 'Contrast & Brightness Pop Filter', anatomy: 'Contrast 1 → 1.6 → 1' },
  { id: 'am-flt-gray', group: 'filter', nameTh: 'ขาวดำเปลี่ยนเป็นสี', nameEn: 'Grayscale-to-Color', descTh: 'ภาพเริ่มจากขาวดำแล้วค่อย ๆ คืนสีสดเต็มที่', agentTerm: 'Grayscale(100%→0%) Color Reveal', anatomy: 'Grayscale 1 → 0' },
  { id: 'am-flt-dim', group: 'filter', nameTh: 'หรี่ฉากหลังมืดลง', nameEn: 'Backdrop Dim', descTh: 'ลดความสว่างฉากหลังลง 70% เพื่อดันวัตถุด้านหน้า', agentTerm: 'Backdrop Dim Overlay (0→0.72)', anatomy: 'BG Dim 72% Focus' },
  { id: 'am-flt-glow', group: 'filter', nameTh: 'ขอบแสงฮาโลเรือง', nameEn: 'Glow Halo', descTh: 'ส่องแสงฟุ้งรอบขอบวัตถุให้ลอยเด่นจากพื้นมืด', agentTerm: 'Drop-Shadow / Box-Shadow Glow Halo', anatomy: 'Glow 0 → 28px Cyan' },
  { id: 'am-flt-rgb', group: 'filter', nameTh: 'แยกสี RGB กระตุก', nameEn: 'Chromatic RGB Split', descTh: 'แยกช่องสีแดง-ฟ้าออกข้างละ 4px สไตล์ Glitch', agentTerm: 'RGB Chromatic Aberration Split', anatomy: 'Red -4px · Cyan +4px' },

  // === 5. CLIP-PATH & MASK REVEAL (7) ===
  { id: 'am-tr-wipe', group: 'mask', nameTh: 'ปาดม่านเส้นตรง', nameEn: 'Linear Wipe', descTh: 'เปิดเผยภาพหรือฉากใหม่ด้วยเส้นตัดตรงตามทิศที่เลือก', agentTerm: 'Clip-Path Linear Inset Wipe', anatomy: 'Inset(0 100%→0% 0 0)' },
  { id: 'am-msk-diag', group: 'mask', nameTh: 'ปาดม่านเฉียง', nameEn: 'Diagonal Slash Wipe', descTh: 'ตัดเฉียง 45° ปาดเปิดภาพใหม่แบบคลิปกีฬา/โฆษณา', agentTerm: 'Diagonal Polygon Clip-Path Wipe', anatomy: 'Polygon 45° Slash' },
  { id: 'am-msk-iris', group: 'mask', nameTh: 'วงกลมขยายเปิดฉาก', nameEn: 'Circular Iris Reveal', descTh: 'ขยายหน้ากากวงกลมจากกลางจอ 0%→100%', agentTerm: 'Circular Clip-Path Iris (0%→100%)', anatomy: 'Circle(0% → 100%)' },
  { id: 'am-msk-split', group: 'mask', nameTh: 'เปิดม่านแยกกลาง', nameEn: 'Center Split Curtain', descTh: 'ผ่าครึ่งฉากแยกซ้าย-ขวาเปิดภาพด้านใน', agentTerm: 'Center Split Curtain Reveal', anatomy: 'Left -100% · Right +100%' },
  { id: 'am-msk-inset', group: 'mask', nameTh: 'กรอบสี่เหลี่ยมขยายออก', nameEn: 'Inset Box Expand', descTh: 'เปิดภาพจากกรอบสี่เหลี่ยมเล็กกลางจอขยายจนเต็ม', agentTerm: 'Clip-Path Inset Box Expand', anatomy: 'Inset(35%→0% Round)' },
  { id: 'am-msk-torn', group: 'mask', nameTh: 'ขอบกระดาษฉีก Vox', nameEn: 'Torn Paper Mask', descTh: 'เปิดภาพผ่านขอบกระดาษฉีกแบบคอลลาจทำมือ', agentTerm: 'Torn-Paper Edge Collage Reveal', anatomy: 'Jagged Edge · Paper Layer' },
  { id: 'am-msk-spot', group: 'mask', nameTh: 'หน้ากากไฟสปอตไลต์', nameEn: 'Radial Spotlight Mask', descTh: 'ส่องลำแสงวงกลมเน้นจุดเดียวท่ามกลางความมืด', agentTerm: 'Radial Gradient Spotlight Mask', anatomy: 'Radial Beam 24%→65%' },

  // === 6. TIMING, EASING & FRAME RATE (9) ===
  { id: 'am-smooth', group: 'timing', nameTh: 'นุ่มนวลแบบ Apple', nameEn: 'Expo Ease-Out', descTh: 'ออกตัวไวแล้วค่อย ๆ ชะลอหยุดอย่างนุ่มนวล', agentTerm: 'Cubic-Bezier Expo Ease-Out (0.16, 1, 0.3, 1)', anatomy: 'Fast Start → Soft Brake', mapsToTiming: 'smooth' },
  { id: 'am-snap', group: 'timing', nameTh: 'ฉับไวตัดคม 180ms', nameEn: 'Fast Snap', descTh: 'เคลื่อนที่จบในเสี้ยววินาที กระชับไม่ยืดเยื้อ', agentTerm: 'Fast Snap Timing (180ms)', anatomy: '180ms · High Velocity', mapsToTiming: 'snap' },
  { id: 'am-spring', group: 'timing', nameTh: 'เด้งสปริงมีน้ำหนัก', nameEn: 'Spring Bouncy', descTh: 'เลยจุดหมายนิดหน่อยแล้วดีดกลับด้วยแรงสปริง', agentTerm: 'Bouncy Spring (stiffness 300, damping 14)', anatomy: 'Overshoot + Settle', mapsToTiming: 'spring' },
  { id: 'am-tm-stiff', group: 'timing', nameTh: 'สปริงแน่นไม่เด้งเกิน', nameEn: 'Spring Stiff', descTh: 'หยุดตรงเป้าเป๊ะด้วยฟิสิกส์สปริงโดยไม่กระเด้งกลับ', agentTerm: 'Critically Damped Spring (stiffness 420, damping 34)', anatomy: 'Zero Overshoot Spring' },
  { id: 'am-tm-ant', group: 'timing', nameTh: 'ถอยตั้งหลักก่อนพุ่ง', nameEn: 'Anticipation Pull-Back', descTh: 'ขยับถอยหลังนิดนึงก่อนดีดพุ่งไปข้างหน้าแบบ Pixar', agentTerm: 'Anticipation Back-In Easing', anatomy: 'Pull Back → Launch' },
  { id: 'am-tm-bounce', group: 'timing', nameTh: 'ตกกระทบพื้นเด้ง', nameEn: 'Bounce Floor Drop', descTh: 'ร่วงลงกระทบพื้นแล้วกระดอนเตี้ยลงเรื่อย ๆ', agentTerm: 'Gravity Floor Bounce Easing', anatomy: 'Drop → 3 Damped Bounces' },
  { id: 'am-tm-elastic', group: 'timing', nameTh: 'ยืดหยุ่นหนังยาง', nameEn: 'Elastic Rubber', descTh: 'สั่นแกว่งแรงเหมือนดีดหนังยางก่อนหยุดนิ่ง', agentTerm: 'Elastic Out Easing Curve', anatomy: 'High Oscillation Decay' },
  { id: 'am-tm-12fps', group: 'timing', nameTh: 'จังหวะกระตุก 12fps (Vox)', nameEn: '12fps On-Twos Stutter', descTh: 'ขยับเป็นขั้นบันไดแบบ 12 เฟรม/วิ ให้ฟีลงานทำมือ', agentTerm: 'Stepped 12fps On-Twos Stop-Motion', anatomy: 'steps(6) · Handmade Feel' },
  { id: 'am-tm-cut', group: 'timing', nameTh: 'ตัดเปลี่ยนทันที 0ms', nameEn: '0ms Hard Jump-Cut', descTh: 'เปลี่ยนสถานะทันทีไม่มีช่วงเชื่อม ใช้เน้นจังหวะคำพูด', agentTerm: '0ms Instant Step Jump-Cut', anatomy: '0ms Instant State Cut' },

  // === 7. KINETIC TEXT & CHARACTER (10) ===
  { id: 'am-txt-word', group: 'text', nameTh: 'ไฮไลต์ทีละคำ', nameEn: 'Word-by-Word Highlight', descTh: 'เน้นคำที่พูดทีละคำต่อเนื่องในประโยค', agentTerm: 'Word-by-Word Active Highlight', anatomy: 'Active Index + Accent' },
  { id: 'am-txt-char', group: 'text', nameTh: 'ตัวอักษรเรียงคิวเข้า', nameEn: 'Character Stagger', descTh: 'แตกประโยคเป็นทีละตัวอักษรแล้วเลื่อนขึ้นไล่กัน', agentTerm: 'SplitText Character Stagger (35ms)', anatomy: 'Per-Char · 35ms Stagger' },
  { id: 'am-txt-type', group: 'text', nameTh: 'พิมพ์ดีดทีละตัว', nameEn: 'Typewriter Step', descTh: 'ข้อความค่อย ๆ ปรากฏทีละตัวอักษรเหมือนกำลังพิมพ์', agentTerm: 'Typewriter Character Step Reveal', anatomy: 'Char Slice 0 → Length' },
  { id: 'am-txt-caret', group: 'text', nameTh: 'เคอร์เซอร์กะพริบ', nameEn: 'Blinking Caret', descTh: 'ขีดตั้งกะพริบท้ายข้อความคู่กับการพิมพ์', agentTerm: 'Stepped Blinking Text Caret', anatomy: '500ms Binary Blink' },
  { id: 'am-txt-scramble', group: 'text', nameTh: 'ถอดรหัสสุ่มตัวอักษร', nameEn: 'Scramble Decode', descTh: 'สุ่มอักขระแล้วล็อกเป็นคำจริงทีละตำแหน่ง', agentTerm: 'Cyberpunk Text Scramble Decode', anatomy: 'Random Glyph → Lock' },
  { id: 'am-txt-track', group: 'text', nameTh: 'ขยายช่องไฟตัวอักษร', nameEn: 'Letter Tracking Expand', descTh: 'ระยะห่างระหว่างตัวอักษรค่อย ๆ ขยายออกอย่างหรูหรา', agentTerm: 'Letter-Spacing Tracking Expand', anatomy: 'Tracking -0.06em → 0.16em' },
  { id: 'am-txt-weight', group: 'text', nameTh: 'ปรับน้ำหนักฟอนต์สด', nameEn: 'Variable Weight Shift', descTh: 'ตัวอักษรเปลี่ยนจากบาง (300) เป็นหนาพิเศษ (900)', agentTerm: 'Variable Font Weight Shift (300→900)', anatomy: 'Weight 300 ↔ 900' },
  { id: 'am-txt-marker', group: 'text', nameTh: 'ปากกาไฮไลต์ปาดหลังคำ', nameEn: 'Marker ScaleX Sweep', descTh: 'แถบสีปาดด้านหลังคำสำคัญจากซ้ายไปขวา', agentTerm: 'Highlighter Marker Sweep (ScaleX)', anatomy: 'ScaleX 0 → 1 · Left' },
  { id: 'am-txt-underline', group: 'text', nameTh: 'ขีดเส้นใต้ไหลออก', nameEn: 'Underline Stroke Draw', descTh: 'เส้นใต้สีเด่นวิ่งขีดใต้คำสำคัญ', agentTerm: 'Animated Stroke Underline (ScaleX)', anatomy: 'Underline ScaleX 0 → 1' },
  { id: 'am-txt-rot3d', group: 'text', nameTh: 'พลิกสลับวลี 3D', nameEn: '3D Phrase Rotate', descTh: 'หมุนพลิกเปลี่ยนคำหลัก 3 คำต่อเนื่องในจุดเดิม', agentTerm: '3D RotateX Phrase Carousel', anatomy: 'RotateX 90°→0° · 3 Words' },

  // === 8. ATTENTION, SHAKE & LOOP (9) ===
  { id: 'am-float', group: 'loop', nameTh: 'ลอยขึ้นลงนุ่ม ๆ', nameEn: 'Gentle Float', descTh: 'ลอยตัวขึ้นลงต่อเนื่องไม่หยุดนิ่ง (±8px)', agentTerm: 'Continuous Float Loop (±8px Sine)', anatomy: 'Y ±8px · Sine Loop', mapsToIdle: 'float' },
  { id: 'am-tilt', group: 'loop', nameTh: 'โยกเอียงเบา ๆ', nameEn: 'Micro Wiggle', descTh: 'โยกเอียงซ้ายขวาเล็กน้อยสไตล์สติกเกอร์', agentTerm: 'Micro Wiggle Loop (±4°)', anatomy: 'Rotate ±4° Loop', mapsToIdle: 'tilt' },
  { id: 'am-lp-shake', group: 'loop', nameTh: 'สั่นกระแทกสั้น ๆ', nameEn: 'Impact Shake', descTh: 'สั่นแกน X รวดเร็ว 250ms ใช้จังหวะชนหรือเตือน', agentTerm: 'Damped Horizontal Impact Shake', anatomy: 'X ±6px · 250ms Decay' },
  { id: 'am-lp-rubber', group: 'loop', nameTh: 'ยืดเด้ง RubberBand', nameEn: 'RubberBand Stretch', descTh: 'ยืดข้าง-บีบตั้งแล้วดีดกลับทรงเดิมแบบ Animate.css', agentTerm: 'Animate.css RubberBand Keyframes', anatomy: 'ScaleX 1.25↔0.85' },
  { id: 'am-lp-tada', group: 'loop', nameTh: 'เด้งเขย่าเฉลิมฉลอง', nameEn: 'Tada Pop-Twist', descTh: 'ขยายพร้อมเขย่าเอียงซ้ายขวาเน้นรางวัลหรือป้ายโปร', agentTerm: 'Animate.css Tada Attention Seeker', anatomy: 'Scale 1.12 + Rotate ±5°' },
  { id: 'am-lp-heart', group: 'loop', nameTh: 'เต้นตุ้บ ๆ สองจังหวะ', nameEn: 'HeartBeat Pulse', descTh: 'ขยายสองจังหวะติดกันเหมือนชีพจรหัวใจ', agentTerm: 'Double-Beat HeartBeat Pulse', anatomy: 'Double Peak 1.16×' },
  { id: 'am-lp-shimmer', group: 'loop', nameTh: 'ลำแสงวิ้งวิ่งพาด', nameEn: 'Shimmer Light Sweep', descTh: 'แถบแสงเฉียงวิ่งพาดผิวปุ่มหรือการ์ดต่อเนื่อง', agentTerm: 'Diagonal Shimmer Light Sweep', anatomy: 'Light Band -130%→220%' },
  { id: 'am-lp-radar', group: 'loop', nameTh: 'วงคลื่นเรดาร์กระพริบ', nameEn: 'Radar Pulse Ring', descTh: 'วงแหวนขยายออกแล้วจางหายรอบจุดโฟกัส', agentTerm: 'Expanding Radar Ping Ring', anatomy: 'Scale 1→2.2 · Fade Out' },
  { id: 'am-lp-glow', group: 'loop', nameTh: 'แสงขอบหายใจเข้าออก', nameEn: 'Ambient Glow Pulse', descTh: 'รัศมีแสงรอบกรอบขยายและหดช้า ๆ ดึงสายตา', agentTerm: 'Ambient Box-Shadow Glow Loop', anatomy: 'Glow 6px ↔ 30px' },

  // === 9. SVG STROKE, PATH & DATA (9) ===
  { id: 'am-dt-line', group: 'data', nameTh: 'วาดเส้น SVG สด', nameEn: 'SVG Line Draw', descTh: 'เส้นกราฟิกวาดวิ่งจากต้นจนจบด้วย pathLength', agentTerm: 'SVG Stroke pathLength Draw (0→1)', anatomy: 'pathLength 0 → 1' },
  { id: 'am-dt-circle', group: 'data', nameTh: 'วาดวงกลมล้อมจุดเด่น', nameEn: 'Hand-Drawn Callout', descTh: 'เส้นปากกาวาดวงรีล้อมคำสำคัญแบบวาดมือสด', agentTerm: 'Hand-Drawn SVG Oval Callout', anatomy: 'Oval Stroke 0 → 1' },
  { id: 'am-dt-check', group: 'data', nameTh: 'ติ๊กถูก / ขีดฆ่าสด', nameEn: 'Checkmark / Slash', descTh: 'วาดเครื่องหมายถูกสีเขียวหรือเส้นขีดฆ่าราคาเดิม', agentTerm: 'Animated SVG Checkmark / Slash', anatomy: 'Stroke Draw · Accent' },
  { id: 'am-co-counter', group: 'data', nameTh: 'ตัวเลขวิ่ง 0→100K', nameEn: 'Number Counter', descTh: 'ตัวเลขวิ่งขึ้นหรือลงจริงแบบ Cubic Ease-Out', agentTerm: 'Animated Ease-Out Number Counter', anatomy: '0 → 100K · Tabular' },
  { id: 'am-co-bar', group: 'data', nameTh: 'กราฟแท่งวิ่งสูง', nameEn: 'Bar ScaleY Grow', descTh: 'แท่งข้อมูลขยายขึ้นจากฐานล่างเรียงลำดับ', agentTerm: 'Staggered Bar ScaleY Grow', anatomy: 'Origin Bottom · Stagger' },
  { id: 'am-dt-ring', group: 'data', nameTh: 'วงแหวนเปอร์เซ็นต์เติม', nameEn: 'Ring Stroke Fill', descTh: 'เส้นรอบวงกลมวิ่งเติมตามค่าเปอร์เซ็นต์ 0→86%', agentTerm: 'SVG Donut Ring strokeDashoffset', anatomy: 'DashOffset 188 → 26' },
  { id: 'am-dt-spark', group: 'data', nameTh: 'เส้นกราฟหุ้นวิ่งขึ้น', nameEn: 'Sparkline Graph Draw', descTh: 'เส้นกราฟหยักวิ่งจากซ้ายไปขวาโชว์เทรนด์เติบโต', agentTerm: 'SVG Sparkline Trend Draw', anatomy: 'Polyline pathLength' },
  { id: 'am-dt-map', group: 'data', nameTh: 'เส้นประแผนที่วิ่ง', nameEn: 'Map Route Dash', descTh: 'เส้นประโค้งวิ่งเชื่อมหมุดเมือง A ไปเมือง B', agentTerm: 'Dashed Map Route SVG Path', anatomy: 'Dashed Bezier Route' },
  { id: 'am-dt-wave', group: 'data', nameTh: 'แท่งคลื่นเสียงเต้น', nameEn: 'Audio Waveform Bars', descTh: 'แท่งเสียงแนวตั้งเต้นขึ้นลงตามจังหวะพูด', agentTerm: 'Equalizer Audio Waveform Bars', anatomy: '8 Bars · ScaleY Loop' },

  // === 10. CAMERA & OVERLAY PRIMITIVES (10) ===
  { id: 'am-cam-punch', group: 'camera', nameTh: 'Punch-In ตัดซูมทันที', nameEn: 'Hard Punch-In Cut', descTh: 'ตัดซูมเข้า 1.2x ใน 0ms เน้นคำพูดสำคัญ', agentTerm: 'Hard Jump-Cut Punch-In (1.0→1.22x)', anatomy: '0ms Cut · Scale 1.22×' },
  { id: 'am-cam-dolly', group: 'camera', nameTh: 'Dolly ซูมคืบเข้า/ออก', nameEn: 'Slow Dolly Push/Pull', descTh: 'กล้องค่อย ๆ ดันเข้าหรือถอยออกแบบ Linear', agentTerm: 'Linear Slow Dolly Push/Pull', anatomy: 'Linear Scale 1 ↔ 1.22×' },
  { id: 'am-tr-whip', group: 'camera', nameTh: 'Whip Pan สะบัดเบลอ', nameEn: 'Whip Pan/Tilt Blur', descTh: 'สะบัดกล้องไวมากพร้อมเบลอทิศทางเปลี่ยนช็อต', agentTerm: 'Whip Pan/Tilt + Directional Blur', anatomy: 'Fast Pan + 8px Blur' },
  { id: 'am-cam-crash', group: 'camera', nameTh: 'Crash Zoom กระแทกเข้า', nameEn: 'Crash Zoom Impact', descTh: 'ซูมพุ่ง 1.4x ใน 180ms พร้อมแรงสั่นจังหวะพีค', agentTerm: 'Fast Crash Zoom + Impact Shake', anatomy: '180ms 1.4× + Shake' },
  { id: 'am-cam-shake', group: 'camera', nameTh: 'Handheld สั่นธรรมชาติ', nameEn: 'Handheld Micro Drift', descTh: 'กล้องลอยสั่นเบา ๆ เหมือนถือถ่ายจริง', agentTerm: 'Organic Handheld Camera Drift', anatomy: 'X/Y ±2px · Rotate ±1°' },
  { id: 'am-cam-dutch', group: 'camera', nameTh: 'Dutch Angle เอียงเฟรม', nameEn: 'Dutch Angle Tilt', descTh: 'เอียงเส้นขอบฟ้า 6° สร้างความรู้สึกตื่นเต้น', agentTerm: 'Dutch Angle Roll (+6°)', anatomy: 'Rotate 0° → +6°' },
  { id: 'am-ov-grain', group: 'camera', nameTh: 'ฟิล์มเกรน + ขอบหนัง', nameEn: 'Film Grain & Bars', descTh: 'เม็ดฟิล์มละเอียดพร้อมแถบดำบน-ล่าง 2.35:1', agentTerm: 'Animated Film Grain + Letterbox', anatomy: 'Grain + 2.35:1 Bars' },
  { id: 'am-ov-burn', group: 'camera', nameTh: 'แสงฟิล์มส้มวาบ', nameEn: 'Light Leak Burn', descTh: 'แสงฟิล์มสีส้มทองวาบผ่านจอแบบ Screen Blend', agentTerm: 'Warm Light Leak Film Burn', anatomy: 'Orange Screen Bloom' },
  { id: 'am-ov-flash', group: 'camera', nameTh: 'แฟลชขาวตัดจังหวะ', nameEn: 'White Exposure Flash', descTh: 'แสงแฟลชขาววาบ 120ms ใช้เน้นรอยต่อหรือบีต', agentTerm: '120ms White Exposure Flash', anatomy: 'Opacity 0→0.95→0' },
  { id: 'am-ov-progress', group: 'camera', nameTh: 'แถบเวลาวิ่งขอบบน', nameEn: 'Retention Progress Bar', descTh: 'เส้นความคืบหน้าวิ่ง 0%→100% ด้านบนคลิป', agentTerm: 'Linear Top Retention Progress Bar', anatomy: 'Width 0% → 100%' },
];
