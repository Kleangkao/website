import { useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { HeroSection } from './components/HeroSection';
import { MotionPlayground } from './components/MotionPlayground';
import { WorksAndKnowledge } from './components/WorksAndKnowledge';

export function App() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? 'dark-mode bg-[#0C0E11] text-white' : 'bg-[#EEF1F5] text-[#141619]'
      }`}
    >
      {/* Unified CI Floating Header */}
      <header className="sticky top-4 z-30 mx-auto max-w-[1040px] px-4">
        <nav className="ci-chassis flex items-center justify-between rounded-full px-5 py-2.5 text-white">
          <a href="#" className="flex items-center gap-2.5 font-semibold tracking-tight text-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-[#9AE61E] shadow-[0_0_10px_#9AE61E]" />
            <span className="font-mono tracking-wider text-xs sm:text-sm">KLEANGKAO</span>
          </a>

          <div className="flex items-center gap-4 sm:gap-6">
            <div className="hidden sm:flex items-center gap-5 text-xs font-medium text-white/65">
              <a href="#playground" className="hover:text-white transition-colors">
                Playground
              </a>
              <a href="#works" className="hover:text-white transition-colors">
                Works
              </a>
              <a href="#notes" className="hover:text-white transition-colors">
                Notes
              </a>
            </div>

            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              title={isDark ? 'สลับพื้นหลังเป็น Studio Light' : 'สลับพื้นหลังเป็น Dark Cockpit'}
              className="ci-circle-btn inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-white cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[#F59E0B]" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-[#B8F227]" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </nav>
      </header>

      <main>
        <HeroSection />
        <MotionPlayground />
        <WorksAndKnowledge />
      </main>
    </div>
  );
}

export default App;
