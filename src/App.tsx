import { useState, useEffect } from 'react';
import { Sun, Sunrise, Moon, Clock } from 'lucide-react';
import {
  detectLocalTimePhase,
  formatLocalTimeBadge,
  type TimePhase,
} from './utils/timeTheme';
import { PixelSky } from './components/PixelSky';
import { HeroSection } from './components/HeroSection';
import { MotionComboBuilder } from './components/MotionComboBuilder';
import { WorksShowcase } from './components/WorksShowcase';

export function App() {
  const [overridePhase, setOverridePhase] = useState<'auto' | TimePhase>('auto');
  const [now, setNow] = useState(() => new Date());
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const activePhase: TimePhase =
    overridePhase === 'auto' ? detectLocalTimePhase(now) : overridePhase;
  const localTimeStr = formatLocalTimeBadge(now);
  const isNight = activePhase === 'night';

  return (
    <div
      className={`relative min-h-screen transition-colors duration-1000 ${
        activePhase === 'morning'
          ? 'sky-morning'
          : activePhase === 'day'
            ? 'sky-day'
            : 'sky-night'
      }`}
    >
      {/* Persistent Pixel Sky & 8x8 Grid Texture */}
      <PixelSky phase={activePhase} />

      {/* Finagotchi-style Adaptive Floating Pill Header */}
      <header className="sticky top-3 z-40 mx-auto max-w-[1100px] px-4">
        <div
          className={`flex items-center justify-between rounded-[20px] px-5 py-3 transition-all duration-300 ${
            isScrolled
              ? 'bg-[#0b2858]/92 text-white backdrop-blur-md shadow-[0_14px_34px_rgba(7,23,52,0.32)]'
              : isNight
                ? 'text-white'
                : 'text-[#0b2858]'
          }`}
        >
          <a href="#" className="text-xl font-bold tracking-[-0.04em] flex items-center gap-0.5">
            <span>kleangkao</span>
            <span className="text-[#91bee9]">.</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#combo-lab" className="opacity-80 hover:opacity-100 transition-opacity">
              Combo Lab
            </a>
            <a href="#works" className="opacity-80 hover:opacity-100 transition-opacity">
              Works
            </a>
            <span className="opacity-50 text-xs font-mono">james.kleangkao.inc (soon)</span>
          </nav>

          {/* Auto / Morning / Day / Night Switcher */}
          <div
            className={`inline-flex items-center gap-1 rounded-full p-1 text-[11px] font-semibold border ${
              isScrolled || isNight
                ? 'bg-white/10 border-white/15 text-white'
                : 'bg-white/60 border-[#0b2858]/12 text-[#0b2858]'
            }`}
          >
            <button
              type="button"
              onClick={() => setOverridePhase('auto')}
              title="ปรับอัตโนมัติตามเวลาเครื่องผู้ใช้"
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition cursor-pointer ${
                overridePhase === 'auto'
                  ? 'bg-[#91bee9] text-[#0b2858]'
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              <Clock className="h-3 w-3" />
              <span>Auto</span>
            </button>
            <button
              type="button"
              onClick={() => setOverridePhase('morning')}
              title="ดูฉากตอนเช้า"
              className={`rounded-full p-1.5 transition cursor-pointer ${
                overridePhase === 'morning'
                  ? 'bg-[#91bee9] text-[#0b2858]'
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              <Sunrise className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setOverridePhase('day')}
              title="ดูฉากกลางวัน"
              className={`rounded-full p-1.5 transition cursor-pointer ${
                overridePhase === 'day'
                  ? 'bg-[#91bee9] text-[#0b2858]'
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setOverridePhase('night')}
              title="ดูฉากกลางคืน"
              className={`rounded-full p-1.5 transition cursor-pointer ${
                overridePhase === 'night'
                  ? 'bg-[#91bee9] text-[#0b2858]'
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Continuous Story Flow */}
      <main className="relative z-10">
        <HeroSection phase={activePhase} localTimeStr={localTimeStr} />
        <MotionComboBuilder phase={activePhase} />
        <WorksShowcase phase={activePhase} />
      </main>

      {/* Clean Single-Row Footer */}
      <footer className="relative z-10 mx-auto max-w-[1100px] px-5 py-10 border-t border-current/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs opacity-75">
        <div>© 2026 kleangkao.inc — Motion, Video &amp; Craft</div>
        <div className="flex items-center gap-5 font-mono">
          <a href="#combo-lab" className="hover:underline">
            Combo Lab
          </a>
          <a href="#works" className="hover:underline">
            Works
          </a>
          <span>james.kleangkao.inc</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
