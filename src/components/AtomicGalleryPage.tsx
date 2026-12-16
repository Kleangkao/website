import React, { useState, useMemo } from 'react';
import { Heart, Search, Flame, Copy, Check, ArrowRight, ChevronDown } from 'lucide-react';
import {
  ATOMIC_MOTIONS,
  ATOMIC_GROUP_META,
  type AtomicGroup,
} from '../data/atomicMotions';
import { AtomicLiveRenderer } from './AtomicLiveRenderer';
import { ViewportStage } from './ViewportStage';

interface AtomicGalleryPageProps {
  starredIds: string[];
  onToggleStar: (id: string) => void;
  onOpenMixingPot: () => void;
}

export const AtomicGalleryPage: React.FC<AtomicGalleryPageProps> = ({
  starredIds,
  onToggleStar,
  onOpenMixingPot,
}) => {
  const [groupFilter, setGroupFilter] = useState<'all' | AtomicGroup>('all');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(24);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ATOMIC_MOTIONS.filter((m) => {
      if (groupFilter !== 'all' && m.group !== groupFilter) return false;
      if (!q) return true;
      return (
        m.nameTh.toLowerCase().includes(q) ||
        m.nameEn.toLowerCase().includes(q) ||
        m.descTh.toLowerCase().includes(q) ||
        m.agentTerm.toLowerCase().includes(q) ||
        m.anatomy.toLowerCase().includes(q)
      );
    });
  }, [groupFilter, search]);

  const showItems =
    groupFilter === 'all' && !search.trim() ? items.slice(0, visibleCount) : items;
  const remaining = items.length - showItems.length;

  const handleCopyTerm = (id: string, term: string) => {
    navigator.clipboard.writeText(term).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1400);
  };

  return (
    <div className="min-h-screen bg-[#0b2858] text-[#f6faff] pt-8 pb-28">
      <div className="mx-auto max-w-[1160px] px-5 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-white/12">
          <div className="space-y-1.5">
            <div className="font-mono text-xs uppercase tracking-widest text-[#8dc9f6]">
              Atomic Motion Library · {ATOMIC_MOTIONS.length} ท่าเดี่ยวแท้ · 10 กลุ่ม
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.04em] leading-tight">
              คลังท่าเดี่ยว — คัดกรองแล้ว 81 กลไกบริสุทธิ์
            </h1>
            <p className="text-sm text-[#c7dcf2] max-w-2xl">
              ตัดท่าซ้ำทิศทางและตัวปั่นจำนวนออกทั้งหมด เหลือเฉพาะกลไกเดี่ยวที่แตกต่างกันจริง ติดดาว ⭐ ท่าที่ชอบเพื่อส่งเข้าหม้อปรุง 1→2→3 ได้ทันที
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenMixingPot}
            className="inline-flex items-center gap-2 rounded-full bg-[#8dc9f6] hover:bg-[#b2daf9] text-[#0b2858] px-5 py-2.5 text-xs sm:text-sm font-bold shadow-lg cursor-pointer self-start md:self-auto shrink-0"
          >
            <Flame className="h-4 w-4" />
            เปิดหม้อปรุง ({starredIds.length} ดาว)
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Group Filter Bar + Search */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {ATOMIC_GROUP_META.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  setGroupFilter(g.id);
                  setVisibleCount(24);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold border transition cursor-pointer ${
                  groupFilter === g.id
                    ? 'bg-[#8dc9f6] text-[#0b2858] border-transparent shadow'
                    : 'bg-white/8 text-[#c7dcf2] border-white/12 hover:bg-white/14'
                }`}
              >
                {g.labelTh}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 opacity-50" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ค้นหา เช่น 12fps, Spring, Wipe, SVG, Punch-In..."
              className="w-full rounded-xl bg-black/25 border border-white/15 pl-8 pr-3 py-2 text-xs text-white placeholder:text-white/40 outline-none focus:border-[#8dc9f6]"
            />
          </div>
        </div>

        {/* Full-Bleed High-Fill-Ratio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {showItems.map((item) => {
            const isStarred = starredIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`rounded-[20px] overflow-hidden border flex flex-col justify-between transition ${
                  isStarred
                    ? 'bg-[#113163] border-[#fde047]/70 shadow-[0_12px_32px_rgba(253,224,71,0.14)]'
                    : 'bg-[#102b56]/80 border-white/12 hover:border-white/30'
                }`}
              >
                <ViewportStage className="relative h-36 w-full bg-[#071734] flex items-center justify-center overflow-hidden border-b border-white/10">
                  <AtomicLiveRenderer item={item} />
                  <button
                    type="button"
                    onClick={() => onToggleStar(item.id)}
                    title={isStarred ? 'เอาหัวใจออก' : 'กดถูกใจเก็บใส่หม้อปรุง'}
                    className={`absolute top-2.5 right-2.5 z-20 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-sm transition cursor-pointer ${
                      isStarred
                        ? 'bg-rose-500 text-white border-rose-400 shadow'
                        : 'bg-black/45 text-white/75 border-white/20 hover:text-white'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${isStarred ? 'fill-current' : ''}`} />
                  </button>
                </ViewportStage>

                <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-sm font-bold text-white leading-snug">{item.nameTh}</h3>
                      <span className="font-mono text-[10px] text-[#8dc9f6] shrink-0">
                        {item.nameEn}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#c7dcf2]/90 leading-relaxed">{item.descTh}</p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/10">
                    <div className="inline-block rounded-md bg-white/8 border border-white/10 px-2 py-0.5 font-mono text-[10px] text-[#fde047]">
                      {item.anatomy}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-[10px] text-[#cfe6ff]/80 truncate">{item.agentTerm}</code>
                      <button
                        type="button"
                        onClick={() => handleCopyTerm(item.id, item.agentTerm)}
                        className="shrink-0 inline-flex items-center gap-1 rounded-md bg-white/10 hover:bg-white/20 px-2 py-1 text-[10px] font-bold text-[#8dc9f6] cursor-pointer"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" />
                            <span className="text-emerald-300">คัดลอกแล้ว</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>คัดลอก</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Load More when browsing All 81 */}
        {remaining > 0 && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 24)}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 px-6 py-2.5 text-xs font-bold text-white cursor-pointer"
            >
              <ChevronDown className="h-4 w-4" />
              <span>แสดงเพิ่มอีก 24 ท่า (เหลืออีก {remaining} ท่า)</span>
            </button>
          </div>
        )}
      </div>

      {/* Floating Bottom CTA when items are starred */}
      {starredIds.length > 0 && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40">
          <button
            type="button"
            onClick={onOpenMixingPot}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#fde047] hover:bg-[#fef08a] text-[#0b192c] px-6 py-3 text-xs sm:text-sm font-black shadow-[0_14px_36px_rgba(0,0,0,0.45)] cursor-pointer transition hover:scale-105"
          >
            <Heart className="h-4 w-4 fill-current text-rose-500" />
            <span>ถูกใจไว้ {starredIds.length} ท่า — นำไปใส่หม้อปรุง 1→2→3</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};
