import React from 'react';
import {
  GraduationCap,
  Users,
  Sparkles,
  ShieldCheck,
  Search,
  Calendar,
  HelpCircle,
} from 'lucide-react';

import { PortalBackgroundTheme } from '../types';
import { BackgroundThemeSelector } from './BackgroundThemeSelector';

interface HeaderProps {
  registeredCount: number;
  onOpenRecords: () => void;
  onFillSample: () => void;
  onOpenTracker: () => void;
  onOpenCalendar: () => void;
  onOpenFAQ: () => void;
  currentTheme?: PortalBackgroundTheme;
  onThemeChange?: (theme: PortalBackgroundTheme) => void;
  headerClass?: string;
}

export const Header: React.FC<HeaderProps> = ({
  registeredCount,
  onOpenRecords,
  onFillSample,
  onOpenTracker,
  onOpenCalendar,
  onOpenFAQ,
  currentTheme = 'slate-pearl',
  onThemeChange,
  headerClass = 'bg-white border-b border-slate-200',
}) => {
  return (
    <header className={`${headerClass} sticky top-0 z-30 shadow-xs transition-colors duration-200`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between py-3 sm:h-20 gap-3">
          {/* Logo and Brand */}
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 flex items-center justify-center text-white shadow-md shadow-blue-500/20 ring-4 ring-blue-50 shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
                  Admissions 2026–2027
                </span>
                <span className="flex items-center gap-1 text-[11px] text-emerald-600 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Portal Active
                </span>
              </div>
              <h1 className="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Student Registration Portal
              </h1>
            </div>
          </div>

          {/* Quick Actions & Navigation Tools */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Track Application Button */}
            <button
              type="button"
              onClick={onOpenTracker}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 rounded-lg transition-colors cursor-pointer border border-slate-200"
              title="Track application status by registration number or email"
            >
              <Search className="w-3.5 h-3.5 text-blue-600" />
              <span>Track Status</span>
            </button>

            {/* Calendar */}
            <button
              type="button"
              onClick={onOpenCalendar}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 rounded-lg transition-colors cursor-pointer border border-slate-200"
              title="View key admission milestones & academic calendar"
            >
              <Calendar className="w-3.5 h-3.5 text-slate-600" />
              <span className="hidden sm:inline">Important Dates</span>
              <span className="sm:hidden">Dates</span>
            </button>

            {/* Help / FAQ */}
            <button
              type="button"
              onClick={onOpenFAQ}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 rounded-lg transition-colors cursor-pointer border border-slate-200"
              title="Admissions FAQ and Support Helpline"
            >
              <HelpCircle className="w-3.5 h-3.5 text-slate-600" />
              <span className="hidden md:inline">FAQ</span>
            </button>

            {/* Fill Sample */}
            <button
              id="fill-sample-btn"
              type="button"
              onClick={onFillSample}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 rounded-lg transition-colors cursor-pointer border border-slate-200"
              title="Autofill sample student information for testing"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span className="hidden sm:inline">Fill Sample</span>
              <span className="sm:hidden">Sample</span>
            </button>

            {/* Background Theme Selector */}
            {onThemeChange && (
              <BackgroundThemeSelector
                currentTheme={currentTheme}
                onThemeChange={onThemeChange}
              />
            )}

            {/* Records */}
            <button
              id="view-records-btn"
              type="button"
              onClick={onOpenRecords}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:py-2 text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 active:bg-blue-200 border border-blue-200 rounded-lg transition-colors cursor-pointer shadow-xs"
            >
              <Users className="w-3.5 h-3.5 text-blue-600" />
              <span>Registry</span>
              <span className="bg-blue-600 text-white text-[11px] font-bold px-1.5 py-0.2 rounded-full">
                {registeredCount}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

