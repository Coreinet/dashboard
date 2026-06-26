'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SlidersHorizontal, X, Check, Palette, Pipette, RotateCcw } from 'lucide-react';
import GlassColorPicker from './GlassColorPicker';
import { useTheme } from '@/components/ThemeProvider/ThemeProvider';
import { textPrimary, textSecondary, textMuted, glassStyle, borderSubtle, hexToRgba } from './theme';

/** Accent presets offered in the Theme section. */
const COLOR_PRESETS = [
  '#3b82f6', // blue
  '#06b6d4', // cyan
  '#10b981', // emerald
  '#f59e0b', // amber
  '#f43f5e', // rose
  '#8b5cf6', // violet
  '#ec4899', // pink
];

type SidebarSide = 'left' | 'right';
type LayoutType = 'vertical' | 'horizontal' | 'twocolumn' | 'semibox';

interface SafeCustomizerProps {
  isDark: boolean;
  layoutType: LayoutType;
  setLayoutType: (l: LayoutType) => void;
  sidebarSide: SidebarSide;
  setSidebarSide: (s: SidebarSide) => void;
  open: boolean;
  setOpen: (o: boolean) => void;
}

/** Tiny schematic mock of the dashboard — rendered inside each preset preview card. */
function MiniLayout({ isDark, variant, side = 'left', accent }: { isDark: boolean; variant: LayoutType; side?: SidebarSide; accent: string }) {
  const frame = isDark ? '#0b0b0d' : '#e9e9ee';
  const panel = isDark ? '#161619' : '#ffffff';
  const sidebarBg = isDark ? '#1b1b20' : '#d4d4dc';
  const line = isDark ? 'rgba(255,255,255,0.20)' : 'rgba(0,0,0,0.18)';
  const soft = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.08)';

  const topbar = (
    <div
      className="flex items-center justify-end gap-1 px-1.5 flex-shrink-0"
      style={{ height: 10, background: panel, borderBottom: `1px solid ${soft}` }}
    >
      <span className="rounded-full" style={{ width: 3, height: 3, background: line }} />
      <span className="rounded-full" style={{ width: 3, height: 3, background: line }} />
    </div>
  );

  const widgets = (
    <div className="flex-1 flex flex-col gap-1.5" style={{ padding: 6 }}>
      <div className="flex gap-1.5" style={{ flex: 1 }}>
        <span className="rounded-[2px] flex-1" style={{ background: panel, border: `1px solid ${soft}` }} />
        <span className="rounded-[2px] flex-1" style={{ background: panel, border: `1px solid ${soft}` }} />
        <span className="rounded-[2px] flex-1" style={{ background: panel, border: `1px solid ${soft}` }} />
      </div>
      <div className="rounded-[2px]" style={{ flex: 1.6, background: panel, border: `1px solid ${soft}` }} />
    </div>
  );

  // Horizontal — top menu strip, no sidebar
  if (variant === 'horizontal') {
    return (
      <div className="flex flex-col w-full h-full overflow-hidden" style={{ background: frame }}>
        {topbar}
        <div
          className="flex items-center gap-1.5 px-2 flex-shrink-0"
          style={{ height: 12, background: panel, borderBottom: `1px solid ${soft}` }}
        >
          <span className="rounded-[2px]" style={{ width: 7, height: 7, background: accent }} />
          <span className="rounded-full" style={{ width: 16, height: 2.5, background: line }} />
          <span className="rounded-full" style={{ width: 16, height: 2.5, background: soft }} />
          <span className="rounded-full" style={{ width: 16, height: 2.5, background: soft }} />
        </div>
        {widgets}
      </div>
    );
  }

  // Two Column — slim icon rail + submenu column
  if (variant === 'twocolumn') {
    return (
      <div className="flex w-full h-full overflow-hidden" style={{ background: frame }}>
        <div className="flex flex-col items-center gap-1 pt-1.5" style={{ width: '12%', background: isDark ? '#000' : '#dcdce2' }}>
          <span className="rounded-[2px]" style={{ width: 7, height: 7, background: accent }} />
          <span className="rounded" style={{ width: 6, height: 6, background: line }} />
          <span className="rounded" style={{ width: 6, height: 6, background: soft }} />
          <span className="rounded" style={{ width: 6, height: 6, background: soft }} />
        </div>
        <div className="flex flex-col items-center gap-[3px] pt-2" style={{ width: '20%', background: sidebarBg }}>
          <span className="rounded-full" style={{ width: '64%', height: 2.5, background: line }} />
          <span className="rounded-full" style={{ width: '64%', height: 2.5, background: soft }} />
          <span className="rounded-full" style={{ width: '64%', height: 2.5, background: soft }} />
          <span className="rounded-full" style={{ width: '64%', height: 2.5, background: soft }} />
        </div>
        <div className="flex-1 flex flex-col">
          {topbar}
          {widgets}
        </div>
      </div>
    );
  }

  // Vertical — sidebar (left/right) + content. Semi Box wraps this inset in a frame.
  const inner = (
    <div className="flex w-full h-full overflow-hidden" style={{ background: frame }}>
      <div
        className="flex flex-col items-center gap-[3px] pt-1.5"
        style={{ width: '22%', background: sidebarBg, order: side === 'right' ? 2 : 0 }}
      >
        <span className="rounded-[2px]" style={{ width: 8, height: 8, background: accent }} />
        <span className="rounded-full mt-1" style={{ width: '58%', height: 2.5, background: line }} />
        <span className="rounded-full" style={{ width: '58%', height: 2.5, background: soft }} />
        <span className="rounded-full" style={{ width: '58%', height: 2.5, background: soft }} />
      </div>
      <div className="flex-1 flex flex-col" style={{ order: 1 }}>
        {topbar}
        {widgets}
      </div>
    </div>
  );

  if (variant === 'semibox') {
    return (
      <div className="w-full h-full flex items-center justify-center" style={{ background: isDark ? '#000' : '#d7d7de', padding: '5px 9%' }}>
        <div className="w-full h-full rounded-[3px] overflow-hidden" style={{ border: `1px solid ${soft}` }}>{inner}</div>
      </div>
    );
  }

  return inner;
}

