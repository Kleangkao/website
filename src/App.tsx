import { useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { HeroSection } from './components/HeroSection';
import { MotionPlayground } from './components/MotionPlayground';
import { WorksAndKnowledge } from './components/WorksAndKnowledge';

export function App() {
  // Default to Dark full-canvas matching the reference image's matte dark aesthetic
  const [isDark, setIsDark] = useState(true);

  return (
    <div
      className={`relative min-h-screen overflow-x-hidden transition-colors duration-300 ${
        isDark ? 'page-dark' : 'page-light'
      }`}
    >
      {/* Full-bleed Halftone Dot-Matrix Ambient Glow in Top-Left */}
      <div className="ci-halftone pointer-events-none fixed inset-0 z-0 opacity-85" />

      {/* Minimal Open Top Navigation */}
      <header className="sticky top-0 z-30 backdrop-blur-md border-b border-white/8">
        <div className="mx-auto max-w-[1040px] px-5 py-3.5 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 font-semibold tracking-tight text-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-[#9AE61E] shadow-[0_0_10px_#9AE61E]" />
            <span className="font-mono tracking-wider text-xs sm:text-sm">KLEANGKAO</span>
          </a>

          <div className="flex items-center gap-5 sm:gap-7">
            <nav
              className={`hidden sm:flex items-center gap-6 text-xs font-medium ${
                isDark ? 'text-white/65' : 'text-neutral-600'
              }`}
            >
              <a
                href="#playground"
                className={isDark ? 'hover:text-white transition-colors' : 'hover:text-black transition-colors'}
              >
                Playground
              </a>
              <a
                href="#works"
                className={isDark ? 'hover:text-white transition-colors' : 'hover:text-black transition-colors'}
              >
                Works
              </a>
              <a
                href="#notes"
                className={isDark ? 'hover:text-white transition-colors' : 'hover:text-black transition-colors'}
              >
                Notes
              </a>
            </nav>

            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              title={isDark ? 'สลับเป็น Light' : 'สลับเป็น Dark'}
              className="ci-circle-btn inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-white bg-[#17191E] cursor-pointer"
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
        </div>
      </header>

      <main className="relative z-10">
        <HeroSection isDark={isDark} />
        <MotionPlayground isDark={isDark} />
        <WorksAndKnowledge isDark={isDark} />
      </main>
    </div>
  );
}

export default App;
