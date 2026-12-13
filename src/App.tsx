import { HardwareMotionWidget } from './components/HardwareMotionWidget';
import { MotionLab } from './components/MotionLab';
import { WorksAndKnowledge } from './components/WorksAndKnowledge';

export function App() {
  return (
    <div className="min-h-screen bg-[#F2F4F7] text-[#141619]">
      {/* Minimal Studio Header */}
      <header className="sticky top-4 z-30 mx-auto max-w-[920px] px-4">
        <nav className="flex items-center justify-between rounded-full bg-white/80 backdrop-blur-md border border-black/6 px-5 py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
          <a href="#" className="flex items-center gap-2.5 font-semibold tracking-tight text-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-[#9AE61E] shadow-[0_0_8px_#9AE61E]" />
            <span>Kleangkao</span>
          </a>

          <div className="flex items-center gap-5 text-xs sm:text-sm font-medium text-neutral-600">
            <a href="#motion-lab" className="hover:text-neutral-950 transition-colors">
              Motion Lab
            </a>
            <a href="#works" className="hover:text-neutral-950 transition-colors">
              Works
            </a>
            <a href="#knowledge" className="hover:text-neutral-950 transition-colors">
              Knowledge
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Section with Centerpiece Hardware Widget */}
      <main className="pt-12 sm:pt-16">
        <div className="mx-auto max-w-[920px] px-4 text-center mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-neutral-500 mb-3">
            Personal Lab &amp; Motion Archive
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
            ทดลอง เปรียบเทียบ และเข้าใจ Motion
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 mt-2.5 max-w-xl mx-auto">
            พื้นที่รวมผลงาน ชุดข้อมูลความรู้ และตัวอย่างคำสั่ง Motion แบบโต้ตอบได้จริง
          </p>
        </div>

        <div className="px-4">
          <HardwareMotionWidget />
        </div>

        <MotionLab />
        <WorksAndKnowledge />
      </main>
    </div>
  );
}

export default App;
