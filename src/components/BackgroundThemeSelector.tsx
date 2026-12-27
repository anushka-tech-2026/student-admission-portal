import React, { useState, useRef, useEffect } from 'react';
import { Palette, Check, ChevronDown } from 'lucide-react';
import { PortalBackgroundTheme } from '../types';
import { PORTAL_BACKGROUND_THEMES } from '../data/coursesAndSkills';

interface BackgroundThemeSelectorProps {
  currentTheme: PortalBackgroundTheme;
  onThemeChange: (theme: PortalBackgroundTheme) => void;
}

export const BackgroundThemeSelector: React.FC<BackgroundThemeSelectorProps> = ({
  currentTheme,
  onThemeChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeThemeObj =
    PORTAL_BACKGROUND_THEMES.find((t) => t.id === currentTheme) ||
    PORTAL_BACKGROUND_THEMES[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 rounded-lg transition-colors cursor-pointer border border-slate-200 shadow-2xs"
        title="Change application background color"
        aria-label="Change application background color"
      >
        <Palette className="w-3.5 h-3.5 text-indigo-600" />
        <span className={`w-2.5 h-2.5 rounded-full ${activeThemeObj.dotColor} ring-1 ring-slate-400/50 shrink-0`}></span>
        <span className="hidden xl:inline">{activeThemeObj.name}</span>
        <ChevronDown className="w-3 h-3 text-slate-400" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white border border-slate-200 shadow-xl z-50 p-2 animate-in fade-in zoom-in-95 duration-100">
          <div className="px-2.5 py-1.5 border-b border-slate-100 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Page Background Color
            </span>
            <span className="text-[10px] text-slate-400">6 Palettes</span>
          </div>

          <div className="mt-1 space-y-1">
            {PORTAL_BACKGROUND_THEMES.map((theme) => {
              const isSelected = theme.id === currentTheme;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => {
                    onThemeChange(theme.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer text-xs ${
                    isSelected
                      ? 'bg-blue-50 text-blue-950 font-bold border border-blue-200'
                      : 'hover:bg-slate-50 text-slate-700 font-medium'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-5 h-5 rounded-full ${theme.dotColor} ring-2 ring-white shadow-xs shrink-0 flex items-center justify-center`}
                    >
                      {isSelected && <Check className="w-3 h-3 text-white stroke-[3]" />}
                    </div>
                    <div>
                      <div className="leading-tight">{theme.name}</div>
                      <div className="text-[10px] text-slate-400 font-normal">
                        {theme.badgeLabel}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`w-10 h-4 rounded-md border border-slate-200 ${theme.gradientClass} shadow-inner shrink-0`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
