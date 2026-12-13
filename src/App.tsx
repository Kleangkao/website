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
        isDark ? 'dark-mode bg-[#0D0F12] text-white' : 'bg-[#F2F4F7] text-[#141619]'
      }`}
    >
      {/* Floating Studio Nav */}
      <header className="sticky top-4 z-30 mx-auto max-w-[1040px] px-4">
        <nav
          className={`flex items-center justify-between rounded-full backdrop-blur-md border px-5 py-2.5 transition-colors ${
            isDark
              ? 'bg-[#16191E]/85 border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.45)]'
              : 'bg-white/80 border-black/6 shadow-[0_8px_30px_rgba(0,0,0,0.06)]'
          }`}
        >
          <a href="#" className="flex items-center gap-2.5 font-semibold tracking-tight text-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-[#9AE61E] shadow-[0_0_8px_#9AE61E]" />
            <span>Kleangkao</span>
          </a>

          <div className="flex items-center gap-4 sm:gap-6">
            <div
              className={`hidden sm:flex items-center gap-5 text-xs sm:text-sm font-medium ${
                isDark ? 'text-white/65' : 'text-neutral-600'
              }`}
            >
              <a
                href="#playground"
                className={isDark ? 'hover:text-white transition-colors' : 'hover:text-neutral-950 transition-colors'}
              >
                Playground
              </a>
              <a
                href="#works"
                className={isDark ? 'hover:text-white transition-colors' : 'hover:text-neutral-950 transition-colors'}
              >
                Works
              </a>
              <a
                href="#notes"
                className={isDark ? 'hover:text-white transition-colors' : 'hover:text-neutral-950 transition-colors'}
              >
                Notes
              </a>
            </div>

            {/* Studio Light / Dark Cockpit Toggle */}
            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              title={isDark ? 'สลับเป็น Studio Light' : 'สลับเป็น Dark Cockpit'}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium border transition cursor-pointer ${
                isDark
                  ? 'bg-white/8 border-white/12 text-white hover:bg-white/14'
                  : 'bg-black/5 border-black/8 text-neutral-700 hover:bg-black/10'
              }`}
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[#F59E0B]" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </nav>
      </header>

      <main>
        <HeroSection isDark={isDark} />
        <MotionPlayground isDark={isDark} />
        <WorksAndKnowledge isDark={isDark} />
      </main>
    </div>
  );
}

export default App;