/** Selectable preview card — a layout mock with a label and an accent check when active. */
function PreviewCard({
  isDark,
  active,
  onClick,
  label,
  accent,
  children,
}: {
  isDark: boolean;
  active: boolean;
  onClick: () => void;
  label: string;
  accent: string;
  children: ReactNode;
}) {
  const sec = textSecondary(isDark);
  const border = borderSubtle(isDark);
  return (
    <button type="button" onClick={onClick} aria-pressed={active} className="block w-full">
      <div
        className="relative rounded-xl overflow-hidden transition-colors duration-200"
        style={{ border: active ? `1.5px solid ${accent}` : `1px solid ${border}`, aspectRatio: '16 / 10' }}
      >
        {children}
        {active && (
          <span
            className="absolute top-1.5 right-1.5 rounded-full flex items-center justify-center"
            style={{ width: 16, height: 16, background: accent, color: '#fff' }}
          >
            <Check size={11} strokeWidth={3} />
          </span>
        )}
      </div>
      <p className="mt-2 text-center text-[12px] font-semibold transition-colors" style={{ color: active ? accent : sec }}>
        {label}
      </p>
    </button>
  );
}

/**
 * Floating workspace customizer. A handle pinned to the center-right edge opens a
 * panel that takes ~2/5 of the screen while dimming the main app behind it.
 * Hosts the Layout presets today; colour palette, primary colour, and the
 * plasma-background toggle will follow.
 */
