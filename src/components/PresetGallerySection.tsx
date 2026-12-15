import React, { useState, useMemo } from 'react';
import { Copy, Check, Sliders, Flame, ArrowRight, Search, ChevronDown } from 'lucide-react';
import type { SkyPalette } from '../utils/timeTheme';
import type { ComboMotionConfig } from '../types/combo';
import {
  MASTER_PRESETS,
  MASTER_CATEGORY_META,
  type MasterPresetCategory,
  type AspectTag,
} from '../data/masterPresets';
import { PresetLiveRenderer } from './PresetLiveRenderer';
import { ViewportStage } from './ViewportStage';

interface PresetGallerySectionProps {
  palette: SkyPalette;
  onCustomizePreset: (combo: ComboMotionConfig) => void;
  onOpenStudioPot: () => void;
  onOpenAtomicGallery: () => void;
}

const ASPECT_FILTERS: readonly { id: 'all' | AspectTag; label: string }[] = [
  { id: 'all', label: 'ทุกสัดส่วน' },
  { id: '9:16', label: '9:16 แนวตั้ง' },
  { id: '16:9', label: '16:9 แนวนอน' },
];

export const PresetGallerySection: React.FC<PresetGallerySectionProps> = ({
  palette,
  onCustomizePreset,
  onOpenStudioPot,
  onOpenAtomicGallery,
}) => {
  const [category, setCategory] = useState<MasterPresetCategory>('all');
  const [aspectFilter, setAspectFilter] = useState<'all' | AspectTag>('all');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(18);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isLight = palette.isDarkText;
  const panelClass = isLight ? 'atmo-panel-light text-[#0b2858]' : 'atmo-panel-dark text-white';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MASTER_PRESETS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (aspectFilter !== 'all' && p.aspect !== aspectFilter && p.aspect !== 'both') return false;
      if (!q) return true;
      return (
        p.nameTh.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.descTh.toLowerCase().includes(q) ||
        p.agentRecipe.toLowerCase().includes(q) ||
        p.anatomy.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [category, aspectFilter, query]);

  const showItems =
    category === 'all' && !query.trim() && aspectFilter === 'all'
      ? filtered.slice(0, visibleCount)
      : filtered;
  const remaining = filtered.length - showItems.length;

  const handleCopy = (id: string, recipe: string) => {
    navigator.clipboard.writeText(recipe).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <section id="combo-lab" className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-6 py-10 space-y-6">
      <div className={`rounded-[28px] p-5 sm:p-7 space-y-5 ${panelClass}`}>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-current/10">
          <div className="space-y-1.5">
            <div className="font-mono text-[11px] uppercase tracking-widest opacity-75">
              Preset Library · {MASTER_PRESETS.length} สูตรสำเร็จ · 10 หมวด
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.035em] leading-tight">
              คลังสูตรสำเร็จ 100 สูตร — ดูผลลัพธ์สดแล้วก๊อปชื่อบอก AI
            </h2>
            <p className="text-xs sm:text-sm opacity-80 max-w-2xl">
              แสดงผลขยับจริงทุกการ์ด จบในบล็อกเดียว แยกชัดเจนทั้งซับไตเติล 3 ประโยค อินเสิร์ต 1–4 รูป (9:16 / 16:9) ทรานซิชัน กราฟ คอลลาจ UI กล้อง และ Split-Screen
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenAtomicGallery}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold border transition cursor-pointer ${
                isLight
                  ? 'bg-white/80 border-[#0b2858]/15 text-[#0b2858] hover:bg-white'
                  : 'bg-white/10 border-white/15 text-white hover:bg-white/15'
              }`}
            >
              คลังท่าเดี่ยว (81 ท่า)
            </button>
            <button
              type="button"
              onClick={onOpenStudioPot}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0b2858] hover:bg-[#133b7a] text-white px-4 py-2 text-xs font-bold shadow cursor-pointer"
            >
              <Flame className="h-3.5 w-3.5 text-[#fde047]" />
              เปิดหม้อปรุง 1→2→3
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {MASTER_CATEGORY_META.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setCategory(tab.id);
                  setVisibleCount(18);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold border transition cursor-pointer ${
                  active
                    ? 'bg-[#0b2858] text-white border-transparent shadow'
                    : isLight
                      ? 'bg-white/75 text-[#0b2858] border-[#0b2858]/12 hover:bg-white'
                      : 'bg-white/8 text-white/85 border-white/12 hover:bg-white/15'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Aspect Filter + Search Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 rounded-xl p-1 bg-black/10 self-start">
            {ASPECT_FILTERS.map((af) => (
              <button
                key={af.id}
                type="button"
                onClick={() => setAspectFilter(af.id)}
                className={`rounded-lg px-3 py-1 text-[11px] font-bold transition cursor-pointer ${
                  aspectFilter === af.id
                    ? 'bg-[#0b2858] text-white shadow'
                    : 'opacity-75 hover:opacity-100'
                }`}
              >
                {af.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 opacity-55" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นหา เช่น Hormozi, Vox, 3D, Punch-In, กราฟ..."
              className={`w-full rounded-xl pl-8 pr-3 py-2 text-xs outline-none border ${
                isLight
                  ? 'bg-white/90 border-[#0b2858]/15 text-[#0b2858] placeholder:text-[#0b2858]/45'
                  : 'bg-black/25 border-white/15 text-white placeholder:text-white/45'
              }`}
            />
          </div>
        </div>

        {/* Visual-First Live Preset Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {showItems.map((preset) => (
            <div
              key={preset.id}
              className={`rounded-[22px] overflow-hidden border flex flex-col justify-between transition hover:-translate-y-0.5 ${
                isLight
                  ? 'bg-white/92 border-[#0b2858]/12 shadow-sm hover:shadow-md'
                  : 'bg-[#0b2046]/90 border-white/12 hover:border-white/25'
              }`}
            >
              {/* Full-bleed Viewport-Aware Live Stage */}
              <ViewportStage className="relative h-40 w-full overflow-hidden border-b border-white/10">
                <PresetLiveRenderer preset={preset} />
                <span className="absolute top-2.5 left-2.5 z-10 rounded-full bg-black/55 backdrop-blur-sm border border-white/15 px-2.5 py-0.5 text-[10px] font-bold text-white">
                  {preset.badge}
                </span>
                <span className="absolute top-2.5 right-2.5 z-10 rounded-md bg-black/55 backdrop-blur-sm border border-white/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#8dc9f6]">
                  {preset.aspect === 'both' ? '9:16 · 16:9' : preset.aspect}
                </span>
              </ViewportStage>

              {/* Card Body */}
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold leading-snug">{preset.nameTh}</h3>
                  </div>
                  <p className="text-[11px] opacity-75 leading-relaxed">{preset.descTh}</p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex flex-wrap gap-1">
                    {preset.anatomy.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                          isLight
                            ? 'bg-[#0b2858]/8 text-[#0b2858]'
                            : 'bg-white/10 text-[#fde047]'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-current/10">
                    <button
                      type="button"
                      onClick={() => handleCopy(preset.id, preset.agentRecipe)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
                        copiedId === preset.id
                          ? 'bg-emerald-500 text-white'
                          : 'bg-[#0b2858] hover:bg-[#133b7a] text-white'
                      }`}
                    >
                      {copiedId === preset.id ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>คัดลอกแล้ว</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>คัดลอกชื่อบอก AI</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        preset.studioCombo
                          ? onCustomizePreset(preset.studioCombo)
                          : onOpenStudioPot()
                      }
                      className={`inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold border transition cursor-pointer ${
                        isLight
                          ? 'bg-white border-[#0b2858]/15 text-[#0b2858] hover:bg-[#0b2858]/5'
                          : 'bg-white/10 border-white/15 text-white hover:bg-white/15'
                      }`}
                    >
                      <Sliders className="h-3.5 w-3.5" />
                      <span>ปรับต่อ</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More button when browsing All 100 */}
        {remaining > 0 && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 18)}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold border transition cursor-pointer ${
                isLight
                  ? 'bg-white border-[#0b2858]/20 text-[#0b2858] hover:bg-[#0b2858]/5'
                  : 'bg-white/10 border-white/20 text-white hover:bg-white/15'
              }`}
            >
              <ChevronDown className="h-4 w-4" />
              <span>แสดงเพิ่มอีก 18 สูตร (เหลืออีก {remaining} สูตร)</span>
            </button>
          </div>
        )}

        {/* Bottom Studio Handoff */}
        <div
          className={`rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 border ${
            isLight
              ? 'bg-[#0b2858]/5 border-[#0b2858]/10'
              : 'bg-white/6 border-white/10'
          }`}
        >
          <div className="text-xs sm:text-sm font-medium text-center sm:text-left">
            อยากปรับฟอนต์ สี RGB เสียงเอฟเฟกต์ หรือผสมสูตรเองจากท่าเดี่ยว 81 ท่า?
          </div>
          <button
            type="button"
            onClick={onOpenStudioPot}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#8dc9f6] hover:bg-[#b2daf9] text-[#0b2858] px-4 py-2 text-xs font-black shadow cursor-pointer shrink-0"
          >
            <span>ไปที่ Combo Studio</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
