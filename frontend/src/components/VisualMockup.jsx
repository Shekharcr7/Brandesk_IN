import { Play, Search, Check, Smartphone, Monitor } from 'lucide-react';

export default function VisualMockup({ categorySlug, compact = false }) {
  const heightClass = compact ? 'h-48' : 'h-64 sm:h-72';

  switch (categorySlug) {
    case 'branding-graphic-design':
      return (
        <div
          aria-hidden="true"
          className={`${heightClass} w-full bg-[#F3EFE8] p-5 flex items-center justify-center overflow-hidden relative select-none`}
        >
          {/* Stationery / Visiting Card + Brochure Composition */}
          <div className="relative w-full max-w-[300px] h-full flex items-center justify-center">
            {/* Back brochure sheet */}
            <div className="w-44 h-36 rounded-lg bg-white border border-slate-200/90 shadow-sm p-3.5 -rotate-3 translate-x-6 -translate-y-2 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="h-2 w-14 rounded-full bg-[#006DB6]" />
                <div className="h-2 w-5 rounded-full bg-[#F59E0B]" />
              </div>
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded-full bg-slate-200" />
                <div className="h-2 w-4/5 rounded-full bg-slate-200" />
                <div className="h-2 w-3/5 rounded-full bg-slate-100" />
              </div>
              <div className="grid grid-cols-3 gap-1.5 pt-1">
                <div className="h-6 rounded bg-[#0F172A]" />
                <div className="h-6 rounded bg-[#006DB6]" />
                <div className="h-6 rounded bg-[#FF5A36]" />
              </div>
            </div>

            {/* Front dark visiting card */}
            <div className="absolute left-2 bottom-3 w-44 h-26 rounded-lg bg-[#0F172A] text-white shadow-lg p-3.5 rotate-2 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-display text-[11px] font-bold tracking-tight">
                  BRAND IDENTITY
                </span>
                <span className="h-2.5 w-2.5 rounded-xs bg-[#FF5A36]" />
              </div>
              <div className="space-y-1">
                <div className="h-1.5 w-20 rounded-full bg-white/80" />
                <div className="h-1.5 w-28 rounded-full bg-white/35" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'printing-signage':
      return (
        <div
          aria-hidden="true"
          className={`${heightClass} w-full bg-[#EAF1F8] p-5 flex items-center justify-center overflow-hidden relative select-none`}
        >
          {/* Storefront Fascia Board + Standee */}
          <div className="relative w-full max-w-[310px] flex items-end justify-center gap-4">
            {/* Storefront board with crop marks */}
            <div className="flex-1 rounded-lg bg-[#0F172A] text-white p-4 shadow-md border-2 border-white relative">
              <span className="absolute -top-2 -left-2 text-[9px] font-mono text-slate-500">+</span>
              <span className="absolute -top-2 -right-2 text-[9px] font-mono text-slate-500">+</span>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[9px] uppercase tracking-widest text-[#F59E0B] font-semibold">
                  Fascia Board · 12×3 ft
                </span>
                <div className="flex gap-1">
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                  <span className="h-2 w-2 rounded-full bg-pink-500" />
                  <span className="h-2 w-2 rounded-full bg-yellow-400" />
                </div>
              </div>
              <div className="font-display text-base font-bold tracking-tight">
                OUTDOOR SIGNAGE
              </div>
              <div className="mt-2 h-1.5 w-3/4 rounded-full bg-white/30" />
              <div className="mt-3 flex items-center justify-between text-[9px] text-slate-400 border-t border-white/10 pt-2">
                <span>CMYK 300 DPI</span>
                <span>WEATHER-PROOF FLEX</span>
              </div>
            </div>

            {/* Vertical Standee */}
            <div className="w-16 h-32 rounded-md bg-white border border-slate-300 shadow-sm p-2 flex flex-col justify-between shrink-0">
              <div className="h-2 w-full rounded bg-[#FF5A36]" />
              <div className="space-y-1">
                <div className="h-1.5 w-full rounded bg-slate-200" />
                <div className="h-1.5 w-4/5 rounded bg-slate-200" />
                <div className="h-8 w-full rounded bg-[#006DB6]/15 mt-1" />
              </div>
              <div className="h-2 w-full rounded bg-[#0F172A]" />
            </div>
          </div>
        </div>
      );

    case 'digital-solutions':
      return (
        <div
          aria-hidden="true"
          className={`${heightClass} w-full bg-[#EDF4F2] p-5 flex items-center justify-center overflow-hidden relative select-none`}
        >
          {/* Desktop Browser + Mobile Frame */}
          <div className="relative w-full max-w-[310px] flex items-end justify-center">
            <div className="w-60 rounded-xl bg-white border border-slate-200 shadow-md overflow-hidden">
              <div className="bg-slate-100 px-3 py-2 flex items-center gap-1.5 border-b border-slate-200">
                <span className="h-2 w-2 rounded-full bg-slate-300" />
                <span className="h-2 w-2 rounded-full bg-slate-300" />
                <span className="h-2 w-2 rounded-full bg-slate-300" />
                <div className="ml-2 flex-1 rounded bg-white px-2 py-0.5 text-[9px] text-slate-500 flex items-center gap-1">
                  <Search className="w-2.5 h-2.5 text-[#0F766E]" />
                  <span>brandesk.in</span>
                </div>
              </div>
              <div className="p-3.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="h-2.5 w-24 rounded-full bg-[#0F172A]" />
                  <div className="h-4 w-12 rounded-full bg-[#FF5A36]" />
                </div>
                <div className="h-12 rounded-lg bg-[#0F766E]/10 border border-[#0F766E]/20 p-2 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="h-2 w-24 rounded bg-[#0F766E]" />
                    <div className="h-1.5 w-16 rounded bg-slate-400" />
                  </div>
                  <Monitor className="w-4 h-4 text-[#0F766E]" />
                </div>
              </div>
            </div>

            {/* Overlapping Mobile Frame */}
            <div className="-ml-8 mb-1 w-20 rounded-xl bg-[#0F172A] border-2 border-white shadow-lg p-2 text-white">
              <div className="flex items-center justify-between mb-1.5">
                <Smartphone className="w-3 h-3 text-[#FF5A36]" />
                <span className="text-[8px] text-emerald-400 font-semibold">SEO 100</span>
              </div>
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded bg-white/80" />
                <div className="h-1.5 w-3/4 rounded bg-white/30" />
                <div className="h-6 w-full rounded bg-[#0F766E]/50 mt-1" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'technology-solutions':
      return (
        <div
          aria-hidden="true"
          className={`${heightClass} w-full bg-[#EEF0FA] p-5 flex items-center justify-center overflow-hidden relative select-none`}
        >
          {/* App & Workflow Portal UI */}
          <div className="w-full max-w-[300px] rounded-xl bg-white border border-slate-200 shadow-md p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#4F46E5]" />
                <span className="text-[10px] font-bold text-[#0F172A] tracking-wide uppercase">
                  Operations Portal
                </span>
              </div>
              <span className="rounded-full bg-emerald-50 text-emerald-700 px-2 py-0.5 text-[9px] font-semibold">
                API Live
              </span>
            </div>
            <div className="space-y-2">
              {['Order Workflow', 'Mobile Sync', 'Client Records'].map((row, idx) => (
                <div
                  key={row}
                  className="flex items-center justify-between rounded-lg bg-[#FAF9F6] px-3 py-1.5 border border-slate-200/70"
                >
                  <span className="text-[10px] font-medium text-slate-700">{row}</span>
                  <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-[#4F46E5]">
                    <Check className="w-2.5 h-2.5" />
                    {idx === 0 ? 'Active' : idx === 1 ? 'Synced' : 'Verified'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'media-production':
    default:
      return (
        <div
          aria-hidden="true"
          className={`${heightClass} w-full bg-[#FBF3E4] p-5 flex items-center justify-center overflow-hidden relative select-none`}
        >
          {/* 16:9 Video Frame & Timeline */}
          <div className="w-full max-w-[300px] rounded-xl bg-[#0F172A] text-white shadow-lg overflow-hidden border border-slate-800">
            <div className="h-28 p-3.5 flex flex-col justify-between bg-gradient-to-br from-[#0F172A] to-[#1E293B] relative">
              <div className="flex items-center justify-between text-[9px] text-slate-300">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#FF5A36]" />
                  16:9 PROMO CUT
                </span>
                <span className="font-mono">00:18 / 01:00</span>
              </div>
              <div className="flex items-center justify-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF5A36] text-white shadow">
                  <Play className="w-4 h-4 fill-white ml-0.5" />
                </span>
              </div>
              <div className="mx-auto rounded bg-black/50 px-2.5 py-0.5 text-[9px] text-amber-200">
                &ldquo;Clear captions &amp; branded end-slate&rdquo;
              </div>
            </div>
            {/* Timeline Scrubber */}
            <div className="bg-slate-900 px-3.5 py-2.5 space-y-1.5 border-t border-slate-800">
              <div className="flex gap-1">
                <div className="h-2 flex-1 rounded-xs bg-[#006DB6]" />
                <div className="h-2 flex-2 rounded-xs bg-[#D97706]" />
                <div className="h-2 flex-1 rounded-xs bg-[#FF5A36]" />
              </div>
              <div className="h-1 w-full rounded-full bg-slate-700 overflow-hidden">
                <div className="h-full w-2/5 bg-white" />
              </div>
            </div>
          </div>
        </div>
      );
  }
}