export default function SafeCustomizer({ isDark, layoutType, setLayoutType, sidebarSide, setSidebarSide, open, setOpen }: SafeCustomizerProps) {
  const { setTheme, primaryColor, setPrimaryColor, bgStyle, setBgStyle } = useTheme();
  // When a vertical/semibox sidebar sits on the right, the edge handle must move
  // to the LEFT so it doesn't float on top of the sidebar.
  const sidebarOnRight = sidebarSide === 'right' && (layoutType === 'vertical' || layoutType === 'semibox');

  const pri = textPrimary(isDark);
  const sec = textSecondary(isDark);
  const mut = textMuted(isDark);
  const border = borderSubtle(isDark);
  const accent = primaryColor;
  const isPresetActive = COLOR_PRESETS.some(c => c.toLowerCase() === primaryColor.toLowerCase());

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      {/* Edge handle — center-right */}
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open customizer"
        aria-hidden={open}
        tabIndex={open ? -1 : 0}
        initial={false}
        animate={{ opacity: open ? 0 : 1, x: open ? (sidebarOnRight ? -24 : 24) : 0 }}
        transition={{ duration: 0.2 }}
        whileHover={{ x: sidebarOnRight ? 3 : -3 }}
        className={`fixed top-1/2 z-40 flex flex-col items-center justify-center gap-1 ${sidebarOnRight ? 'left-0' : 'right-0'}`}
        style={{
          marginTop: -28,
          width: 40,
          height: 56,
          borderTopLeftRadius: sidebarOnRight ? 0 : 16,
          borderBottomLeftRadius: sidebarOnRight ? 0 : 16,
          borderTopRightRadius: sidebarOnRight ? 16 : 0,
          borderBottomRightRadius: sidebarOnRight ? 16 : 0,
          background: isDark ? 'rgba(15,15,17,1)' : 'rgba(255,255,255,1)',
          borderTop: `1px solid ${border}`,
          borderBottom: `1px solid ${border}`,
          ...(sidebarOnRight ? { borderRight: `1px solid ${border}` } : { borderLeft: `1px solid ${border}` }),
          color: pri,
          boxShadow: isDark ? '0 10px 30px rgba(0,0,0,0.5)' : '0 10px 30px rgba(0,0,0,0.12)',
          pointerEvents: open ? 'none' : 'auto',
          willChange: 'transform, opacity'
        }}
      >
        <SlidersHorizontal size={17} />
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop — dims the main app */}
            <motion.div
              key="customizer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40"
              style={{ background: 'rgba(0,0,0,0.65)', willChange: 'opacity' }}
            />

            {/* Floating panel — ~2/5 of the screen */}
            <motion.aside
              key="customizer-panel"
              initial={{ x: '110%' }}
              animate={{ x: 0 }}
              exit={{ x: '110%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 36 }}
              className="fixed top-4 bottom-4 right-4 z-50 flex flex-col overflow-hidden"
              style={{
                width: '40%',
                minWidth: 340,
                maxWidth: '92vw',
                background: isDark ? '#111113' : '#ffffff',
                borderRadius: 24,
                border: `1px solid ${border}`,
                boxShadow: isDark ? '0 30px 80px rgba(0,0,0,0.6)' : '0 30px 80px rgba(0,0,0,0.18)',
                willChange: 'transform'
              }}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 px-4 sm:px-6 py-4 sm:py-5" style={{ borderBottom: `1px solid ${border}` }}>
                <div className="flex items-center gap-3">
                  <span
                    className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)', color: pri, border: `1px solid ${border}` }}
                  >
                    <SlidersHorizontal size={18} />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold" style={{ color: pri }}>Customize</h3>
                    <p className="text-[12px]" style={{ color: mut }}>Personalize your workspace</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTheme('dark');
                      setPrimaryColor('#6366f1');
                      setBgStyle('plasma');
                      setLayoutType('vertical');
                      setSidebarSide('left');
                    }}
                    title="Reset to defaults"
                    className="h-9 px-3 rounded-xl flex items-center gap-1.5 text-[12px] font-semibold transition-colors flex-shrink-0"
                    style={{ color: sec, border: `1px solid ${border}` }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                  >
                    <RotateCcw size={14} /> Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close customizer"
                    className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors flex-shrink-0"
                    style={{ color: sec, border: `1px solid ${border}` }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-6 py-6">
                {/* ── Theme ── */}
                <section>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider mb-1 flex items-center gap-1.5" style={{ color: mut }}>
                    <Palette size={12} /> Theme
                  </h4>
                  <p className="text-[12px] mb-4" style={{ color: mut }}>Switch colour mode and pick your accent.</p>

                  {/* Colour mode */}
                  <p className="text-[12.5px] font-semibold mb-3" style={{ color: sec }}>Colour mode</p>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <PreviewCard isDark={isDark} accent={accent} active={!isDark} onClick={() => setTheme('light')} label="Light">
                      <MiniLayout isDark={false} variant={layoutType} side={sidebarSide} accent={accent} />
                    </PreviewCard>
                    <PreviewCard isDark={isDark} accent={accent} active={isDark} onClick={() => setTheme('dark')} label="Dark">
                      <MiniLayout isDark variant={layoutType} side={sidebarSide} accent={accent} />
                    </PreviewCard>
                  </div>

                  {/* Primary colour */}
                  <p className="text-[12.5px] font-semibold mb-3" style={{ color: sec }}>Primary colour</p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {COLOR_PRESETS.map(c => {
                      const isActive = primaryColor.toLowerCase() === c.toLowerCase();
                      return (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setPrimaryColor(c)}
                          aria-label={`Accent ${c}`}
                          aria-pressed={isActive}
                          className="rounded-full flex items-center justify-center transition-transform hover:scale-110"
                          style={{
                            width: 30,
                            height: 30,
                            background: c,
                            boxShadow: isActive ? `0 0 0 2px ${isDark ? '#111113' : '#ffffff'}, 0 0 0 4px ${c}` : 'none',
                          }}
                        >
                          {isActive && <Check size={14} strokeWidth={3} color="#ffffff" />}
                        </button>
                      );
                    })}

                    {/* Custom colour — opens GlassColorPicker */}
                    <GlassColorPicker 
                      isDark={isDark} 
                      value={primaryColor} 
                      onChange={setPrimaryColor} 
                      isPresetActive={isPresetActive} 
                    />
                  </div>

                  {/* Background style */}
                  <div className="mt-6">
                    <p className="text-[12.5px] font-semibold mb-3" style={{ color: sec }}>Background style</p>
                    <div className="grid grid-cols-3 gap-2 mb-6">
                      {['plasma', 'aurora', 'mesh', 'grid', 'dots', 'solid'].map((type) => {
                        const active = bgStyle === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setBgStyle(type as any)}
                            className="py-1.5 rounded-[10px] text-[11.5px] font-semibold capitalize transition-all active:scale-95"
                            style={{
                              background: active ? hexToRgba(accent, isDark ? 0.15 : 0.1) : 'transparent',
                              color: active ? accent : sec,
                              border: active ? `1.5px solid ${accent}` : `1px solid ${border}`
                            }}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </section>

                {/* Divider */}
                <div className="my-6" style={{ borderTop: `1px solid ${border}` }} />

                {/* ── Layout ── */}
                <section>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: mut }}>Layout</h4>
                  <p className="text-[12px] mb-4" style={{ color: mut }}>Choose a layout — changes apply instantly.</p>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <PreviewCard isDark={isDark} accent={accent} active={layoutType === 'vertical'} onClick={() => setLayoutType('vertical')} label="Vertical">
                      <MiniLayout isDark={isDark} variant="vertical" side={sidebarSide} accent={accent} />
                    </PreviewCard>
                    <PreviewCard isDark={isDark} accent={accent} active={layoutType === 'horizontal'} onClick={() => setLayoutType('horizontal')} label="Horizontal">
                      <MiniLayout isDark={isDark} variant="horizontal" accent={accent} />
                    </PreviewCard>
                    <PreviewCard isDark={isDark} accent={accent} active={layoutType === 'twocolumn'} onClick={() => setLayoutType('twocolumn')} label="Two Column">
                      <MiniLayout isDark={isDark} variant="twocolumn" accent={accent} />
                    </PreviewCard>
                    <PreviewCard isDark={isDark} accent={accent} active={layoutType === 'semibox'} onClick={() => setLayoutType('semibox')} label="Semi Box">
                      <MiniLayout isDark={isDark} variant="semibox" side={sidebarSide} accent={accent} />
                    </PreviewCard>
                  </div>

                  {(layoutType === 'vertical' || layoutType === 'semibox') && (
                    <div>
                      <p className="text-[12.5px] font-semibold mb-3" style={{ color: sec }}>Sidebar position</p>
                      <div className="grid grid-cols-2 gap-3">
                        <PreviewCard isDark={isDark} accent={accent} active={sidebarSide === 'left'} onClick={() => setSidebarSide('left')} label="Left">
                          <MiniLayout isDark={isDark} variant={layoutType} side="left" accent={accent} />
                        </PreviewCard>
                        <PreviewCard isDark={isDark} accent={accent} active={sidebarSide === 'right'} onClick={() => setSidebarSide('right')} label="Right">
                          <MiniLayout isDark={isDark} variant={layoutType} side="right" accent={accent} />
                        </PreviewCard>
                      </div>
                    </div>
                  )}
                </section>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
